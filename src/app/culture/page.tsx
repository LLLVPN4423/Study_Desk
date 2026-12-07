"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { JapanRegionMap } from "@/components/JapanRegionMap";
import { RequireAuth } from "@/components/RequireAuth";
import {
  PREF_VI,
  REGIONS,
  itemInRegion,
  prefsToVi,
  type RegionId,
} from "@/data/japan-regions";
import {
  listCultureStories,
  regionDeskHook,
  type CultureStory,
} from "@/lib/culture-desk";
import { useI18n } from "@/lib/i18n";
import { addManualCard, loadLearn } from "@/lib/learn-store";

export default function CulturePage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <Suspense fallback={<p className="page">…</p>}>
            <CultureContent />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function CultureCard({
  i,
  highlight,
  compact,
  onAdded,
}: {
  i: CultureStory;
  highlight?: boolean;
  compact?: boolean;
  onAdded?: (msg: string) => void;
}) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);

  function addVocabCard() {
    setBusy(true);
    try {
      const learn = loadLearn();
      const track = learn.preferredTrack === "en" ? "en" : "jp";
      const meanings = [i.titleVi, i.descVi, i.subname, i.angleVi]
        .map((s) => (typeof s === "string" ? s.trim() : ""))
        .filter(Boolean);
      const uniqueMeanings = [...new Set(meanings)];
      if (!uniqueMeanings.length) {
        onAdded?.(t("cultureCardNeedMeaning"));
        return;
      }
      const result = addManualCard({
        track,
        word: i.name,
        meanings: uniqueMeanings.slice(0, 3),
        origin: "culture",
        cultureItemId: i.id,
        sourceAnchor: {
          kind: "notes",
          quote: (i.titleVi || i.name).slice(0, 200),
        },
        rejectDuplicate: true,
      });
      if (!result.ok) {
        onAdded?.(result.reason);
        return;
      }
      onAdded?.(t("cultureCardAdded"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={
        "culture-card" +
        (highlight ? " is-focus-item" : "") +
        (compact ? " is-compact" : "")
      }
      id={`culture-item-${i.id}`}
      data-culture-id={i.id}
    >
      <div className="culture-card-top">
        <span className="culture-desk-badge">{i.deskLabel}</span>
        <span className="culture-card-id">#{i.id}</span>
      </div>
      <h3>{i.titleVi || i.name}</h3>
      <p className="culture-ja" lang="ja">
        {i.name}
      </p>
      {i.themes.length ? (
        <div className="culture-theme-row" aria-label="Chủ đề">
          {i.themes.map((th) => (
            <span key={th} className="culture-theme-chip">
              {th}
            </span>
          ))}
        </div>
      ) : null}
      {i.descVi ? <p className="culture-desc">{i.descVi}</p> : null}
      {!compact && i.angleVi ? (
        <p className="culture-angle">{i.angleVi}</p>
      ) : null}
      {!compact && i.tipVi ? (
        <p className="culture-tip">
          <strong>Gợi ý học</strong> {i.tipVi}
        </p>
      ) : null}
      {i.subname && !compact ? (
        <p className="culture-sub" lang="ja">
          {i.subname}
        </p>
      ) : null}
      <small className="culture-places">
        {prefsToVi(i.areas)}
        {!compact ? (
          <span className="culture-areas-ja" lang="ja">
            {" "}
            · {i.areas}
          </span>
        ) : null}
      </small>
      <div className="culture-card-actions">
        <button
          type="button"
          className="button primary culture-add-btn"
          disabled={busy}
          onClick={addVocabCard}
        >
          {t("cultureAddCard")}
        </button>
        <a href={i.url} target="_blank" rel="noreferrer" className="text-button">
          {t("officialPage")}
        </a>
      </div>
    </article>
  );
}

function CultureContent() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const items = useMemo(() => listCultureStories(), []);
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState<string>("all");
  const [region, setRegion] = useState<RegionId | "all">("all");
  const [banner, setBanner] = useState<string | null>(null);
  const focused = region !== "all";
  const focusItemId = Number(searchParams.get("item") || "");

  useEffect(() => {
    if (!Number.isFinite(focusItemId) || focusItemId < 1) return;
    const el = document.getElementById(`culture-item-${focusItemId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [focusItemId, region, q, theme]);

  const allThemes = useMemo(() => {
    const s = new Set<string>();
    for (const i of items) for (const th of i.themes) s.add(th);
    return [...s].sort((a, b) => a.localeCompare(b, "vi"));
  }, [items]);

  const counts = useMemo(() => {
    const c: Partial<Record<RegionId, number>> = {};
    for (const r of REGIONS) {
      c[r.id] = items.filter((i) => itemInRegion(i.areas, r.id)).length;
    }
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => {
      if (region !== "all" && !itemInRegion(i.areas, region)) return false;
      if (theme !== "all" && !i.themes.includes(theme)) return false;
      if (!s) return true;
      const hay = [
        i.name,
        i.subname,
        i.areas,
        i.titleVi || "",
        i.descVi || "",
        i.angleVi,
        i.tipVi,
        i.themes.join(" "),
        prefsToVi(i.areas),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(s);
    });
  }, [items, q, region, theme]);

  const featured = useMemo(() => {
    if (filtered.length === 0) return null;
    const day = Math.floor(Date.now() / 86400000);
    return filtered[day % filtered.length];
  }, [filtered]);

  const active = focused ? REGIONS.find((r) => r.id === region) : null;
  const regionLabel = active?.nameVi || "Toàn quốc";

  const search = (
    <label className="culture-search">
      Tìm theo tên VI / JP, chủ đề hoặc tỉnh
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="vd. trà, Kamakura, Kyoto, tơ lụa…"
      />
    </label>
  );

  const themeFilter = (
    <div className="culture-theme-filter" role="toolbar" aria-label="Lọc chủ đề">
      <button
        type="button"
        className={theme === "all" ? "chip map-chip active" : "chip map-chip"}
        onClick={() => setTheme("all")}
      >
        Mọi chủ đề
      </button>
      {allThemes.map((th) => (
        <button
          key={th}
          type="button"
          className={theme === th ? "chip map-chip active" : "chip map-chip"}
          onClick={() => setTheme(th)}
        >
          {th}
        </button>
      ))}
    </div>
  );

  const filterStatus = (
    <p className="culture-filter-status">
      Đang xem: <strong>{regionLabel}</strong>
      {theme !== "all" ? (
        <>
          {" "}
          · chủ đề <strong>{theme}</strong>
        </>
      ) : null}
      {q.trim() ? (
        <>
          {" "}
          · lọc “{q.trim()}”
        </>
      ) : null}
      {" · "}
      {filtered.length} câu chuyện
    </p>
  );

  const cards = (
    <>
      <div className="culture-grid">
        {filtered.map((i) => (
          <CultureCard
            key={i.id}
            i={i}
            compact={focused}
            highlight={i.id === focusItemId}
            onAdded={(msg) => setBanner(msg)}
          />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="culture-empty">
          Không có câu chuyện nào khớp bộ lọc. Thử vùng/chủ đề khác hoặc xóa ô tìm.
        </p>
      ) : null}
    </>
  );

  return (
    <div className={`page culture-page ${focused ? "is-focused" : ""}`}>
      <div className="page-head culture-welcome">
        <div>
          <p className="eyebrow">{t("cultureEyebrow")}</p>
          <h1 className="display-title">{t("cultureTitle")}</h1>
          <p>{t("cultureSub")}</p>
          <p className="culture-desk-intro">
            Nguồn ngoài được Study Desk biên tập lại: chủ đề, góc học JP và gợi ý thẻ — để di sản
            thành tài liệu học của bạn, không chỉ đường link.
          </p>
        </div>
        <div className="quota">
          {t("cultureFree")}
          <br />
          <strong>
            {filtered.length}/{items.length} {t("cultureStories")}
          </strong>
        </div>
      </div>

      {banner ? (
        <p className="culture-banner" role="status">
          {banner}{" "}
          <Link href="/learn/review" className="text-button">
            {t("cultureOpenReview")}
          </Link>
        </p>
      ) : null}

      {!focused && featured ? (
        <section className="culture-featured panel" aria-label="Gợi ý hôm nay">
          <div className="culture-featured-copy">
            <p className="eyebrow">Gợi ý hôm nay · Study Desk</p>
            <h2>{featured.titleVi || featured.name}</h2>
            <p lang="ja" className="culture-ja">
              {featured.name}
            </p>
            <p className="culture-desc">{featured.angleVi}</p>
            <p className="culture-tip">
              <strong>Gợi ý học</strong> {featured.tipVi}
            </p>
            <div className="culture-featured-actions">
              <button
                type="button"
                className="button primary"
                onClick={() => {
                  const r =
                    REGIONS.find((reg) => itemInRegion(featured.areas, reg.id))?.id ||
                    "all";
                  if (r !== "all") setRegion(r);
                  requestAnimationFrame(() => {
                    document
                      .getElementById(`culture-item-${featured.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  });
                }}
              >
                Mở câu chuyện
              </button>
              <span className="culture-featured-meta">
                {featured.themes.join(" · ")} · {prefsToVi(featured.areas)}
              </span>
            </div>
          </div>
        </section>
      ) : null}

      <div className={`culture-stage ${focused ? "focused" : "overview"}`}>
        <div className="culture-map-pane">
          <JapanRegionMap
            selected={region}
            onSelect={setRegion}
            counts={counts}
            compact={focused}
          />
        </div>

        {focused && active ? (
          <aside className="culture-side-pane">
            <div className="culture-region-hero">
              <p className="eyebrow" lang="ja">
                {active.nameJa}
              </p>
              <h2>{active.nameVi}</h2>
              <p>{active.blurbVi}</p>
              <p className="culture-region-desk">{regionDeskHook(active.id)}</p>
              <span className="culture-region-meta">
                {counts[active.id] ?? 0} di sản · {active.prefectures.length} tỉnh/thành
              </span>
              <div className="culture-pref-chips">
                {active.prefectures.map((p) => (
                  <span key={p}>{PREF_VI[p] || p}</span>
                ))}
              </div>
              <button type="button" className="text-button" onClick={() => setRegion("all")}>
                ← Về toàn quốc
              </button>
            </div>
            <div className="culture-side-tools">
              {search}
              {themeFilter}
              {filterStatus}
            </div>
            <div className="culture-side-scroll">{cards}</div>
          </aside>
        ) : null}
      </div>

      {!focused ? (
        <div className="culture-below">
          {search}
          {themeFilter}
          {filterStatus}
          {cards}
        </div>
      ) : null}

      <p className="culture-attrib">
        Câu chuyện gốc từ Japan Heritage (seed MIT / code4fukui). Study Desk thêm lớp biên tập riêng
        (chủ đề, góc học, gợi ý thẻ) và bản đồ địa lý offline — không thay thế trang chính thức, không
        liên kết Cục Văn hóa Nhật.
      </p>
      <p style={{ marginTop: 8 }}>
        <Link href="/learn" className="text-button">
          ← Về học tập
        </Link>
      </p>
    </div>
  );
}
