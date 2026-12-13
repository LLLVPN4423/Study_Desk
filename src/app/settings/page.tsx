"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { RequireAuth } from "@/components/RequireAuth";
import {
  describeAiRuntime,
  fetchServerAiStatus,
  getAiProviderPref,
  getCompanionChatMode,
  getCompanionDensity,
  loadCompanionAiKeys,
  saveCompanionAiKeys,
  setAiProviderPref,
  setCompanionChatMode,
  setCompanionDensity,
  testByokKey,
  type AiProviderId,
  type ByokProvider,
  type CompanionAiKeys,
  type CompanionChatMode,
  type ServerAiStatus,
} from "@/lib/ai";
import { downloadBackup, restoreBackupAsync } from "@/lib/backup";
import type { CompanionDensity } from "@/lib/device-tier";
import {
  isOfficeEnginesEnabled,
  setOfficeEnginesEnabled,
} from "@/lib/desk-office/flag";
import { useI18n } from "@/lib/i18n";
import { clearSession, loadSession, saveSession, type SessionUser } from "@/lib/session";

export default function SettingsPage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <SettingsContent user={user} />
        </AppShell>
      )}
    </RequireAuth>
  );
}

function SettingsContent({ user }: { user: SessionUser }) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const [plan, setPlan] = useState(user.plan);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [aiPref, setAiPref] = useState<AiProviderId>("auto");
  const [density, setDensity] = useState<CompanionDensity>("auto");
  const [chatMode, setChatMode] = useState<CompanionChatMode>("auto");
  const [keys, setKeys] = useState<CompanionAiKeys>({ gemini: "", groq: "", openrouter: "" });
  const [keyMsg, setKeyMsg] = useState<string | null>(null);
  const [serverStatus, setServerStatus] = useState<ServerAiStatus | null>(null);
  const [aiRuntime, setAiRuntime] = useState("");
  const [officeEngines, setOfficeEngines] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAiPref(getAiProviderPref());
    setDensity(getCompanionDensity());
    setChatMode(getCompanionChatMode());
    setKeys(loadCompanionAiKeys());
    setAiRuntime(describeAiRuntime());
    setOfficeEngines(isOfficeEnginesEnabled());
    void fetchServerAiStatus().then(setServerStatus);
  }, [lang]);

  function refreshRuntime() {
    setAiRuntime(describeAiRuntime());
  }

  function onAiPref(next: AiProviderId) {
    setAiProviderPref(next);
    setAiPref(next);
    refreshRuntime();
  }

  function onDensity(next: CompanionDensity) {
    setCompanionDensity(next);
    setDensity(next);
    refreshRuntime();
  }

  function onChatMode(next: CompanionChatMode) {
    setCompanionChatMode(next);
    setChatMode(next);
    refreshRuntime();
  }

  function persistKeys(next: CompanionAiKeys) {
    setKeys(next);
    saveCompanionAiKeys(next);
    refreshRuntime();
  }

  async function onTestKey(provider: ByokProvider) {
    setKeyMsg(null);
    const key = keys[provider];
    const result = await testByokKey(provider, key);
    setKeyMsg(`${provider}: ${result.message}`);
  }

  function togglePro() {
    const session = loadSession();
    if (!session) return;
    const next = session.plan === "pro" ? "free" : "pro";
    saveSession({ ...session, plan: next });
    setPlan(next);
  }

  async function onExport() {
    setBusy(true);
    setMsg(null);
    try {
      const result = await downloadBackup();
      setMsg(result.ok ? result.message : `${t("backupFailed")} ${result.message}`);
    } catch {
      setMsg(t("backupFailed"));
    } finally {
      setBusy(false);
    }
  }

  async function onImport(file: File | null) {
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      if (!file.size) {
        setMsg(t("backupFailed") + " (empty file)");
        return;
      }
      const text = await file.text();
      const result = await restoreBackupAsync(text);
      if (!result.ok) {
        setMsg(`${t("backupFailed")} ${result.message}`);
        return;
      }
      const legacy = result.legacyWarning ? ` ${result.legacyWarning}` : "";
      setMsg(`${result.message}${legacy} ${t("backupRestored")}`);
      window.setTimeout(() => {
        router.push("/desk");
        window.setTimeout(() => window.location.reload(), 50);
      }, 800);
    } catch (err) {
      setMsg(
        `${t("backupFailed")} ${err instanceof Error ? err.message : ""}`.trim(),
      );
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="page">
      <p className="eyebrow">{t("settingsEyebrow")}</p>
      <h1>{t("settingsTitle")}</h1>
      <p style={{ color: "var(--muted)", margin: "12px 0 28px" }}>
        {user.email} · {plan === "pro" ? "Pro" : "Free"} {t("settingsPlan")} · {t("settingsOneDesk")}
      </p>
      <div className="actions">
        <Button variant="secondary" onClick={togglePro}>
          {plan === "pro" ? t("switchFree") : t("enablePro")}
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            clearSession();
            router.push("/");
          }}
        >
          {t("signOut")}
        </Button>
        <Link href="/learn" className="button ghost">
          {t("backToLearn")}
        </Link>
      </div>

      <section className="settings-companion-section" style={{ marginTop: 40, maxWidth: 560 }}>
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>Study Companion</h2>
        <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
          {lang === "en"
            ? "Offline coach always works (track-aware JP/ZH/EN). Auto: site free AI → BYOK → offline. WebLLM/WebGPU removed — it was too unreliable."
            : "Coach offline luôn chạy (đúng track JP/ZH/EN). Auto: AI free site → BYOK → offline. Đã bỏ WebLLM/WebGPU — chất lượng kém."}
        </p>

        <div className="settings-companion-block">
          <h3>{lang === "en" ? "Site free AI (server)" : "AI free của site (server)"}</h3>
          <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 6 }}>
            {serverStatus == null
              ? lang === "en"
                ? "Checking…"
                : "Đang kiểm tra…"
              : serverStatus.available
                ? lang === "en"
                  ? `On · ${serverStatus.providers.join(", ")} · ~${serverStatus.dailyLimitPerIp}/IP/day`
                  : `Bật · ${serverStatus.providers.join(", ")} · ~${serverStatus.dailyLimitPerIp}/IP/ngày`
                : lang === "en"
                  ? "Off — deployer has not set GEMINI_API_KEY / GROQ_API_KEY / OPENROUTER_API_KEY. Use BYOK or offline."
                  : "Tắt — chưa gắn GEMINI_API_KEY / GROQ_API_KEY / OPENROUTER_API_KEY trên server. Dùng BYOK hoặc offline."}
          </p>
          {serverStatus?.note ? (
            <p style={{ fontSize: 12, color: "var(--muted)" }}>{serverStatus.note}</p>
          ) : null}
        </div>

        <div className="settings-companion-block">
          <h3>{lang === "en" ? "Chat mode" : "Chế độ chat"}</h3>
          <div className="segmented" role="group" aria-label="Chat mode">
            {(
              [
                ["auto", "Auto"],
                ["offline", "Offline"],
                ["cloud", "Cloud"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={chatMode === id ? "active" : ""}
                onClick={() => onChatMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p style={{ marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
            {lang === "en"
              ? "Offline = FSRS + Desk keywords. Cloud/Auto = server or your keys. No on-device WebGPU model."
              : "Offline = FSRS + từ khóa Desk. Cloud/Auto = server hoặc key của bạn. Không còn model WebGPU trên máy."}
          </p>
        </div>

        <div className="settings-companion-block">
          <h3>{lang === "en" ? "Assist engine pref" : "Ưu tiên engine Assist"}</h3>
          <div className="segmented" role="group" aria-label="AI provider">
            {(
              [
                ["auto", lang === "en" ? "Auto" : "Tự động"],
                ["none", lang === "en" ? "Offline only" : "Chỉ offline"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={aiPref === id || (aiPref === "webllm" && id === "none") ? "active" : ""}
                onClick={() => onAiPref(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-companion-block">
          <h3>{lang === "en" ? "Cloud keys (BYOK)" : "API key cloud (BYOK)"}</h3>
          <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 8 }}>
            {lang === "en"
              ? "Keys stay in this browser only. Prefer Offline for personal notes if you do not want prompts leaving the device."
              : "Key chỉ lưu trên trình duyệt. Dùng Offline nếu không muốn gửi đoạn học lên cloud."}
          </p>
          <div className="settings-key-grid">
            {(
              [
                ["gemini", "Gemini", "https://aistudio.google.com/apikey"],
                ["groq", "Groq", "https://console.groq.com/keys"],
                ["openrouter", "OpenRouter", "https://openrouter.ai/keys"],
              ] as const
            ).map(([id, label, href]) => (
              <div key={id} className="settings-key-row">
                <label htmlFor={`key-${id}`}>
                  {label}{" "}
                  <a href={href} target="_blank" rel="noreferrer" className="text-button">
                    {lang === "en" ? "get key" : "lấy key"}
                  </a>
                </label>
                <input
                  id={`key-${id}`}
                  type="password"
                  autoComplete="off"
                  value={keys[id]}
                  placeholder={`${label} API key`}
                  onChange={(e) => persistKeys({ ...keys, [id]: e.target.value })}
                />
                <div className="settings-key-actions">
                  <Button
                    variant="secondary"
                    onClick={() => void onTestKey(id)}
                    disabled={!keys[id].trim()}
                  >
                    {lang === "en" ? "Test" : "Thử"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          {keyMsg ? (
            <p style={{ marginTop: 8, fontSize: 12, color: "var(--accent)" }}>{keyMsg}</p>
          ) : null}
        </div>

        <div className="settings-companion-block">
          <h3>{lang === "en" ? "Display & device load" : "Hiển thị & tải máy"}</h3>
          <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 10 }}>
            {lang === "en"
              ? "Lite collapses panels and cuts work on weak devices."
              : "Lite thu panel và giảm tải trên máy yếu."}
          </p>
          <div className="segmented" role="group" aria-label="Companion density">
            {(
              [
                ["auto", lang === "en" ? "Auto" : "Tự động"],
                ["lite", "Lite"],
                ["full", lang === "en" ? "Full" : "Đầy đủ"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={density === id ? "active" : ""}
                onClick={() => onDensity(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p style={{ marginTop: 12, fontSize: 12, color: "var(--muted)" }}>{aiRuntime}</p>
      </section>

      <section className="settings-companion-section" style={{ marginTop: 40, maxWidth: 560 }}>
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>
          {lang === "en" ? "Office engines" : "Office engines"}
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
          {lang === "en"
            ? "Desk Studio opens Word (.docx), Excel (.xlsx/CSV), and PowerPoint (.pptx) with BetterOffice by default — same shell as notes and PDF. Turn off only if the first WASM load is too heavy on a weak device."
            : "Studio mặc định mở Word (.docx), Excel (.xlsx/CSV) và PowerPoint (.pptx) bằng BetterOffice — cùng khung với ghi chú/PDF. Chỉ tắt nếu máy yếu, lần tải WASM đầu nặng."}
        </p>
        <div className="segmented" role="group" aria-label="Office engines">
          <button
            type="button"
            className={!officeEngines ? "active" : ""}
            onClick={() => {
              setOfficeEnginesEnabled(false);
              setOfficeEngines(false);
            }}
          >
            {lang === "en" ? "Off" : "Tắt"}
          </button>
          <button
            type="button"
            className={officeEngines ? "active" : ""}
            onClick={() => {
              setOfficeEnginesEnabled(true);
              setOfficeEngines(true);
            }}
          >
            {lang === "en" ? "On" : "Bật"}
          </button>
        </div>
        <p style={{ marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
          {lang === "en"
            ? "First Office open may download WASM (~tens of MB once). Escape hatch only: studydesk.officeEngines=0."
            : "Lần mở Office đầu có thể tải WASM (~vài chục MB, một lần). Chỉ tắt khi cần: studydesk.officeEngines=0."}
        </p>
      </section>

      <section style={{ marginTop: 40, maxWidth: 560 }}>
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>{t("backupTitle")}</h2>
        <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>{t("backupBody")}</p>
        <div className="actions">
          <Button onClick={() => void onExport()} disabled={busy}>
            {t("exportBackup")}
          </Button>
          <Button
            variant="secondary"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
          >
            {t("importBackup")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => void onImport(e.target.files?.[0] ?? null)}
          />
        </div>
        {msg && (
          <p style={{ marginTop: 12, fontSize: 13, color: "var(--accent)", whiteSpace: "pre-wrap" }}>
            {msg}
          </p>
        )}
      </section>

      <p style={{ marginTop: 40, fontSize: 12, color: "var(--muted)", maxWidth: 560 }}>
        {t("settingsFoot")}
      </p>
    </div>
  );
}
