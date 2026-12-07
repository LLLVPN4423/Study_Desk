"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ChinaRegionMap } from "@/components/ChinaRegionMap";
import { JapanRegionMap } from "@/components/JapanRegionMap";
import { RequireAuth } from "@/components/RequireAuth";
import {
  CHINA_REGIONS,
  chinaAreasToVi,
  chinaItemInRegion,
  type ChinaRegionId,
} from "@/data/china-regions";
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
import { listCultureCnStories, type CultureCnStory } from "@/lib/culture-cn-desk";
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

  const placeLabel =
    locale === "jp" ? prefsToVi(i.areas) : chinaAreasToVi(i.areas);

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
      <p className="culture-ja" lang={locale === "cn" ? "zh-Hans" : "ja"}>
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
        <p className="culture-sub" lang={locale === "cn" ? "en" : "ja"}>
          {i.subname}
        </p>
      ) : null}
      <small className="culture-places">
        {placeLabel}
        {!compact && locale === "jp" ? (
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

  const allThemes = useMemo(() => {
    const s = new Set<string>();
    for (const i of items) for (const th of i.themes) s.add(th);
    return [...s].sort((a, b) => a.localeCompare(b, "vi"));
  }, [items]);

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

  const search = (
    <label className="culture-search">
      {locale === "cn"
        ? "Tìm theo tên VI / ZH, chủ đề hoặc vùng"
        : "Tìm theo tên VI / JP, chủ đề hoặc tỉnh"}
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={
          locale === "cn"
            ? "vd. Trường Thành, Tây Hồ, Tô Châu…"
            : "vd. trà, Kamakura, Kyoto, tơ lụa…"
        }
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
            {locale === "cn"
              ? "Di sản UNESCO Trung Quốc (Atlas open data) + biên tập Study Desk: chủ đề, góc học ZH và gợi ý thẻ — không chỉ đường link."
              : "Nguồn ngoài được Study Desk biên tập lại: chủ đề, góc học JP và gợi ý thẻ — để di sản thành tài liệu học của bạn, không chỉ đường link."}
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
        {locale === "jp" ? (
          <div className="culture-map-pane">
            <JapanRegionMap
              selected={region === "all" ? "all" : (region as RegionId)}
              onSelect={setRegion}
              counts={jpCounts}
              compact={focused}
            />
          </div>
        ) : (
          <div className="culture-map-pane">
            <ChinaRegionMap
              selected={region === "all" ? "all" : (region as ChinaRegionId)}
              onSelect={setRegion}
              counts={cnCounts}
              compact={focused}
            />
          </div>
        )}

        {focused && activeJp ? (
          <aside className="culture-side-pane">
            <div className="culture-region-hero">
              <p className="eyebrow" lang="ja">
                {activeJp.nameJa}
              </p>
              <h2>{activeJp.nameVi}</h2>
              <p>{activeJp.blurbVi}</p>
              <p className="culture-region-desk">{regionDeskHook(activeJp.id)}</p>
              <span className="culture-region-meta">
                {jpCounts[activeJp.id] ?? 0} di sản · {activeJp.prefectures.length} tỉnh/thành
              </span>
              <div className="culture-pref-chips">
                {activeJp.prefectures.map((p) => (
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

        {focused && activeCn ? (
          <aside className="culture-side-pane">
            <div className="culture-region-hero">
              <p className="eyebrow" lang="zh-Hans">
                {activeCn.nameZh}
              </p>
              <h2>{activeCn.nameVi}</h2>
              <p>{activeCn.blurbVi}</p>
              <p className="culture-region-desk">
                Góc Study Desk: đọc tên di sản Hán → pinyin → thêm thẻ track ZH.
              </p>
              <span className="culture-region-meta">
                {cnCounts[activeCn.id] ?? 0} di sản · {activeCn.areasEn.length} tỉnh/vùng
              </span>
              <div className="culture-pref-chips">
                {activeCn.areasEn.map((p) => (
                  <span key={p}>{p}</span>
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
        {locale === "cn"
          ? "Di sản Trung dựa Atlas of China UNESCO open data (CC BY 4.0) / UNESCO WH. Bản đồ 7 vùng macro từ outline tỉnh (Aliyun Datav areas_v3). Study Desk thêm lớp biên tập (chủ đề, góc học ZH, gợi ý thẻ) — không phải đề HSK chính thức."
          : "Câu chuyện gốc từ Japan Heritage (seed MIT / code4fukui). Study Desk thêm lớp biên tập riêng (chủ đề, góc học, gợi ý thẻ) và bản đồ địa lý offline — không thay thế trang chính thức, không liên kết Cục Văn hóa Nhật."}
      </p>
      <p style={{ marginTop: 8 }}>
        <Link href="/learn" className="text-button">
          ← Về học tập
        </Link>
      </p>
    </div>
  );
}
