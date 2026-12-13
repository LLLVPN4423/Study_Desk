import { loadCompanionMemory } from "./memory";
import type { AssistResult, AssistSuggestion, StudyContextPack } from "./types";

const STOP_LATIN = new Set(
  "the a an and or but for with from this that these those into onto your you are was were been being have has had will would can could should may might must not into about after before over under again then than too very just also only own same such".split(
    " ",
  ),
);

function uniqKeepOrder(items: string[], max: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const t = raw.trim();
    if (!t || seen.has(t)) continue;
    seen.add(t);
    out.push(t);
    if (out.length >= max) break;
  }
  return out;
}

/** CJK runs and meaningful Latin tokens from free text. */
export function extractStudyTerms(text: string, limit = 8): string[] {
  const src = text.replace(/\s+/g, " ").trim();
  if (!src) return [];
  const cjk = src.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]{2,12}/g) || [];
  const latin =
    src.match(/[A-Za-z][A-Za-z'-]{2,24}/g)?.filter((w) => !STOP_LATIN.has(w.toLowerCase())) ||
    [];
  return uniqKeepOrder([...cjk, ...latin], limit);
}

export function makeClozeFromSentence(sentence: string): {
  prompt: string;
  answer: string;
} | null {
  const s = sentence.replace(/\s+/g, " ").trim();
  if (s.length < 12) return null;
  const terms = extractStudyTerms(s, 6);
  const pick = terms.find((t) => t.length >= 2 && s.includes(t));
  if (!pick) return null;
  const prompt = s.replace(pick, "______");
  if (prompt === s) return null;
  return { prompt, answer: pick };
}

function firstSentence(text: string): string {
  const chunk = text.replace(/\s+/g, " ").trim();
  const m = chunk.match(/^(.+?[.!?。！？…]|.{20,120})/);
  return (m?.[1] || chunk).trim();
}

function trackLabel(track: StudyContextPack["track"]): string {
  return track === "zh" ? "Trung" : track === "en" ? "Anh" : "Nhật";
}

function buildGreeting(ctx: StudyContextPack): string {
  const h = ctx.hour;
  const when =
    h < 5
      ? "Đêm khuya"
      : h < 11
        ? "Buổi sáng"
        : h < 14
          ? "Buổi trưa"
          : h < 18
            ? "Buổi chiều"
            : "Buổi tối";
  const streak =
    ctx.streak >= 3
      ? ` · chuỗi ${ctx.streak} ngày`
      : ctx.streak === 1
        ? " · ngày 1 — bắt đầu tốt"
        : "";
  const band = ctx.band ? ` · ~${ctx.band}` : "";
  return `${when} · Companion ${trackLabel(ctx.track)}${band}${streak}`;
}

function buildCoachNote(ctx: StudyContextPack, focus: AssistSuggestion | null): string {
  if (focus?.reason) return focus.reason;

  if (ctx.selection) {
    return "Mình đang nhìn đoạn bạn chọn — tách thẻ hoặc cloze ngay sẽ gắn với tài liệu trên Desk.";
  }
  if (ctx.dueCount >= 8) {
    return `Hàng ôn khá dày (${ctx.dueCount}). Làm sạch trước khi thêm từ mới giúp FSRS ổn định hơn.`;
  }
  if (ctx.dueCount > 0) {
    return `Có ${ctx.dueCount} thẻ đến hạn — một vòng Review ngắn là đủ giữ nhịp.`;
  }
  if (ctx.weakCount > 0 && ctx.weakSamples[0]) {
    return `Mục yếu gần đây: «${ctx.weakSamples[0]}»${ctx.weakSamples[1] ? `, «${ctx.weakSamples[1]}»` : ""}. Nên xem sổ lỗi trước khi mở bài mới.`;
  }
  if (!ctx.placementDone) {
    return "Chưa có placement — làm bài đặt trình để Companion biết band và lộ trình phù hợp.";
  }
  if (!ctx.pathActive) {
    return "Placement xong nhưng lộ trình chưa bật — kích hoạt path để có tuần học rõ ràng.";
  }
  if (ctx.masteryPct != null && ctx.masteryPct >= 85) {
    return `Mastery ~${ctx.masteryPct}% — gần ngưỡng nâng band (cần stable + mock).`;
  }
  if (ctx.openFileName) {
    return `Đang mở «${ctx.openFileName}». Chọn một câu khó — mình sẽ gợi ý thẻ/cloze.`;
  }
  if (ctx.minutesToday === 0 && ctx.reviewsToday === 0) {
    return "Hôm nay chưa có dấu học — bắt đầu nhẹ bằng Review hoặc một bài ngắn.";
  }
  return `Hôm nay đã ~${ctx.minutesToday}′ · ${ctx.reviewsToday} lượt ôn. Giữ nhịp vừa sức là được.`;
}

function buildSessionPlan(ctx: StudyContextPack, focus: AssistSuggestion | null): string {
  if (ctx.selection && (focus?.kind === "card" || focus?.kind === "cloze")) {
    return "Kế hoạch 8′: lưu 1–2 thẻ từ đoạn chọn → ôn lại thẻ mới trong Review.";
  }
  if (ctx.dueCount >= 12) {
    return `Kế hoạch 15′: ôn ~10 thẻ đến hạn → nghỉ 1′ → xem sổ lỗi nếu còn sức.`;
  }
  if (ctx.dueCount > 0) {
    return `Kế hoạch 10′: Review ${Math.min(ctx.dueCount, 8)} thẻ → (tuỳ chọn) 1 mục yếu.`;
  }
  if (ctx.weakCount > 0) {
    return "Kế hoạch 12′: mở sổ lỗi → ôn lại 3 mục yếu → quay Desk ghi chú 1 câu.";
  }
  if (ctx.pathActive && ctx.newLeftToday > 0 && ctx.nextNewWord) {
    return `Kế hoạch 15′: học từ mới «${ctx.nextNewWord.slice(0, 28)}» → 1 bài ~${ctx.band || "band"} → Culture 1 thẻ.`;
  }
  if (ctx.pathActive) {
    return `Kế hoạch 15′: 1 bài ~${ctx.band || "band"} → Culture 1 góc học → đóng máy khi mệt.`;
  }
  return "Kế hoạch 10′: placement hoặc kích hoạt lộ trình → Review nếu đã có thẻ.";
}

function sortByPriority(items: AssistSuggestion[]): AssistSuggestion[] {
  return [...items].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}

/** Pure offline companion — coaches from FSRS + Desk/Learn/Culture context. */
export function buildDeterministicAssist(ctx: StudyContextPack): AssistResult {
  const suggestions: AssistSuggestion[] = [];
  const track = ctx.track;
  const band = ctx.band || (track === "zh" ? "HSK1" : track === "en" ? "A1" : "N5");
  const mem = loadCompanionMemory();
  const surfaceBoost =
    ctx.surface === "desk" ? 8 : ctx.surface === "culture" ? 6 : ctx.surface === "learn" ? 4 : 0;

  // ——— Priority actions (study hygiene) ———
  if (ctx.dueCount > 0) {
    const urgent = ctx.dueCount >= 8 ? 100 : 88;
    suggestions.push({
      id: "action-review",
      kind: "action",
      title:
        ctx.dueCount >= 8
          ? `Ưu tiên: dọn ${ctx.dueCount} thẻ đến hạn`
          : `Ôn ${ctx.dueCount} thẻ đến hạn`,
      detail:
        ctx.reviewsToday > 0
          ? `Hôm nay đã ôn ${ctx.reviewsToday} lượt — tiếp tục cho sạch hàng.`
          : "FSRS đang chờ. Một vòng ngắn trước tài liệu mới.",
      reason:
        ctx.dueCount >= 8
          ? "Hàng ôn dày — Companion ưu tiên Review trước mọi thứ khác."
          : "Thẻ đến hạn mất điểm nhớ nếu trì hoãn.",
      priority: urgent + (ctx.surface === "learn" ? 6 : 0),
      href: `/learn/review?track=${track}`,
    });
  }

  if (ctx.weakCount > 0) {
    const sample = ctx.weakSamples.slice(0, 2).join(" · ");
    suggestions.push({
      id: "action-errors",
      kind: "action",
      title: `${ctx.weakCount} mục yếu cần chữa`,
      detail: sample
        ? `Gần đây: ${sample}. Sổ lỗi gom Again/Hard.`
        : "Error notebook gom thẻ hay quên / Again nhiều lần.",
      reason: "Chữa điểm yếu trước khi mở thêm nội dung mới.",
      priority: 72 + Math.min(ctx.weakCount, 10) + (ctx.dueCount === 0 ? 8 : 0),
      href: `/learn/errors?track=${track}`,
    });
  }

  if (!ctx.placementDone) {
    suggestions.push({
      id: "action-placement",
      kind: "action",
      title: "Làm placement để mở lộ trình",
      detail: `Track ${track.toUpperCase()} — Companion cần band để coach đúng.`,
      reason: "Chưa biết trình độ → chưa thể lập kế hoạch tuần.",
      priority: 95,
      href: `/learn/placement?track=${track}`,
    });
  } else if (!ctx.pathActive) {
    suggestions.push({
      id: "action-path",
      kind: "action",
      title: "Bật lộ trình cá nhân",
      detail: `Band ~${band} đã có — kích hoạt path để có tuần học.`,
      reason: "Có band nhưng chưa có roadmap tuần.",
      priority: 80,
      href: `/learn?track=${track}&focus=path`,
    });
  } else {
    suggestions.push({
      id: "action-lessons",
      kind: "action",
      title: `Tiếp bài học ~${band}`,
      detail:
        ctx.nextNewWord && ctx.newLeftToday > 0
          ? `Còn ${ctx.newLeftToday} từ mới hôm nay · tiếp: «${ctx.nextNewWord.slice(0, 32)}»`
          : "Thư viện bài theo band — nối Desk với Learn.",
      reason: "Lộ trình đang mở — bài học giữ tiến độ tuần.",
      priority: 55 + (ctx.dueCount === 0 ? 12 : 0) + (ctx.surface === "learn" ? 4 : 0),
      href: `/learn/lessons?track=${track}`,
    });
  }

  // Culture — boost on culture surface; softer elsewhere when queue empty
  if (ctx.surface === "culture" || ctx.dueCount === 0) {
    suggestions.push({
      id: "action-culture",
      kind: "action",
      title:
        ctx.surface === "culture"
          ? "Thêm thẻ từ câu chuyện đang xem"
          : track === "zh"
            ? "Culture Trung · thêm thẻ ZH"
            : track === "en"
              ? "Culture (JP/CN) · đổi gió"
              : "Culture Nhật · thêm thẻ JP",
      detail:
        ctx.surface === "culture"
          ? "Mở «Góc học & gợi ý» trên thẻ → Thêm thẻ học (provenance culture)."
          : "Atlas vùng miền → góc học Study Desk, không phải cẩm nang du lịch.",
      reason:
        ctx.surface === "culture"
          ? "Bạn đang ở Culture — biến câu chuyện thành thẻ SRS ngay."
          : "Đổi gió văn hóa khi hàng ôn đã sạch.",
      priority: (ctx.surface === "culture" ? 70 : 35) + surfaceBoost / 2,
      href: track === "zh" ? "/culture?locale=cn" : "/culture?locale=jp",
    });
  }

  // ——— Desk selection intelligence ———
  const termLimit = ctx.surface === "desk" ? 5 : 4;
  const terms = extractStudyTerms(ctx.selection, termLimit);
  for (const [i, term] of terms.entries()) {
    suggestions.push({
      id: `card-${i}-${term.slice(0, 12)}`,
      kind: "card",
      title: i === 0 ? `Tách thẻ ngay · ${term}` : `Thẻ gợi ý · ${term}`,
      detail: ctx.openFileName
        ? `Từ «${ctx.openFileName}» — điền nghĩa rồi lưu SRS.`
        : "Từ đoạn đang chọn — điền nghĩa rồi lưu SRS.",
      reason:
        i === 0
          ? "Đoạn chọn đang mở — đây là cụm đáng học trước."
          : "Cụm phụ trong cùng đoạn — lưu nếu còn lạ.",
      priority: 92 - i * 4 + surfaceBoost,
      word: term,
      meaningHint: "",
    });
  }

  if (ctx.selection) {
    const cloze = makeClozeFromSentence(firstSentence(ctx.selection));
    if (cloze) {
      suggestions.push({
        id: "cloze-1",
        kind: "cloze",
        title: "Cloze theo ngữ cảnh",
        detail: "Ẩn một cụm trong câu — luyện nhớ không cần model.",
        reason: "Cloze gắn câu thật trên Desk → nhớ sâu hơn flashcard rời.",
        priority: 90 + surfaceBoost,
        clozePrompt: cloze.prompt,
        clozeAnswer: cloze.answer,
        word: cloze.answer,
        meaningHint: cloze.prompt,
      });
    }
  } else if (ctx.surface === "desk" && ctx.openFileName) {
    suggestions.push({
      id: "insight-select",
      kind: "insight",
      title: "Chọn một câu khó trên Desk",
      detail: `File «${ctx.openFileName}» đang mở — bôi đen 1 câu, Companion sẽ tách thẻ/cloze.`,
      reason: "Companion hiệu quả nhất khi có đoạn chọn.",
      priority: 48,
    });
  }

  if (ctx.adviceLine) {
    suggestions.push({
      id: "insight-path",
      kind: "insight",
      title: "Lời khuyên lộ trình",
      detail: ctx.adviceLine.slice(0, 220),
      reason: "Tín hiệu từ tiến độ tuần / evidence thật.",
      priority: 42,
      href: `/learn?track=${track}&focus=path`,
    });
  }

  if (ctx.masteryPct != null) {
    suggestions.push({
      id: "insight-mastery",
      kind: "insight",
      title: `Mastery ~${ctx.masteryPct}%${ctx.stablePct != null ? ` · stable ~${ctx.stablePct}%` : ""}`,
      detail:
        ctx.masteryPct >= 85
          ? "Đủ tín hiệu xem xét nâng band (cần stable + mock)."
          : "Tiếp tục ôn + bài theo band — cover ≠ đã học.",
      reason: "Mastery chỉ tăng khi học thật (chấm thẻ, mock…).",
      priority: 38,
      href: `/learn?track=${track}`,
    });
  }

  if (ctx.streak >= 2 && ctx.dueCount === 0 && !ctx.selection) {
    suggestions.push({
      id: "insight-streak",
      kind: "insight",
      title: `Giữ chuỗi ${ctx.streak} ngày`,
      detail: "Hàng ôn sạch — một bài ngắn hoặc Culture 1 thẻ là đủ giữ nhịp.",
      reason: "Chuỗi ngày quan trọng hơn học nhồi một buổi.",
      priority: 40,
      href: `/learn/lessons?track=${track}`,
    });
  }

  // Soft memory: bump previously focused item slightly if still relevant
  if (mem.lastFocusId && mem.lastTrack === track) {
    const hit = suggestions.find((s) => s.id === mem.lastFocusId);
    if (hit && (hit.priority ?? 0) >= 40) {
      hit.priority = (hit.priority ?? 0) + 5;
      hit.reason = (hit.reason || "") + " (tiếp việc bạn vừa chọn).";
    }
  }

  const ranked = sortByPriority(suggestions);
  const focus = ranked[0] || null;
  const greeting = buildGreeting(ctx);
  const summary = buildCoachNote(ctx, focus);
  const sessionPlan = buildSessionPlan(ctx, focus);

  return {
    provider: "none",
    usedModel: false,
    greeting,
    summary,
    sessionPlan,
    focusId: focus?.id || null,
    suggestions: ranked.slice(0, 10),
  };
}
