import { extractStudyTerms, makeClozeFromSentence } from "./deterministic";
import type {
  ChatFollowAction,
  CompanionChatResult,
  DeskCitation,
  StudyContextPack,
} from "./types";
import type { TrackId } from "@/lib/learn-store-core";

function firstSentence(text: string): string {
  const chunk = text.replace(/\s+/g, " ").trim();
  const m = chunk.match(/^(.+?[.!?。！？…]|.{20,160})/);
  return (m?.[1] || chunk).trim();
}

function trackLabel(track: TrackId): { vi: string; en: string; exam: string } {
  if (track === "zh") return { vi: "tiếng Trung", en: "Chinese", exam: "HSK" };
  if (track === "en") return { vi: "tiếng Anh", en: "English", exam: "CEFR-J" };
  return { vi: "tiếng Nhật", en: "Japanese", exam: "JLPT / OpenJLPT" };
}

/** Detect if user asks to study a language; may differ from active track. */
function detectWantedTrack(q: string): TrackId | null {
  const s = q.toLowerCase();
  if (/nhật|japanese|nihongo|日本語|jlpt/.test(s)) return "jp";
  if (/trung|chinese|hsk|中文|汉语|漢語/.test(s)) return "zh";
  if (/anh|english|ielts|cefr|tiếng anh/.test(s)) return "en";
  return null;
}

function isStudyIntent(q: string): boolean {
  const s = q.toLowerCase();
  return (
    /học|ôn|study|learn|luyện|review|kế hoạch|plan|bắt đầu|start|giúp|help|yếu|due/.test(s) ||
    Boolean(detectWantedTrack(q)) ||
    q.trim().length <= 40
  );
}

function buildFollowActions(
  ctx: StudyContextPack,
  terms: string[],
  citations: DeskCitation[],
  track: TrackId,
): ChatFollowAction[] {
  const actions: ChatFollowAction[] = [];

  actions.push({
    id: "link-learn",
    label: `Hub Learn · ${track.toUpperCase()}`,
    kind: "link",
    href: `/learn?track=${track}`,
  });

  if (ctx.dueCount > 0 || track === ctx.track) {
    actions.push({
      id: "link-review",
      label: ctx.dueCount > 0 ? `Ôn ${ctx.dueCount} thẻ` : "Review",
      kind: "link",
      href: `/learn/review?track=${track}`,
    });
  }
  if (ctx.weakCount > 0 && track === ctx.track) {
    actions.push({
      id: "link-errors",
      label: "Sổ lỗi",
      kind: "link",
      href: `/learn/errors?track=${track}`,
    });
  }

  const top = terms[0];
  if (top) {
    actions.push({
      id: "card-top",
      label: `Thẻ · ${top}`,
      kind: "card",
      word: top,
      meaningHint: "",
    });
    const clozeSrc = ctx.selection || citations[0]?.snippet || "";
    const cloze = clozeSrc ? makeClozeFromSentence(firstSentence(clozeSrc)) : null;
    if (cloze) {
      actions.push({
        id: "cloze-top",
        label: "Cloze nhanh",
        kind: "cloze",
        word: cloze.answer,
        clozePrompt: cloze.prompt,
        meaningHint: cloze.prompt,
      });
    }
  }

  return actions.slice(0, 4);
}

function buildLanguagePlan(ctx: StudyContextPack, wanted: TrackId | null): string[] {
  const focus = wanted || ctx.track;
  const label = trackLabel(focus);
  const lines: string[] = [];

  if (wanted && wanted !== ctx.track) {
    lines.push(
      `Bạn muốn học ${label.vi} (${label.en}). Track đang mở trên Desk là ${ctx.track.toUpperCase()} — hãy chuyển sang ${focus.toUpperCase()} ở hub Learn để SRS khớp.`,
    );
  } else {
    lines.push(
      `Đang coach ${label.vi} (${label.exam})${ctx.band ? ` · band ${ctx.band}` : ""}.`,
    );
  }

  if (focus === ctx.track) {
    if (ctx.dueCount > 0) {
      lines.push(
        `Bước 1: Review ${ctx.dueCount} thẻ đến hạn (FSRS). Đây là việc hiệu quả nhất hôm nay.`,
      );
    } else if (ctx.weakCount > 0) {
      lines.push(
        `Hàng ôn sạch. Bước 1: chữa ${ctx.weakCount} mục yếu${ctx.weakSamples[0] ? ` (vd. «${ctx.weakSamples[0]}»)` : ""} trong Sổ lỗi.`,
      );
    } else if (!ctx.placementDone) {
      lines.push(`Bước 1: làm Placement ${focus.toUpperCase()} để Companion biết band.`);
    } else if (ctx.pathActive) {
      lines.push(
        `Bước 1: học tiếp bài trên lộ trình${ctx.band ? ` ~${ctx.band}` : ""}${ctx.nextNewWord ? ` (từ mới gợi ý: «${ctx.nextNewWord}»)` : ""}.`,
      );
    } else {
      lines.push("Bước 1: bật lộ trình Learn hoặc thêm thẻ từ bài / Culture.");
    }

    lines.push(
      "Bước 2 (10–15 phút): đọc một đoạn ngắn → bôi đen → Companion tách thẻ/cloze → Review lại.",
    );
    if (ctx.minutesToday === 0 && ctx.reviewsToday === 0) {
      lines.push("Hôm nay chưa có phiên học — bắt đầu bằng Review hoặc một câu hỏi cụ thể (không cần đoạn văn dài).");
    }
    if (ctx.adviceLine) {
      lines.push(`Gợi ý lộ trình: ${ctx.adviceLine}`);
    }
  } else {
    lines.push(`Mở /learn?track=${focus} → Placement (nếu chưa) → Lessons → Review hàng ngày.`);
    lines.push("Companion chỉ đếm due/weak đúng khi track đang chọn khớp ngôn ngữ bạn muốn học.");
  }

  return lines;
}

/** Always-available grounded reply — language + document, no model. */
export function buildDeterministicChat(input: {
  userMessage: string;
  ctx: StudyContextPack;
  citations: DeskCitation[];
}): CompanionChatResult {
  const { userMessage, ctx, citations } = input;
  const q = userMessage.trim();
  const selection = ctx.selection.trim();
  const terms = extractStudyTerms(selection || q, 5);
  const lines: string[] = [];
  const wanted = detectWantedTrack(q);
  const lower = q.toLowerCase();

  const asksExplain =
    /giải thích|explain|nghĩa|mean|dịch|grammar|ngữ pháp|từ khó|kanji|hanzi/.test(lower) ||
    Boolean(selection);
  const asksDoc =
    /tài liệu|đoạn|file|pdf|note|tóm tắt|summar|nói gì|about/.test(lower) ||
    (ctx.surface === "desk" && !wanted && !isStudyIntent(q));
  const asksStudy = isStudyIntent(q) || Boolean(wanted);

  if (asksStudy && !asksExplain && !(asksDoc && citations.length && !wanted)) {
    lines.push(...buildLanguagePlan(ctx, wanted));
  }

  if (asksExplain || selection) {
    if (selection) {
      lines.push(`Đoạn đang chọn (${selection.length} ký tự) — track ${ctx.track.toUpperCase()}:`);
      lines.push(`「${firstSentence(selection)}」`);
      if (terms.length) {
        lines.push(
          `Cụm đáng học: ${terms.map((t) => `«${t}»`).join(", ")}. Bấm Thẻ/Cloze để đưa vào SRS.`,
        );
      } else {
        lines.push("Chưa tách được cụm rõ — bôi một câu ngắn hơn (JP/ZH/EN).");
      }
    } else if (terms.length && !wanted) {
      lines.push(`Gợi ý học từ câu hỏi: ${terms.map((t) => `«${t}»`).join(", ")}.`);
    } else if (!asksStudy) {
      lines.push("Bôi đen một đoạn trên Desk hoặc hỏi cụ thể (vd. «giải thích đoạn chọn»).");
    }
  }

  if ((asksDoc || ctx.surface === "desk") && citations.length) {
    lines.push("Theo tài liệu trên Desk:");
    for (const [i, c] of citations.slice(0, 3).entries()) {
      lines.push(`(${i + 1}) «${c.fileName}» — ${c.snippet}`);
    }
    lines.push(
      "Offline chỉ trích đoạn khớp từ khóa. Bật Cloud (server/BYOK) nếu cần diễn giải sâu hơn — không dùng WebLLM trên máy.",
    );
  } else if (asksDoc && !citations.length && !asksStudy) {
    lines.push(
      "Chưa tìm thấy đoạn Desk khớp. Mở note/doc, chọn văn bản trong Studio rồi hỏi lại.",
    );
  }

  if (ctx.surface === "culture" && selection) {
    lines.push("Góc Culture: biến câu chuyện thành thẻ SRS rồi ôn trong Review.");
  }

  if (!lines.length) {
    const label = trackLabel(ctx.track);
    lines.push(
      `Mình là Companion học ${label.vi}. Hỏi «ôn gì hôm nay», «học ${label.vi}», hoặc bôi đoạn trên Desk để tách thẻ.`,
    );
  }

  const answer = lines.join("\n\n");
  const actionTrack = wanted || ctx.track;
  const followActions = buildFollowActions(ctx, terms, citations, actionTrack);

  return {
    answer,
    citations,
    provider: "none",
    usedModel: false,
    engineNote: "Offline · FSRS + Desk keyword",
    followActions,
  };
}

/** System prompt for server/BYOK — strict study coach, no WebLLM fluff. */
export function buildChatSystemPrompt(ctx: StudyContextPack, citations: DeskCitation[]): string {
  const citeBlock = citations.length
    ? citations.map((c, i) => `[${i + 1}] ${c.fileName}: ${c.snippet}`).join("\n")
    : "(no desk snippets)";
  const label = trackLabel(ctx.track);
  return [
    "You are Study Desk Companion — a practical language-study coach inside a personal study web app.",
    `Active learn track: ${ctx.track.toUpperCase()} = ${label.en} (${label.vi}, ${label.exam}).`,
    "CRITICAL:",
    `- If the user asks to study Japanese / tiếng Nhật / 日本語, coach Japanese (JLPT), NOT Vietnamese, NOT Chinese, NOT English unless they ask.`,
    `- If they ask Chinese / HSK, coach Chinese. If English, coach English.`,
    `- Never invent a different target language than the user named. Never write generic motivational essays.`,
    "- Answer in Vietnamese by default (short, concrete). Use the target language only for examples/vocab.",
    "- Prefer actionable steps tied to Review / Lessons / weak cards / Desk selection.",
    "- If evidence is thin, say so. Do not invent citations.",
    `Stats: band=${ctx.band || "?"} due=${ctx.dueCount} weak=${ctx.weakCount} streak=${ctx.streak} reviewsToday=${ctx.reviewsToday}.`,
    ctx.weakSamples.length ? `Weak samples: ${ctx.weakSamples.join(", ")}` : "No weak samples.",
    ctx.selection ? `Selection: """${ctx.selection.slice(0, 1200)}"""` : "No selection.",
    `Evidence:\n${citeBlock}`,
  ].join("\n");
}
