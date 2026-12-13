"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Icon, type IconName } from "@/components/Icon";
import dynamic from "next/dynamic";
import { RequireAuth } from "@/components/RequireAuth";
import { STORAGE_KEYS } from "@/lib/storage-keys";

const LearnStats = dynamic(
  () => import("@/components/LearnStats").then((m) => m.LearnStats),
  { ssr: false, loading: () => null },
);
const PathTimeline = dynamic(
  () => import("@/components/PathTimeline").then((m) => m.PathTimeline),
  {
    ssr: false,
    loading: () => (
      <p className="muted" style={{ marginTop: 12 }}>
        Đang tải lộ trình…
      </p>
    ),
  },
);
import {
  actionCredit,
  activityLast7Days,
  appendBandVocab,
  appendFullPrimaryVocab,
  canPromoteBand,
  ensureRoadmap,
  addSuggestedPath,
  extendPath,
  getDailyStudyProgress,
  getLevelCover,
  getLevelMastery,
  getPathPace,
  getTodayPlan,
  isActionComplete,
  loadLearn,
  minutesToday,
  pathBuildStats,
  pathOverallProgress,
  pathWeekIndex,
  promoteBand,
  resetLanguagePaths,
  setPreferredTrack,
  studyQueue,
  studyStreak,
  weekProgress,
  type LearnState,
  type PathExtendMode,
  type TrackId,
} from "@/lib/learn-store";
import { freemiumUnlocked } from "@/lib/freemium";
import { listWeakCards } from "@/lib/error-notebook";
import { goalsLabel } from "@/lib/path-goals";
import { useI18n } from "@/lib/i18n";
import { CompanionHost } from "@/components/CompanionHost";

/** Progressive Learn hub — choose intent before loading the dense desk. */
type LearnFocus = "home" | "review" | "path" | "browse" | "all";

const FOCUS_VALUES: LearnFocus[] = ["home", "review", "path", "browse", "all"];

function parseFocus(raw: string | null): LearnFocus {
  if (raw && FOCUS_VALUES.includes(raw as LearnFocus)) return raw as LearnFocus;
  return "home";
}

function rememberFocus(focus: LearnFocus) {
  try {
    if (focus === "home") sessionStorage.removeItem(STORAGE_KEYS.learnFocus);
    else sessionStorage.setItem(STORAGE_KEYS.learnFocus, focus);
  } catch {
    /* private mode */
  }
}

export default function LearnPage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <Suspense
            fallback={
              <div className="page">
                <h1>Loading…</h1>
              </div>
            }
          >
            <LearnContent plan={user.plan} />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function LearnContent({ plan }: { plan: "free" | "pro" }) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const [state, setState] = useState<LearnState | null>(null);
  const focusFromUrl = params.get("focus");
  const [focus, setFocusState] = useState<LearnFocus>(() =>
    focusFromUrl ? parseFocus(focusFromUrl) : "home",
  );

  useEffect(() => {
    // Bare /learn always opens the intent chooser; deep links use ?focus=
    const next = focusFromUrl ? parseFocus(focusFromUrl) : "home";
    setFocusState(next);
    rememberFocus(next);
  }, [focusFromUrl]);

  function setFocus(next: LearnFocus) {
    setFocusState(next);
    rememberFocus(next);
    const q = new URLSearchParams(params.toString());
    if (next === "home") q.delete("focus");
    else q.set("focus", next);
    const qs = q.toString();
    router.replace(qs ? `/learn?${qs}` : "/learn", { scroll: false });
  }

  useEffect(() => {
    const qTrack = params.get("track");
    if (qTrack === "jp" || qTrack === "en" || qTrack === "zh") setPreferredTrack(qTrack);

    function reload() {
      // loadLearn() hard-wipes tracks when LEARN_PATHS_EPOCH bumps
      const s = loadLearn();
      setState(
        s.jp.placementDone || s.en.placementDone || s.zh?.placementDone
          ? ensureRoadmap(s.preferredTrack)
          : s,
      );
    }
    reload();
    const onVis = () => {
      if (document.visibilityState === "visible") reload();
    };
    window.addEventListener("focus", reload);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("focus", reload);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [params]);

  const track = state?.preferredTrack || "jp";
  const active = state
    ? track === "zh"
      ? state.zh
      : track === "en"
        ? state.en
        : state.jp
    : null;
  const due = state ? studyQueue(track, state).length : 0;
  const weakCount = state
    ? listWeakCards(
        track === "zh" ? state.zh.cards : track === "en" ? state.en.cards : state.jp.cards,
        track,
      ).length
    : 0;
  const progress = state ? pathOverallProgress(track, state) : 0;
  const weekIdx = state ? pathWeekIndex(track, state) : 0;
  const inv = active?.roadmap?.inventory;
  const hasPath = Boolean(active?.roadmap && active.pathActive);
  const buildStats = state ? pathBuildStats(track, state) : null;
  const cover = state ? getLevelCover(track, state) : null;
  const mastery = state ? getLevelMastery(track, state) : null;
  const pace = state ? getPathPace(track, state) : null;
  const todayPlan = state ? getTodayPlan(track, state) : null;
  const daily = state ? getDailyStudyProgress(track, state) : null;
  const promote = state ? canPromoteBand(track, state) : { ok: false, next: null, reason: "" };
  const trackLabel =
    track === "zh" ? t("trackZh") : track === "en" ? t("trackEn") : t("trackJp");
  const otherLabel =
    track === "jp" ? t("trackEn") : track === "en" ? t("trackZh") : t("trackJp");

  const weekPercents = useMemo(() => {
    if (!state || !active?.roadmap) return [];
    return active.roadmap.weeks.map((w) => ({
      week: w.week,
      title: w.title,
      pct: weekProgress(track, w.week, state),
    }));
  }, [state, active?.roadmap, track]);

  const doneActionIds = useMemo(() => {
    const ids = new Set<string>();
    if (!active?.roadmap || !state) return ids;
    for (const w of active.roadmap.weeks) {
      for (const a of w.actions) {
        if (isActionComplete(active, a, state.reviewsToday)) ids.add(a.id);
      }
    }
    return ids;
  }, [active, state]);

  const actionCredits = useMemo(() => {
    const map: Record<string, number> = {};
    if (!active?.roadmap) return map;
    for (const w of active.roadmap.weeks) {
      for (const a of w.actions) {
        map[a.id] = actionCredit(active, a);
      }
    }
    return map;
  }, [active]);

  if (!state || !active) {
    return (
      <div className="page">
        <h1>{t("loading")}</h1>
      </div>
    );
  }

  function switchTrack(next: TrackId) {
    setPreferredTrack(next);
    setState(ensureRoadmap(next));
  }

  function addToPath(mode: PathExtendMode) {
    const res = extendPath(track, mode);
    setState(ensureRoadmap(track));
    window.alert(res.message);
  }

  const starterActions: { name: string; desc: string; icon: IconName; href: string }[] = [
    {
      name: t("placement"),
      desc: active.placementDone
        ? `~${active.band} · ${t("placementDone")}`
        : t("placementTodo"),
      icon: "layers",
      href: `/learn/placement?track=${track}`,
    },
    {
      name: lang === "en" ? "Lessons" : "Bài học",
      desc: active.band
        ? lang === "en"
          ? `Library ~${active.band} · browse & add to path`
          : `Thư viện ~${active.band} · học lẻ / thêm path`
        : lang === "en"
          ? "Packaged vocab · grammar · kanji · mocks"
          : "Gói từ · ngữ pháp · kanji · mock",
      icon: "book",
      href: `/learn/lessons?track=${track}${active.band ? `&band=${active.band}` : ""}`,
    },
    {
      name: t("roadmap"),
      desc: active.roadmap
        ? `${active.roadmap.weeks.length} ${t("weeks")} · ${active.roadmap.inventory.vocab} ${t("vocabSrs")}`
        : t("roadmapAfter"),
      icon: "road",
      href: `/learn/roadmap?track=${track}`,
    },
    {
      name: t("reviews"),
      desc: active.pathActive
        ? `${due} ${t("dueCards")} · ${active.cards.length} ${t("inDeck")}`
        : t("reviewsEmpty"),
      icon: "book",
      href: `/learn/review?track=${track}`,
    },
    {
      name: lang === "en" ? "Skills libraries" : "Thư viện kỹ năng",
      desc:
        lang === "en"
          ? "Start with Time · then logic, money sense, planning…"
          : "Bắt đầu từ Thời gian · rồi logic, tiền, kế hoạch…",
      icon: "layers",
      href: "/learn/library",
    },
  ];

  const catalogActions: { name: string; desc: string; icon: IconName; href: string }[] = [
    {
      name: t("catalogVocab"),
      desc:
        track === "jp"
          ? lang === "en"
            ? "Full OpenJLPT · ~7.8k words N5–N1"
            : "OpenJLPT đầy đủ · ~7.8k từ N5–N1"
          : track === "zh"
            ? lang === "en"
              ? "HSK 3.0 · ~5.4k words HSK1–6"
              : "HSK 3.0 · ~5.4k từ HSK1–6"
            : lang === "en"
              ? "CEFR-J + Octanove · ~9.9k entries A1–C2"
              : "CEFR-J + Octanove · ~9.9k mục A1–C2",
      icon: "book",
      href: `/learn/vocab?track=${track}${active.band ? `&level=${active.band}` : ""}`,
    },
    {
      name: t("catalogGrammar"),
      desc:
        track === "jp"
          ? lang === "en"
            ? "OpenJLPT ~526 patterns + drills N5–N1"
            : "OpenJLPT ~526 mẫu + drills N5–N1"
          : track === "zh"
            ? lang === "en"
              ? "HSK-style drills · 120 patterns HSK1–6"
              : "Drills HSK-style · 120 mẫu HSK1–6"
            : lang === "en"
              ? "CEFR-style drills A1–C2"
              : "CEFR-style drills A1–C2",
      icon: "layers" as IconName,
      href: `/learn/grammar?track=${track}&view=list${active.band ? `&level=${active.band}` : ""}`,
    },
    ...(track === "jp"
      ? [
          {
            name: t("catalogKanji"),
            desc: lang === "en" ? "List + flash N5–N1" : "Danh sách + flash N5–N1",
            icon: "book" as IconName,
            href: `/learn/kanji?view=list&level=${active.band || "N5"}`,
          },
        ]
      : track === "zh"
        ? [
            {
              name: lang === "en" ? "Hanzi" : "Chữ Hán",
              desc: lang === "en" ? "List + flash HSK1–6 · ~1.9k chars" : "Danh sách + flash HSK1–6 · ~1.9k chữ",
              icon: "book" as IconName,
              href: `/learn/hanzi?view=list&level=${active.band || "HSK1"}`,
            },
          ]
        : []),
    {
      name: t("catalogDict"),
      desc:
        track === "jp"
          ? lang === "en"
            ? "Look up OpenJLPT N5–N1"
            : "Tra cứu OpenJLPT N5–N1"
          : track === "zh"
            ? lang === "en"
              ? "Look up HSK words + pinyin"
              : "Tra cứu HSK + pinyin"
            : lang === "en"
              ? "Look up CEFR A1–C2"
              : "Tra cứu CEFR A1–C2",
      icon: "search",
      href: `/learn/dictionary?track=${track}`,
    },
    {
      name: t("catalogMocks"),
      desc: lang === "en" ? "Timed vocab / listening" : "Vocab / nghe có đồng hồ",
      icon: "road",
      href: `/learn/mocks?track=${track}${active.band ? `&band=${encodeURIComponent(active.band)}` : ""}`,
    },
  ];

  const streak = studyStreak(state);
  const todayMins = minutesToday(state);
  const last7 = activityLast7Days(state);

  const showAll = focus === "all";
  const showReview = focus === "review" || showAll;
  const showPath = focus === "path" || showAll;
  const showBrowse = focus === "browse" || showAll;

  const trackSwitch = (
    <div className="segmented learn-track-switch">
      <button
        type="button"
        className={track === "jp" ? "active" : ""}
        onClick={() => switchTrack("jp")}
      >
        {t("trackJp")}
      </button>
      <button
        type="button"
        className={track === "en" ? "active" : ""}
        onClick={() => switchTrack("en")}
      >
        {t("trackEn")}
      </button>
      <button
        type="button"
        className={track === "zh" ? "active" : ""}
        onClick={() => switchTrack("zh")}
      >
        {t("trackZh")}
      </button>
    </div>
  );

  if (focus === "home") {
    return (
      <div className="page learn-page learn-intent-page">
        <div className="page-head learn-welcome">
          <div>
            <p className="eyebrow">{t("learnEyebrow")}</p>
            <h1 className="display-title">
              {lang === "en" ? "What do you want to study?" : "Bạn muốn học gì?"}
            </h1>
            <p className="lede">
              {lang === "en"
                ? "Pick one path — we only open that desk. Less noise, clearer next step."
                : "Chọn một hướng — chỉ mở khung đó. Ít ồn hơn, bước tiếp rõ hơn."}
            </p>
          </div>
          <div className="quota">
            {freemiumUnlocked() ? "Dev" : plan === "pro" ? "Pro" : "Free"}
            <br />
            <strong>
              {freemiumUnlocked() || plan === "pro" ? "JP · EN · ZH" : t("onePath")}
            </strong>
          </div>
        </div>

        {trackSwitch}

        <CompanionHost track={track} surface="learn" className="learn-companion" />

        <div className="learn-intent-grid">
          <button
            type="button"
            className="learn-intent-card"
            onClick={() => setFocus("review")}
          >
            <span className="learn-intent-kicker">
              {lang === "en" ? "Today" : "Hôm nay"}
            </span>
            <strong>{lang === "en" ? "Review & weak cards" : "Ôn bài & thẻ yếu"}</strong>
            <span>
              {lang === "en"
                ? `${due} due · ${weakCount} weak`
                : `${due} đến hạn · ${weakCount} thẻ yếu`}
            </span>
          </button>

          <button
            type="button"
            className="learn-intent-card"
            onClick={() => setFocus("path")}
          >
            <span className="learn-intent-kicker">
              {lang === "en" ? "Path" : "Lộ trình"}
            </span>
            <strong>
              {active.placementDone
                ? lang === "en"
                  ? `Continue ~${active.band || "band"}`
                  : `Tiếp tục ~${active.band || "band"}`
                : lang === "en"
                  ? "Start placement"
                  : "Làm placement"}
            </strong>
            <span>
              {active.pathActive
                ? lang === "en"
                  ? `${progress}% on path · streak ${streak}d`
                  : `${progress}% lộ trình · streak ${streak}d`
                : active.placementDone
                  ? lang === "en"
                    ? "Build or extend your lesson path"
                    : "Xây / nối thêm bài trên path"
                  : lang === "en"
                    ? "Find your band, then grow a path"
                    : "Xác định band rồi xây lộ trình"}
            </span>
          </button>

          <Link href="/learn/library" className="learn-intent-card">
            <span className="learn-intent-kicker">
              {lang === "en" ? "Discovery" : "Khám phá"}
            </span>
            <strong>
              {lang === "en" ? "Skills libraries" : "Thư viện kỹ năng"}
            </strong>
            <span>
              {lang === "en"
                ? "Time, logic, money sense, planning…"
                : "Thời gian, logic, tiền, kế hoạch…"}
            </span>
          </Link>

          <button
            type="button"
            className="learn-intent-card"
            onClick={() => setFocus("browse")}
          >
            <span className="learn-intent-kicker">
              {lang === "en" ? "Browse" : "Duyệt"}
            </span>
            <strong>
              {lang === "en" ? "Vocab · grammar · tools" : "Từ · ngữ pháp · công cụ"}
            </strong>
            <span>
              {lang === "en"
                ? "Open catalogs, dictionary, mocks when you need them"
                : "Mở catalog, từ điển, mock khi cần"}
            </span>
          </button>
        </div>

        {!active.placementDone ? (
          <p className="learn-intent-hint">
            <Link href={`/learn/placement?track=${track}`} className="text-button">
              {lang === "en"
                ? "New here? Start with placement →"
                : "Mới vào? Bắt đầu bằng placement →"}
            </Link>
          </p>
        ) : (
          <p className="learn-intent-hint">
            <button
              type="button"
              className="text-button"
              onClick={() => setFocus("all")}
            >
              {lang === "en"
                ? "Show full dashboard (advanced)"
                : "Xem toàn bộ bảng điều khiển (nâng cao)"}
            </button>
          </p>
        )}
      </div>
    );
  }

  const focusTitle =
    focus === "review"
      ? lang === "en"
        ? "Review"
        : "Ôn bài"
      : focus === "path"
        ? lang === "en"
          ? "Your path"
          : "Lộ trình"
        : focus === "browse"
          ? lang === "en"
            ? "Browse & tools"
            : "Duyệt & công cụ"
          : t("learnTitle");

  return (
    <div className="page learn-page">
      <div className="page-head learn-welcome learn-focus-head">
        <div>
          <button
            type="button"
            className="text-button learn-back-intent"
            onClick={() => setFocus("home")}
          >
            {lang === "en" ? "← Choose again" : "← Chọn lại hướng học"}
          </button>
          <h1 className="display-title">{focusTitle}</h1>
          <p className="lede muted">
            {trackLabel}
            {active.band ? ` · ~${active.band}` : ""}
            {focus === "all"
              ? lang === "en"
                ? " · full dashboard"
                : " · toàn bộ bảng điều khiển"
              : ""}
          </p>
        </div>
        <div className="quota learn-focus-tools">{trackSwitch}</div>
      </div>

      {showReview ? (
      <section className="learn-today-panel" aria-label={lang === "en" ? "Today" : "Hôm nay"}>
        <div>
          <h2>{lang === "en" ? "Today" : "Hôm nay"}</h2>
          <p>
            {lang === "en"
              ? `${due} in queue · ${weakCount} weak (Again/Hard)`
              : `${due} trong hàng ôn · ${weakCount} thẻ yếu (Lại/Khó)`}
            {daily
              ? lang === "en"
                ? ` · new ${daily.newDoneToday}/${daily.newCap}`
                : ` · mới ${daily.newDoneToday}/${daily.newCap}`
              : ""}
          </p>
        </div>
        <div className="learn-today-actions">
          <Link href={`/learn/review?track=${track}`}>
            <Button>{lang === "en" ? "Review now" : "Ôn ngay"}</Button>
          </Link>
          <Link href={`/learn/errors?track=${track}`}>
            <Button variant="secondary">
              {lang === "en" ? "Error notebook" : "Sổ lỗi"}
            </Button>
          </Link>
        </div>
      </section>
      ) : null}

      {showReview || showPath || showBrowse ? (
        <CompanionHost track={track} surface="learn" className="learn-companion" />
      ) : null}

      {showPath ? (
      <section className="active-path">
        <div>
          <span className="language-mark">{track === "jp" ? "日" : "EN"}</span>
          <p className="eyebrow">
            {active.pathActive ? t("pathActive") : t("pathIdle")} · {trackLabel}
          </p>
          <h2>
            {active.placementDone
              ? active.pathActive
                ? `${t("pathRoadmapApprox")} ~${active.band}`
                : lang === "en"
                  ? `Band ~${active.band} · add lessons when ready`
                  : `Band ~${active.band} · thêm bài khi sẵn sàng`
              : t("pathBeginPlacement")}
          </h2>
          <p>
            {active.roadmap
              ? active.roadmap.summary
              : active.placementDone
                ? lang === "en"
                  ? "Placement saved. Build your path gradually — one lesson, a chapter, or the full level."
                  : "Đã lưu band. Xây lộ trình từ từ — thêm 1 bài, một chương, hoặc cả cấp."
                : t("pathBeginHint")}
          </p>
          <small>
            {t("pathUnofficial")} {track === "jp" ? "JLPT" : "IELTS/CEFR"}
            {inv
              ? ` · ${inv.vocab} · ${inv.grammar}${inv.kanji ? ` · ${inv.kanji} kanji` : ""}`
              : ""}
            {active.pathGoals ? ` · ${goalsLabel(active.pathGoals, track)}` : ""}
          </small>
        </div>
        <div className="path-progress">
          <strong>{active.pathActive ? `${progress}%` : "0%"}</strong>
          <span>
            <i style={{ width: active.pathActive ? `${progress}%` : "0%" }} />
          </span>
          <small>
            {due} {t("reviewsDue")} · streak {streak}d
            {daily
              ? ` · ${daily.touched}/${daily.total} đã mở · mới hôm nay ${daily.newDoneToday}/${daily.newCap}`
              : ""}
          </small>
          {daily ? (
            <small style={{ display: "block", marginTop: 4 }}>{daily.summary}</small>
          ) : null}
          {active.pathActive && active.band ? (
            <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
              {cover ? (
                <small>
                  {lang === "en" ? "Cover" : "Cover"} {cover.primary}:{" "}
                  <strong>{cover.pct}%</strong> ({cover.have}/{cover.total})
                  {lang === "en" ? " · deck full ≠ learned" : " · nạp đủ ≠ đã học"}
                </small>
              ) : null}
              {mastery ? (
                <small>
                  Mastery <strong>{mastery.masteryPct}%</strong> ({mastery.touched}/{mastery.total})
                  {" · "}
                  Stable <strong>{mastery.stablePct}%</strong>
                </small>
              ) : null}
              {active.roadmap?.etaWeeks != null ? (
                <small>
                  ETA mềm ~{active.roadmap.etaWeeks} {lang === "en" ? "wk" : "tuần"}
                  {pace ? ` · ${pace.label}` : ""}
                  {lang === "en"
                    ? " · lessons unlock in sequence (no hard day lock)"
                    : " · bài nối tiếp (không khóa hết ngày)"}
                </small>
              ) : null}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Button
                  variant="secondary"
                  onClick={() => {
                    const n = appendBandVocab(track);
                    setState(loadLearn());
                    window.alert(
                      n
                        ? lang === "en"
                          ? `Added ${n} bridge/band cards.`
                          : `Đã nạp thêm ${n} thẻ bridge/band.`
                        : lang === "en"
                          ? "No more unused bridge words."
                          : "Hết từ bridge chưa nạp.",
                    );
                  }}
                >
                  {lang === "en" ? "Add bridge vocab" : "Nạp từ cầu"}
                </Button>
                {cover && cover.missing > 0 ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      const res = appendFullPrimaryVocab(track);
                      setState(loadLearn());
                      window.alert(
                        lang === "en"
                          ? `Added ${res.added} primary cards.`
                          : `Đã nạp ${res.added} thẻ primary.`,
                      );
                    }}
                  >
                    {lang === "en" ? "Backfill primary" : "Bù đủ primary"}
                  </Button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>
      ) : null}

      {showPath && active.placementDone && buildStats && buildStats.remainingLessons > 0 && buildStats.pathLessonCount === 0 ? (
        <section className="active-path" style={{ marginTop: 12 }}>
          <div>
            <p className="eyebrow">
              {lang === "en" ? "Build path" : "Xây lộ trình"}
            </p>
            <h2>
              {lang === "en"
                ? `${buildStats.remainingLessons} lessons ready · start your path`
                : `${buildStats.remainingLessons} bài sẵn sàng · bắt đầu lộ trình`}
            </h2>
            <p>
              {lang === "en"
                ? "Suggestion covers the whole band (vocab + grammar + skills), interleaved. Each path day = one lesson; pass needs ≥70% Good/Easy."
                : "Gợi ý phủ cả cấp (từ + ngữ pháp + skill), xen kẽ. Mỗi ngày = một bài; pass cần ≥70% Good/Easy."}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignSelf: "center" }}>
            <Button
              onClick={() => {
                const res = addSuggestedPath(track);
                setState(ensureRoadmap(track));
                window.alert(res.message);
              }}
            >
              {lang === "en" ? "Use suggestion" : "Dùng gợi ý"}
            </Button>
            <Link href={`/learn/lessons?track=${track}&band=${active.band || ""}`}>
              <Button variant="secondary">
                {lang === "en" ? "Browse lessons" : "Thư viện bài"}
              </Button>
            </Link>
            <Button variant="ghost" onClick={() => addToPath("full")}>
              {lang === "en" ? "Full level" : "Cả cấp"}
            </Button>
          </div>
        </section>
      ) : null}

      {showPath &&
      active.placementDone &&
      buildStats &&
      buildStats.pathLessonCount > 0 &&
      buildStats.remainingLessons > 0 ? (
        <p
          style={{
            marginTop: 10,
            marginBottom: 0,
            fontSize: 13,
            color: "var(--muted)",
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            alignItems: "center",
          }}
        >
          <span>
            {lang === "en"
              ? `${buildStats.pathLessonCount} on path · ${buildStats.remainingLessons} left in library`
              : `${buildStats.pathLessonCount} bài trên path · còn ${buildStats.remainingLessons} trong thư viện`}
          </span>
          <Link href={`/learn/lessons?track=${track}&band=${active.band || ""}`}>
            {lang === "en" ? "Add more" : "Thêm bài"}
          </Link>
          <button
            type="button"
            className="text-button"
            onClick={() => addToPath("lesson")}
          >
            {lang === "en" ? "+1 vocab" : "+1 bài từ"}
          </button>
        </p>
      ) : null}

      {showPath && promote.ok && promote.next ? (
        <section
          className="active-path"
          style={{ marginTop: 12, borderColor: "var(--accent)" }}
        >
          <div>
            <p className="eyebrow">{lang === "en" ? "Level up" : "Nâng cấp"}</p>
            <h2>
              {lang === "en" ? `Ready for ~${promote.next}` : `Sẵn sàng lên ~${promote.next}`}
            </h2>
            <p>{promote.reason}</p>
          </div>
          <Button
            onClick={() => {
              const res = promoteBand(track);
              setState(ensureRoadmap(track));
              window.alert(res.message);
            }}
          >
            {lang === "en" ? `Promote to ${promote.next}` : `Nâng band → ${promote.next}`}
          </Button>
        </section>
      ) : null}

      {showPath && hasPath ? (
        <LearnStats
          last7={last7}
          weekPercents={weekPercents}
          streak={streak}
          minutesToday={todayMins}
        />
      ) : null}

      {showPath && hasPath && active.roadmap ? (
        <PathTimeline
          plan={active.roadmap}
          track={track}
          progress={progress}
          weekIndex={weekIdx}
          weekPercents={weekPercents.map((w) => w.pct)}
          doneActionIds={doneActionIds}
          actionCredits={actionCredits}
          todayPlan={todayPlan}
        />
      ) : null}

      {showBrowse ? (
        <>
          <h3 className="learn-section-title">
            {hasPath ? t("pathTools") : t("pathStart")}
          </h3>
          <div className="action-grid">
            {starterActions.map((a) => (
              <Link key={a.name} href={a.href}>
                <Icon name={a.icon} />
                <span>
                  <strong>{a.name}</strong>
                  <small>{a.desc}</small>
                </span>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>

          <h3 className="learn-section-title">{t("pathLibrary")}</h3>
          <div className="action-grid catalog-grid">
            {catalogActions.map((a) => (
              <Link key={a.name} href={a.href}>
                <Icon name={a.icon} />
                <span>
                  <strong>{a.name}</strong>
                  <small>{a.desc}</small>
                </span>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>

          <section className="coming">
            <span className="language-mark muted">{track === "jp" ? "EN" : "日"}</span>
            <div>
              <p className="eyebrow">{otherLabel}</p>
              <h3>
                {track === "jp"
                  ? state.en.pathActive
                    ? `~${state.en.band}`
                    : t("pathOtherAlso")
                  : state.jp.pathActive
                    ? `~${state.jp.band}`
                    : t("pathOtherAlso")}
              </h3>
              <p>
                {t("pathSwitchHint")}
                {freemiumUnlocked()
                  ? " JP + EN đều mở (gói Free/Pro tạm tắt)."
                  : plan === "free"
                    ? t("pathFreeOne")
                    : t("pathProBoth")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchTrack(track === "jp" ? "en" : "jp")}
            >
              {t("pathSwitch")}
            </button>
          </section>

          {state.jp.pathActive ||
          state.en.pathActive ||
          state.jp.placementDone ||
          state.en.placementDone ? (
            <p style={{ marginTop: 24 }}>
              <Button
                variant="ghost"
                onClick={() => {
                  if (
                    !window.confirm(
                      lang === "en"
                        ? "Delete JP and EN paths (cards, roadmap, evidence)?"
                        : "Xóa hết lộ trình JP và EN (thẻ, roadmap, evidence)?",
                    )
                  ) {
                    return;
                  }
                  setState(resetLanguagePaths());
                }}
              >
                {lang === "en" ? "Delete JP + EN paths" : "Xóa lộ trình JP + EN"}
              </Button>
            </p>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
