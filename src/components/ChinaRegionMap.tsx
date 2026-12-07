"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import mapData from "@/data/china-region-paths.json";
import { CHINA_REGIONS, type ChinaRegionId } from "@/data/china-regions";

type Props = {
  selected: ChinaRegionId | "all";
  onSelect: (id: ChinaRegionId | "all") => void;
  counts: Partial<Record<ChinaRegionId, number>>;
  compact?: boolean;
};

type View = { x: number; y: number; w: number; h: number };

const BASE: View = {
  x: mapData.viewBox[0],
  y: mapData.viewBox[1],
  w: mapData.viewBox[2],
  h: mapData.viewBox[3],
};

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 7;
const REGION_IDS = new Set(CHINA_REGIONS.map((r) => r.id));

function clampView(v: View): View {
  const minW = BASE.w / MAX_ZOOM;
  const maxW = BASE.w / MIN_ZOOM;
  const w = Math.min(maxW, Math.max(minW, v.w));
  const h = (w / BASE.w) * BASE.h;
  const maxX = BASE.x + BASE.w - w;
  const maxY = BASE.y + BASE.h - h;
  return {
    x: Math.min(maxX, Math.max(BASE.x, v.x)),
    y: Math.min(maxY, Math.max(BASE.y, v.y)),
    w,
    h,
  };
}

function zoomAt(v: View, factor: number, cx: number, cy: number): View {
  const w = v.w / factor;
  const h = v.h / factor;
  const x = cx - ((cx - v.x) / v.w) * w;
  const y = cy - ((cy - v.y) / v.h) * h;
  return clampView({ x, y, w, h });
}

function fitBBox(bbox: number[], pad = 36): View {
  const [x0, y0, x1, y1] = bbox;
  let w = x1 - x0 + pad * 2;
  let h = y1 - y0 + pad * 2;
  const aspect = BASE.w / BASE.h;
  if (w / h > aspect) h = w / aspect;
  else w = h * aspect;
  return clampView({
    x: (x0 + x1) / 2 - w / 2,
    y: (y0 + y1) / 2 - h / 2,
    w,
    h,
  });
}

function regionFromTarget(target: EventTarget | null): ChinaRegionId | null {
  let el: Element | null = target instanceof Element ? target : null;
  while (el) {
    const id = el.getAttribute("data-region");
    if (id && REGION_IDS.has(id as ChinaRegionId)) return id as ChinaRegionId;
    el = el.parentElement;
  }
  return null;
}

/** Count badge sitting on the region — clearer than a location pin. */
function RegionBadge({
  x,
  y,
  count,
  active,
  hovered,
  scale,
}: {
  x: number;
  y: number;
  count?: number;
  active: boolean;
  hovered: boolean;
  scale: number;
}) {
  const s = Math.max(0.7, Math.min(1.25, 1 / Math.sqrt(scale)));
  const n = typeof count === "number" ? String(count) : "·";
  return (
    <g
      className={
        "map-region-badge" +
        (active ? " active" : "") +
        (hovered ? " hovered" : "")
      }
      transform={`translate(${x} ${y}) scale(${s})`}
      pointerEvents="none"
    >
      <circle className="map-region-badge-ring" r="11.5" />
      <circle className="map-region-badge-fill" r="9.5" />
      <text className="map-region-badge-text" y="3.5">
        {n}
      </text>
    </g>
  );
}

export function ChinaRegionMap({ selected, onSelect, counts, compact }: Props) {
  const [view, setView] = useState<View>(BASE);
  const [hovered, setHovered] = useState<ChinaRegionId | null>(null);
  const viewRef = useRef(view);
  viewRef.current = view;
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const drag = useRef<{
    pointerId: number;
    sx: number;
    sy: number;
    vx: number;
    vy: number;
    moved: boolean;
    region: ChinaRegionId | null;
  } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const byId = useMemo(() => {
    const m = new Map<string, (typeof mapData.regions)[number]>();
    for (const r of mapData.regions) m.set(r.id, r);
    return m;
  }, []);

  const zoomFactor = BASE.w / view.w;
  const inset = mapData.inset as { x: number; y: number; w: number; h: number } | null;
  const labelScale = Math.max(0.72, Math.min(1.35, 1 / Math.sqrt(zoomFactor)));

  const clientToSvg = useCallback((clientX: number, clientY: number) => {
    const el = svgRef.current;
    const v = viewRef.current;
    if (!el) return { x: v.x + v.w / 2, y: v.y + v.h / 2 };
    const rect = el.getBoundingClientRect();
    return {
      x: v.x + ((clientX - rect.left) / rect.width) * v.w,
      y: v.y + ((clientY - rect.top) / rect.height) * v.h,
    };
  }, []);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { x, y } = clientToSvg(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      setView((v) => zoomAt(v, factor, x, y));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clientToSvg]);

  useEffect(() => {
    if (selected === "all") {
      setView(BASE);
      return;
    }
    const r = byId.get(selected);
    if (r) setView(fitBBox(r.bbox, compact ? 48 : 32));
  }, [selected, byId, compact]);

  function toggleRegion(id: ChinaRegionId) {
    onSelect(selectedRef.current === id ? "all" : id);
  }

  function onPointerDown(e: ReactPointerEvent<SVGSVGElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = {
      pointerId: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      vx: view.x,
      vy: view.y,
      moved: false,
      region: regionFromTarget(e.target),
    };
  }

  function onPointerMove(e: ReactPointerEvent<SVGSVGElement>) {
    const id = regionFromTarget(e.target);
    setHovered(id);
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const el = svgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - d.sx) / rect.width) * view.w;
    const dy = ((e.clientY - d.sy) / rect.height) * view.h;
    if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 6) d.moved = true;
    if (!d.moved) return;
    setView((v) => clampView({ ...v, x: d.vx - dx, y: d.vy - dy }));
  }

  function onPointerUp(e: ReactPointerEvent<SVGSVGElement>) {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    drag.current = null;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      /* already released */
    }
    if (d.moved) return;
    const id = d.region ?? regionFromTarget(e.target);
    if (id) toggleRegion(id);
  }

  const selectedMeta =
    selected === "all" ? null : CHINA_REGIONS.find((r) => r.id === selected) || null;
  const hoverMeta = hovered ? CHINA_REGIONS.find((r) => r.id === hovered) : null;

  return (
    <div className={`japan-map-wrap china-map-wrap region-mode ${compact ? "is-compact" : ""}`}>
      <div className="japan-map-toolbar" role="toolbar" aria-label="Chọn vùng Trung Quốc">
        <button
          type="button"
          className={selected === "all" ? "chip map-chip active" : "chip map-chip"}
          onClick={() => onSelect("all")}
        >
          Toàn quốc
        </button>
        {CHINA_REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            className={selected === r.id ? "chip map-chip active" : "chip map-chip"}
            onClick={() => toggleRegion(r.id)}
            onMouseEnter={() => setHovered(r.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(r.id)}
            onBlur={() => setHovered(null)}
          >
            <span className="map-chip-name">{r.nameShort}</span>
            {typeof counts[r.id] === "number" ? (
              <span className="map-chip-count">{counts[r.id]}</span>
            ) : null}
          </button>
        ))}
      </div>

      <p className="japan-map-focus-label" aria-live="polite">
        {selectedMeta ? (
          <>
            <strong>{selectedMeta.nameShort}</strong>
            <span lang="zh-Hans">{selectedMeta.nameZh}</span>
            {typeof counts[selectedMeta.id] === "number" ? (
              <span className="map-focus-count">
                {counts[selectedMeta.id]} di sản
              </span>
            ) : null}
          </>
        ) : hoverMeta ? (
          <>
            <strong>{hoverMeta.nameShort}</strong>
            <span lang="zh-Hans">{hoverMeta.nameZh}</span>
            <span className="map-focus-hint">Nhấn để chọn vùng</span>
          </>
        ) : (
          <span className="is-all-text">
            Chạm một vùng trên bản đồ để lọc di sản
          </span>
        )}
      </p>

      <div className="japan-map-stage region">
        <div className="japan-map-controls" role="group" aria-label="Thu phóng bản đồ">
          <button
            type="button"
            onClick={() =>
              setView((v) => zoomAt(v, 1.25, v.x + v.w / 2, v.y + v.h / 2))
            }
            aria-label="Phóng to"
          >
            +
          </button>
          <button
            type="button"
            onClick={() =>
              setView((v) => zoomAt(v, 1 / 1.25, v.x + v.w / 2, v.y + v.h / 2))
            }
            aria-label="Thu nhỏ"
          >
            −
          </button>
          <button type="button" onClick={() => setView(BASE)} aria-label="Đặt lại">
            ↺
          </button>
          <span className="map-zoom-label">{Math.round(zoomFactor * 100)}%</span>
        </div>

        <svg
          ref={svgRef}
          className="japan-map region"
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          role="application"
          aria-label="Bản đồ thao tác vùng Trung Quốc — chạm vùng để chọn, kéo để pan"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => {
            if (!drag.current) setHovered(null);
          }}
        >
          <defs>
            <radialGradient id="region-sea" cx="38%" cy="34%" r="78%">
              <stop offset="0%" stopColor="#5a8f9a" />
              <stop offset="40%" stopColor="#3a6d78" />
              <stop offset="100%" stopColor="#1e4550" />
            </radialGradient>
            <linearGradient id="region-selected" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#e4efd4" />
              <stop offset="100%" stopColor="#b7c9a4" />
            </linearGradient>
            <linearGradient id="region-hover" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#d3e0c4" />
              <stop offset="100%" stopColor="#9bb08a" />
            </linearGradient>
            <filter id="region-land" x="-8%" y="-8%" width="116%" height="116%">
              <feDropShadow
                dx="0.4"
                dy="1"
                stdDeviation="0.9"
                floodColor="#0a2228"
                floodOpacity="0.35"
              />
            </filter>
            <filter id="region-pop" x="-14%" y="-14%" width="128%" height="128%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="1.8"
                floodColor="#f0e6d2"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          <rect
            x={BASE.x}
            y={BASE.y}
            width={BASE.w}
            height={BASE.h}
            fill="url(#region-sea)"
            pointerEvents="none"
          />
          {/* Soft atlas haze */}
          <rect
            x={BASE.x}
            y={BASE.y}
            width={BASE.w}
            height={BASE.h}
            fill="rgba(240,230,210,0.06)"
            pointerEvents="none"
          />

          {inset ? (
            <rect
              x={inset.x}
              y={inset.y}
              width={inset.w}
              height={inset.h}
              className="map-inset-frame region"
              rx={8}
              pointerEvents="none"
            />
          ) : null}

          {/* Draw dim regions first, then hovered/selected on top for clear stacking */}
          {mapData.regions.map((r) => {
            const id = r.id as ChinaRegionId;
            const isSel = selected === id;
            const isHover = hovered === id;
            const dim = selected !== "all" && !isSel;
            const meta = CHINA_REGIONS.find((x) => x.id === id)!;
            let fill: string = meta.terrain;
            if (isSel) fill = "url(#region-selected)";
            else if (isHover) fill = "url(#region-hover)";
            return (
              <path
                key={`viz-${r.id}`}
                d={r.d}
                className={
                  "map-region region" +
                  (isSel ? " selected" : "") +
                  (isHover ? " hovered" : "") +
                  (dim ? " dim" : "")
                }
                style={{ fill }}
                filter={isSel || isHover ? "url(#region-pop)" : "url(#region-land)"}
                pointerEvents="none"
              />
            );
          })}

          {mapData.regions.map((r) => {
            const id = r.id as ChinaRegionId;
            const isSel = selected === id;
            const isHover = hovered === id;
            return (
              <path
                key={`hit-${r.id}`}
                d={r.d}
                data-region={id}
                className={
                  "map-hit region" +
                  (isSel ? " selected" : "") +
                  (isHover ? " hovered" : "")
                }
                fill="transparent"
                stroke="transparent"
                strokeWidth={3}
                tabIndex={0}
                role="button"
                aria-pressed={isSel}
                aria-label={`${CHINA_REGIONS.find((x) => x.id === id)?.nameVi || id}${
                  typeof counts[id] === "number" ? `, ${counts[id]} di sản` : ""
                }`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleRegion(id);
                  }
                }}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered((h) => (h === id ? null : h))}
              >
                <title>
                  {CHINA_REGIONS.find((x) => x.id === id)?.nameVi}
                  {typeof counts[id] === "number" ? ` · ${counts[id]} di sản` : ""}
                </title>
              </path>
            );
          })}

          {mapData.regions.map((r) => {
            const id = r.id as ChinaRegionId;
            const isSel = selected === id;
            const isHover = hovered === id;
            const dim = selected !== "all" && !isSel;
            const meta = CHINA_REGIONS.find((x) => x.id === id)!;
            const plateW = Math.max(48, meta.nameShort.length * 7.4) * labelScale;
            const plateH = 18 * labelScale;
            return (
              <g
                key={`label-${r.id}`}
                data-region={id}
                className={
                  "map-label-group region" +
                  (isSel ? " hot" : "") +
                  (isHover ? " hovered" : "") +
                  (dim ? " dim" : "")
                }
              >
                <rect
                  className="map-label-plate"
                  x={r.labelX - plateW / 2}
                  y={r.labelY - 22 * labelScale}
                  width={plateW}
                  height={plateH}
                  rx={6 * labelScale}
                  pointerEvents="none"
                />
                <text
                  x={r.labelX}
                  y={r.labelY - 10 * labelScale}
                  className={"map-label-vi" + (isSel || isHover ? " hot" : "")}
                  style={{ fontSize: 11 * labelScale }}
                  pointerEvents="none"
                >
                  {meta.nameShort}
                </text>
                <RegionBadge
                  x={r.labelX}
                  y={r.labelY + 10}
                  count={counts[id]}
                  active={isSel}
                  hovered={isHover}
                  scale={zoomFactor}
                />
              </g>
            );
          })}

          {inset ? (
            <text
              x={inset.x + 8}
              y={inset.y + 14}
              className="map-inset-label region"
              pointerEvents="none"
            >
              沖縄 · Okinawa
            </text>
          ) : null}
        </svg>
      </div>

      <p className="map-hint">
        Chạm vùng để chọn / bỏ chọn · kéo để xem · + − hoặc lăn chuột để zoom
      </p>
    </div>
  );
}
