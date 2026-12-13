"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ChinaRegionMap } from "@/components/ChinaRegionMap";
import { JapanRegionMap } from "@/components/JapanRegionMap";
import { RequireAuth } from "@/components/RequireAuth";
import {
  CHINA_REGIONS,
  chinaAreasShort,
  chinaAreasToVi,
  chinaItemInRegion,
  type ChinaRegionId,
} from "@/data/china-regions";
import {
  REGIONS,
  itemInRegion,
  prefsShort,
  prefsToVi,
  type RegionId,
} from "@/data/japan-regions";
import {
  listCultureStories,
  type CultureStory,
} from "@/lib/culture-desk";
import { listCultureCnStories, type CultureCnStory } from "@/lib/culture-cn-desk";
import { CompanionHost } from "@/components/CompanionHost";
import { useI18n } from "@/lib/i18n";
import { addManualCard, loadLearn } from "@/lib/learn-store";

type CultureLocale = "jp" | "cn";
type AnyCultureStory = CultureStory | CultureCnStory;
type AnyRegionId = RegionId | ChinaRegionId;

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
  locale,
  highlight,
  compact,
  onAdded,
}: {
  i: AnyCultureStory;
  locale: CultureLocale;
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
      const track =
        locale === "cn"
          ? "zh"
          : learn.preferredTrack === "en"
            ? "en"
            : "jp";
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

  const placeShort =
    locale === "jp" ? prefsShort(i.areas) : chinaAreasShort(i.areas);
  const themes = i.themes.slice(0, compact ? 2 : 3);
  const themeExtra = Math.max(0, i.themes.length - themes.length);
  const nativeLang = locale === "cn" ? "zh-Hans" : "ja";
  const subIsEn = locale === "cn" && i.id < 9000;
  const showSub =
    Boolean(i.subname) &&
    i.subname !== i.name &&
    i.subname !== i.titleVi &&
    !compact;

  return (
    <article
      className={
        "culture-card" +
        (highlight ? " is-focus-item" : "") +
        (compact ? " is-compact" : "")
      }
      id={`culture-item-${i.id}`}
      data-culture-id={i.id}
      data-locale={locale}
    >
      <header className="culture-card-head">
        <span className="culture-desk-badge">{i.deskLabel}</span>
        {placeShort ? (
          <span className="culture-card-place" title={placeShort}>
            {placeShort}
          </span>
        ) : null}
      </header>
      <h3 className="culture-card-title">{i.titleVi || i.name}</h3>
      <p className="culture-native" lang={nativeLang}>
        {i.name}
      </p>
      {showSub ? (
        <p
          className="culture-subline"
          lang={subIsEn ? "en" : nativeLang}
          title={i.subname}
        >
          {i.subname}
        </p>
      ) : null}
      {themes.length ? (
        <div className="culture-theme-row" aria-label="Chủ đề">
          {themes.map((th) => (
            <span key={th} className="culture-theme-chip">
              {th}
            </span>
          ))}
          {themeExtra > 0 ? (
            <span className="culture-theme-chip is-more">+{themeExtra}</span>
          ) : null}
        </div>
      ) : null}
      {i.descVi ? <p className="culture-desc">{i.descVi}</p> : null}
      {!compact && (i.tipVi || i.angleVi) ? (
        <details className="culture-more">
          <summary>Góc học & gợi ý</summary>
          {i.tipVi ? (
            <p className="culture-tip">
              <strong>Gợi ý</strong> {i.tipVi}
            </p>
          ) : null}
          {i.angleVi ? <p className="culture-angle">{i.angleVi}</p> : null}
        </details>
      ) : null}
      {compact && i.tipVi ? (
        <p className="culture-tip culture-tip-compact">{i.tipVi}</p>
      ) : null}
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const localeParam = searchParams.get("locale");
  const [locale, setLocale] = useState<CultureLocale>(
    localeParam === "cn" ? "cn" : "jp",
  );

  function switchLocale(next: CultureLocale) {
    setLocale(next);
    setRegion("all");
    router.replace(`/culture?locale=${next}`);
  }
  const jpItems = useMemo(() => listCultureStories(), []);
  const cnItems = useMemo(() => listCultureCnStories(), []);
  const items = locale === "cn" ? cnItems : jpItems;
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState<string>("all");
  const [region, setRegion] = useState<AnyRegionId | "all">("all");
  const [banner, setBanner] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);
  const focused = region !== "all";
  const focusItemId = Number(searchParams.get("item") || "");

  useEffect(() => {
    if (localeParam === "cn" || localeParam === "jp") setLocale(localeParam);
  }, [localeParam]);

  useEffect(() => {
    setTheme("all");
    setQ("");
    setRegion("all");
  }, [locale]);

  useEffect(() => {
    if (!Number.isFinite(focusItemId) || focusItemId < 1) return;
    const el = document.getElementById(`culture-item-${focusItemId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [focusItemId, region, q, theme]);

  /** Themes for the current view — region-scoped when a map region is selected. */
  const allThemes = useMemo(() => {
    const pool =
      region === "all"
        ? items
        : items.filter((i) =>
            locale === "jp"
              ? itemInRegion(i.areas, region as RegionId)
              : chinaItemInRegion(i.areas, region as ChinaRegionId),
          );
    const s = new Set<string>();
    for (const i of pool) for (const th of i.themes) s.add(th);
    return [...s].sort((a, b) => a.localeCompare(b, "vi"));
  }, [items, region, locale]);

  useEffect(() => {
    if (theme !== "all" && !allThemes.includes(theme)) setTheme("all");
  }, [allThemes, theme]);

  useEffect(() => {
    setFilterOpen(false);
  }, [region, locale]);

  useEffect(() => {
    if (!filterOpen) return;
    function onDoc(e: MouseEvent) {
      if (!filterRef.current?.contains(e.target as Node)) setFilterOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setFilterOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [filterOpen]);

  const jpCounts = useMemo(() => {
    const c: Partial<Record<RegionId, number>> = {};
    for (const r of REGIONS) {
      c[r.id] = jpItems.filter((i) => itemInRegion(i.areas, r.id)).length;
    }
    return c;
  }, [jpItems]);

  const cnCounts = useMemo(() => {
    const c: Partial<Record<ChinaRegionId, number>> = {};
    for (const r of CHINA_REGIONS) {
      c[r.id] = cnItems.filter((i) => chinaItemInRegion(i.areas, r.id)).length;
    }
    return c;
  }, [cnItems]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => {
      if (region !== "all") {
        if (locale === "jp" && !itemInRegion(i.areas, region as RegionId)) return false;
        if (locale === "cn" && !chinaItemInRegion(i.areas, region as ChinaRegionId)) {
          return false;
        }
      }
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
        locale === "jp" ? prefsToVi(i.areas) : chinaAreasToVi(i.areas),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(s);
    });
  }, [items, q, region, theme, locale]);

  const featured = useMemo(() => {
    if (filtered.length === 0) return null;
    const day = Math.floor(Date.now() / 86400000);
    return filtered[day % filtered.length];
  }, [filtered]);

  const activeJp =
    focused && locale === "jp" ? REGIONS.find((r) => r.id === region) : null;
  const activeCn =
    focused && locale === "cn"
      ? CHINA_REGIONS.find((r) => r.id === region)
      : null;
  const regionLabel = activeJp?.nameVi || activeCn?.nameVi || "Toàn quốc";

  const listToolbar = (
    <div className="culture-list-toolbar">
      <div className="culture-toolbar-row">
        <label className="culture-search culture-search-compact">
          <span className="sr-only">
            {locale === "cn" ? "Tìm câu chuyện Trung" : "Tìm câu chuyện Nhật"}
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={locale === "cn" ? "Tìm VI / ZH…" : "Tìm VI / JP…"}
          />
        </label>
        <div className="culture-filter-menu" ref={filterRef}>
          <button
            type="button"
            className={
              "culture-filter-btn" +
              (theme !== "all" || filterOpen ? " is-active" : "")
            }
            aria-expanded={filterOpen}
            aria-haspopup="listbox"
            aria-label="Lọc chủ đề"
            onClick={() => setFilterOpen((v) => !v)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M4 5h16M7 12h10M10 19h4" />
            </svg>
            <span className="culture-filter-btn-label">Lọc</span>
            {theme !== "all" ? (
              <span className="culture-filter-dot" aria-hidden />
            ) : null}
          </button>
          {filterOpen ? (
            <div className="culture-filter-panel" role="listbox" aria-label="Chủ đề">
              <button
                type="button"
                role="option"
                aria-selected={theme === "all"}
                className={theme === "all" ? "is-active" : ""}
                onClick={() => {
                  setTheme("all");
                  setFilterOpen(false);
                }}
              >
                Mọi chủ đề
              </button>
              {allThemes.map((th) => (
                <button
                  key={th}
                  type="button"
                  role="option"
                  aria-selected={theme === th}
                  className={theme === th ? "is-active" : ""}
                  onClick={() => {
                    setTheme(th);
                    setFilterOpen(false);
                  }}
                >
                  {th}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <p className="culture-filter-status culture-filter-status-compact">
        <strong>{regionLabel}</strong>
        {theme !== "all" ? <> · {theme}</> : null}
        {q.trim() ? <> · “{q.trim()}”</> : null}
        {" · "}
        {filtered.length} câu chuyện
      </p>
    </div>
  );

  const cards = (
    <>
      <div className={"culture-grid" + (focused ? " is-side" : "")}>
        {filtered.map((i) => (
          <CultureCard
            key={`${locale}-${i.id}`}
            i={i}
            locale={locale}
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

  const regionHero = activeJp ? (
    <div className="culture-region-hero culture-region-hero-slim">
      <div className="culture-region-hero-top">
        <div>
          <p className="eyebrow" lang="ja">
            {activeJp.nameJa}
          </p>
          <h2>{activeJp.nameVi}</h2>
        </div>
        <button type="button" className="text-button" onClick={() => setRegion("all")}>
          ← Toàn quốc
        </button>
      </div>
      <p>{activeJp.blurbVi}</p>
      <span className="culture-region-meta">
        {jpCounts[activeJp.id] ?? 0} câu chuyện
      </span>
    </div>
  ) : activeCn ? (
    <div className="culture-region-hero culture-region-hero-slim">
      <div className="culture-region-hero-top">
        <div>
          <p className="eyebrow" lang="zh-Hans">
            {activeCn.nameZh}
          </p>
          <h2>{activeCn.nameVi}</h2>
        </div>
        <button type="button" className="text-button" onClick={() => setRegion("all")}>
          ← Toàn quốc
        </button>
      </div>
      <p>{activeCn.blurbVi}</p>
      <span className="culture-region-meta">
        {cnCounts[activeCn.id] ?? 0} câu chuyện
      </span>
    </div>
  ) : null;

  return (
    <div className={`page culture-page ${focused ? "is-focused" : ""}`}>
      <div className="page-head culture-welcome">
        <div>
          <p className="eyebrow">{t("cultureEyebrow")}</p>
          <h1 className="display-title">{t("cultureTitle")}</h1>
          <p>{t("cultureSub")}</p>
          <div className="segmented" style={{ marginTop: 12, marginBottom: 8 }}>
            <button
              type="button"
              className={locale === "jp" ? "active" : ""}
              onClick={() => switchLocale("jp")}
            >
              Nhật
            </button>
            <button
              type="button"
              className={locale === "cn" ? "active" : ""}
              onClick={() => switchLocale("cn")}
            >
              Trung
            </button>
          </div>
          <p className="culture-desk-intro">
            {locale === "cn" ? t("cultureIntroCn") : t("cultureIntroJp")}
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
          <Link
            href={locale === "cn" ? "/learn/review?track=zh" : "/learn/review"}
            className="text-button"
          >
            {t("cultureOpenReview")}
          </Link>
        </p>
      ) : null}

      <CompanionHost
        track={locale === "cn" ? "zh" : "jp"}
        surface="culture"
        className="learn-companion"
        selection={
          featured
            ? `${featured.titleVi || featured.name}. ${featured.angleVi || ""} ${featured.tipVi || ""}`.trim()
            : ""
        }
      />

      {!focused && featured ? (
        <section className="culture-featured panel" aria-label="Gợi ý hôm nay">
          <div className="culture-featured-copy">
            <p className="eyebrow">Gợi ý hôm nay · Study Desk</p>
            <h2>{featured.titleVi || featured.name}</h2>
            <p lang={locale === "cn" ? "zh-Hans" : "ja"} className="culture-ja">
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
                  if (locale === "jp") {
                    const r =
                      REGIONS.find((reg) => itemInRegion(featured.areas, reg.id))?.id ||
                      "all";
                    if (r !== "all") setRegion(r);
                  } else {
                    const r =
                      CHINA_REGIONS.find((reg) =>
                        chinaItemInRegion(featured.areas, reg.id),
                      )?.id || "all";
                    if (r !== "all") setRegion(r);
                  }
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
                {featured.themes.join(" · ")} ·{" "}
                {locale === "jp"
                  ? prefsToVi(featured.areas)
                  : chinaAreasToVi(featured.areas)}
              </span>
            </div>
          </div>
        </section>
      ) : null}

      <div
        className={`culture-stage ${focused ? "focused" : "overview"}${
          locale === "cn" ? " culture-stage-cn" : ""
        }`}
      >
        <div className="culture-map-pane">
          {locale === "jp" ? (
            <JapanRegionMap
              selected={region === "all" ? "all" : (region as RegionId)}
              onSelect={setRegion}
              counts={jpCounts}
              compact={focused}
            />
          ) : (
            <ChinaRegionMap
              selected={region === "all" ? "all" : (region as ChinaRegionId)}
              onSelect={setRegion}
              counts={cnCounts}
              compact={focused}
            />
          )}
        </div>

        {focused ? (
          <aside className="culture-side-pane">
            {regionHero}
            {listToolbar}
            <div className="culture-side-scroll">{cards}</div>
          </aside>
        ) : null}
      </div>

      {!focused ? (
        <div className="culture-below">
          {listToolbar}
          {cards}
        </div>
      ) : null}

      <p className="culture-attrib">
        {locale === "cn"
          ? "Culture CN (~116 mục): đủ danh sách UNESCO Atlas (~61, CC BY 4.0) + ~55 câu chuyện văn hóa Study Desk. Bản đồ 7 vùng (Aliyun Datav). Mỗi mục có chủ đề, tip học ZH và góc Desk — không phải đề HSK."
          : "Culture JP (~115 mục): Japan Heritage (seed MIT / code4fukui, ~60) + ~55 câu chuyện văn hóa Study Desk (Tết, trà, ẩm thực, lễ hội, vùng miền). Lớp biên tập + bản đồ offline — không thay thế trang Japan Heritage chính thức."}
      </p>
      <p style={{ marginTop: 8 }}>
        <Link href="/learn" className="text-button">
          ← Về học tập
        </Link>
      </p>
    </div>
  );
}
