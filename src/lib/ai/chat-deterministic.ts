import { extractStudyTerms, makeClozeFromSentence } from "./deterministic";
import type {
  ChatFollowAction,
  CompanionChatResult,
  DeskCitation,
  StudyContextPack,
} from "./types";

function firstSentence(text: string): string {
  const chunk = text.replace(/\s+/g, " ").trim();
  const m = chunk.match(/^(.+?[.!?。！？…]|.{20,160})/);
  return (m?.[1] || chunk).trim();
}

function buildFollowActions(
  ctx: StudyContextPack,
  terms: string[],
  citations: DeskCitation[],
): ChatFollowAction[] {
  const actions: ChatFollowAction[] = [];
  const track = ctx.track;

  if (ctx.dueCount > 0) {
    actions.push({
      id: "link-review",
      label: `Ôn ${ctx.dueCount} thẻ`,
      kind: "link",
      href: `/learn/review?track=${track}`,
    });
  }
  if (ctx.weakCount > 0) {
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

  const lower = q.toLowerCase();
  const asksPlan =
    /ôn|học gì|hôm nay|next|plan|kế hoạch|review|due|yếu/.test(lower) ||
    q.length < 8;
  const asksExplain =
    /giải thích|explain|nghĩa|mean|dịch|grammar|ngữ pháp|từ/.test(lower) ||
    Boolean(selection);
  const asksDoc =
    /tài liệu|đoạn|file|pdf|note|tóm tắt|summar|nói gì|about/.test(lower) ||
    ctx.surface === "desk";

  if (asksPlan || (!asksExplain && !asksDoc && !selection && !citations.length)) {
    lines.push(
      ctx.dueCount > 0
        ? `Ưu tiên hôm nay: ôn ${ctx.dueCount} thẻ đến hạn trên track ${ctx.track.toUpperCase()}${ctx.band ? ` (~${ctx.band})` : ""}.`
        : ctx.weakCount > 0
          ? `Hàng ôn sạch — nên chữa ${ctx.weakCount} mục yếu${ctx.weakSamples[0] ? ` (vd. «${ctx.weakSamples[0]}»)` : ""}.`
          : ctx.pathActive
            ? `Có thể học tiếp bài ~${ctx.band || "band"} hoặc thêm thẻ từ Culture.`
            : "Nên làm placement / bật lộ trình để Companion coach đúng band.",
    );
    if (ctx.minutesToday === 0 && ctx.reviewsToday === 0) {
      lines.push("Hôm nay chưa có dấu học — bắt đầu nhẹ bằng Review hoặc một câu hỏi về đoạn đang chọn.");
    }
  }

  if (asksExplain || selection) {
    if (selection) {
      lines.push(`Đoạn bạn đang xem (${selection.length} ký tự):`);
      lines.push(`「${firstSentence(selection)}」`);
      if (terms.length) {
        lines.push(
          `Cụm đáng học: ${terms.map((t) => `«${t}»`).join(", ")}. Bấm Thẻ/Cloze bên dưới để đưa vào SRS.`,
        );
      } else {
        lines.push("Chưa tách được cụm rõ — thử bôi đen một câu ngắn hơn (JP/ZH/EN).");
      }
    } else if (terms.length) {
      lines.push(`Từ câu hỏi, gợi ý học: ${terms.map((t) => `«${t}»`).join(", ")}.`);
    } else {
      lines.push("Hãy bôi đen một đoạn trên Desk hoặc hỏi cụ thể (vd. «giải thích đoạn chọn»).");
    }
  }

  if ((asksDoc || ctx.surface === "desk") && citations.length) {
    lines.push("Theo tài liệu trên Desk:");
    for (const [i, c] of citations.slice(0, 3).entries()) {
      lines.push(`(${i + 1}) «${c.fileName}» — ${c.snippet}`);
    }
    lines.push("Companion offline chỉ trích đoạn khớp từ khóa — bật Private (WebLLM) hoặc Cloud (BYOK) để diễn giải sâu hơn.");
  } else if (asksDoc && !citations.length) {
    lines.push(
      "Chưa tìm thấy đoạn Desk khớp. Mở file note/doc, hoặc chọn văn bản trong Studio rồi hỏi lại.",
    );
  }

  if (ctx.surface === "culture" && selection) {
    lines.push("Góc Culture: biến câu chuyện thành thẻ SRS (provenance culture) rồi ôn trong Review.");
  }

  if (!lines.length) {
    lines.push(
      "Mình là Companion offline. Hỏi «ôn gì hôm nay», «giải thích đoạn chọn», hoặc nêu từ khóa trong tài liệu Desk.",
    );
  }

  const answer = lines.join("\n\n");
  const followActions = buildFollowActions(ctx, terms, citations);

  return {
    answer,
    citations,
    provider: "none",
    usedModel: false,
    engineNote: "Offline · FSRS + Desk keyword",
    followActions,
  };
}

/** System prompt fragment for LLM adapters (private/cloud). */
export function buildChatSystemPrompt(ctx: StudyContextPack, citations: DeskCitation[]): string {
  const citeBlock = citations.length
    ? citations
        .map((c, i) => `[${i + 1}] ${c.fileName}: ${c.snippet}`)
        .join("\n")
    : "(no desk snippets)";
  return [
    "You are Study Desk Companion — a concise bilingual (VI/EN) study coach.",
    "Help with language learning and grounded answers about the user's desk notes.",
    "Prefer short paragraphs. If evidence is thin, say so. Do not invent citations.",
    `Track=${ctx.track} band=${ctx.band || "?"} due=${ctx.dueCount} weak=${ctx.weakCount} streak=${ctx.streak}.`,
    ctx.selection ? `Selection: """${ctx.selection.slice(0, 1200)}"""` : "No selection.",
    `Evidence:\n${citeBlock}`,
  ].join("\n");
}
