"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { RequireAuth } from "@/components/RequireAuth";
import {
  ensureHanziLevel,
  getHanziLevel,
  normalizeHanziLevel,
  type HanziLevel,
  type KanjiItem,
} from "@/lib/curriculum-lazy";
import {
  pathOverallProgress,
  recordKanjiEvidence,
  recordStudyMinutes,
} from "@/lib/learn-store";
import { canSpeak, speak } from "@/lib/speech";

type Level = HanziLevel;
const LEVELS: Level[] = ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"];

export default function HanziPage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <Suspense
            fallback={
              <div className="page">
                <h1>Đang tải…</h1>
              </div>
            }
          >
            <HanziContent />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function parseLevel(raw: string | null): Level {
  return normalizeHanziLevel(raw || "HSK1");
}

function HanziContent() {
  const params = useSearchParams();
  const [level, setLevel] = useState<Level>(() => parseLevel(params.get("level")));
  const [view, setView] = useState<"list" | "flash">(
    params.get("view") === "list" ? "list" : "flash",
  );
  const [q, setQ] = useState("");
  const [bankTick, setBankTick] = useState(0);
  const [levelCounts, setLevelCounts] = useState<Partial<Record<Level, number>>>({});

  useEffect(() => {
    setLevel(parseLevel(params.get("level")));
    if (params.get("view") === "list") setView("list");
  }, [params]);

  useEffect(() => {
    let cancelled = false;
    ensureHanziLevel(level).then(() => {
      if (!cancelled) setBankTick((n) => n + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [level]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const counts: Partial<Record<Level, number>> = {};
      for (const lv of LEVELS) {
        const rows = await ensureHanziLevel(lv);
        counts[lv] = rows.length;
      }
      if (!cancelled) setLevelCounts(counts);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const bank = useMemo(
    () => getHanziLevel(level),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, bankTick],
  );
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return bank;
    return bank.filter(
      (k: KanjiItem) =>
        k.character.includes(s) ||
        k.meanings.some((m) => m.toLowerCase().includes(s)) ||
        k.onyomi.some((o) => o.toLowerCase().includes(s)) ||
        (k.words || []).some((w) => w.includes(s)),
    );
  }, [bank, q]);

  const order = useMemo(() => {
    const keys = [...bank.keys()];
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    return keys;
  }, [bank, level]);

  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const flashStart = useRef(Date.now());
  const loggedDone = useRef(false);
  const [pathMsg, setPathMsg] = useState<string | null>(null);

  const idx = order[pos] ?? 0;
  const k = bank[idx];
  const done = pos >= bank.length;

  useEffect(() => {
    if (!done || view !== "flash" || loggedDone.current || !bank.length) return;
    loggedDone.current = true;
    recordStudyMinutes((Date.now() - flashStart.current) / 60000);
    setPathMsg(
      known > 0
        ? `Vòng flash xong · ${known} chữ đã biết · lộ trình sẽ cập nhật.`
        : "Vòng flash xong — bấm «Biết» khi học thật để tiến độ chữ Hán tăng.",
    );
  }, [done, view, known, bank.length]);

  function changeLevel(lv: Level) {
    setLevel(lv);
    setPos(0);
    setKnown(0);
    setFlipped(false);
    setQ("");
  }

  function next(markKnown: boolean) {
    if (markKnown && k) {
      setKnown((n) => n + 1);
      const st = recordKanjiEvidence("zh", k.character, true);
      setPathMsg(`Chữ Hán đã biết · lộ trình ${pathOverallProgress("zh", st)}%`);
    }
    setFlipped(false);
    setPos((p) => p + 1);
  }

  if (view === "list") {
    return (
      <div className="page">
        <Link href="/learn?track=zh" className="back">
          ← Về học
        </Link>
        <div className="page-head">
          <div>
            <p className="eyebrow">Danh sách học liệu</p>
            <h1>Chữ Hán · HSK</h1>
            <p>HSK1–6 · pinyin + nghĩa · chuyển sang flash khi muốn ôn.</p>
          </div>
          <Button variant="secondary" onClick={() => setView("flash")}>
            Flashcards
          </Button>
        </div>
        <div className="level-tabs">
          {LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              className={level === lv ? "chip map-chip active" : "chip map-chip"}
              onClick={() => changeLevel(lv)}
            >
              {lv} · {levelCounts[lv] ?? "…"}
            </button>
          ))}
        </div>
        <label className="culture-search">
          Tìm trong {level}
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="chữ, pinyin, nghĩa…"
          />
        </label>
        <div className="kanji-grid">
          {list.slice(0, 240).map((item) => (
            <article key={item.character + item.level} className="kanji-tile">
              <strong lang="zh-Hans">{item.character}</strong>
              <p>{item.meanings.slice(0, 2).join(", ")}</p>
              <small>
                {item.onyomi.slice(0, 2).join(" · ") || "—"}
                {item.words?.length ? ` · ${item.words.slice(0, 2).join("、")}` : ""}
              </small>
            </article>
          ))}
        </div>
        {list.length > 240 ? (
          <p className="empty-hint">Hiển thị 240/{list.length} — thu hẹp tìm kiếm.</p>
        ) : null}
      </div>
    );
  }

  if (done) {
    return (
      <div className="page narrow">
        <Link href="/learn?track=zh" className="back">
          ← Về lộ trình
        </Link>
        <p className="eyebrow">Chữ Hán · {level}</p>
        <h1>Xong một vòng</h1>
        <p style={{ color: "var(--muted)", margin: "12px 0 12px" }}>
          Đã biết {known}/{bank.length}. HSK 3.0 · Study Desk (không chính thức).
        </p>
        {pathMsg ? <p className="empty-hint">{pathMsg}</p> : null}
        <div className="actions" style={{ marginTop: 16 }}>
          <Link href="/learn?track=zh">
            <Button>Về lộ trình</Button>
          </Link>
          <Button
            variant="secondary"
            onClick={() => {
              loggedDone.current = false;
              flashStart.current = Date.now();
              setPathMsg(null);
              setPos(0);
              setKnown(0);
              setFlipped(false);
            }}
          >
            Xáo lại
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="page narrow">
      <Link href="/learn?track=zh" className="back">
        ← Về học
      </Link>
      <div className="level-tabs" style={{ marginBottom: 12 }}>
        <button type="button" className="chip map-chip" onClick={() => setView("list")}>
          Danh sách
        </button>
      </div>
      <div className="segmented" style={{ marginBottom: 18 }}>
        {LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            className={level === lv ? "active" : ""}
            onClick={() => changeLevel(lv)}
          >
            {lv} ({levelCounts[lv] ?? "…"})
          </button>
        ))}
      </div>
      <div className="test-head">
        <div>
          <p className="eyebrow">Chữ Hán · {level}</p>
          <h1>Nhận diện & nhớ</h1>
          <p>
            {pos + 1}/{bank.length}
            {pathMsg ? ` · ${pathMsg}` : ""}
          </p>
        </div>
      </div>
      {k ? (
        <button
          type="button"
          className={"flash-card" + (flipped ? " flipped" : "")}
          onClick={() => setFlipped((f) => !f)}
        >
          <div className="flash-front">
            <p className="flash-word" lang="zh-Hans">
              {k.character}
            </p>
            <p className="flash-hint">Chạm để xem pinyin / nghĩa</p>
          </div>
          <div className="flash-back">
            <p className="flash-reading">{k.onyomi.join(" · ") || "—"}</p>
            <p className="flash-mean">{k.meanings.slice(0, 3).join(" · ")}</p>
            {k.words?.length ? (
              <p className="flash-hint" lang="zh-Hans">
                {k.words.slice(0, 4).join("、")}
              </p>
            ) : null}
          </div>
        </button>
      ) : null}
      <div className="actions" style={{ marginTop: 16 }}>
        {canSpeak() && k ? (
          <Button
            variant="secondary"
            onClick={() => speak(k.character, "zh-CN")}
          >
            Nghe
          </Button>
        ) : null}
        <Button variant="secondary" onClick={() => next(false)}>
          Tiếp
        </Button>
        <Button onClick={() => next(true)}>Biết</Button>
      </div>
    </div>
  );
}
