/**
 * Migrates legacy flat skills packs → byLevel discovery structure.
 * Preserves unit ids. Run: node scripts/migrate-flat-to-bylevel.mjs
 * Then: node scripts/generate-skills-packs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "src", "data", "skills");

const PACK_META = {
  "econ-basics": {
    blurb:
      "Học chọn lựa khi đồ không đủ, tiền tiêu vặt, trao đổi và chia sẻ — qua chuyện nhà, trường, chợ.",
    goals: [
      "Hiểu muốn nhiều mà nguồn lực có hạn.",
      "Chọn và đổi dựa trên giá trị, không chỉ theo thích nhất thời.",
      "Chia sẻ và tiêu vặt có lý do rõ.",
    ],
  },
  critical: {
    blurb:
      "Hỏi ai nói, cần bằng chứng gì, phân biệt cảm xúc–tin đồn — bình tĩnh, không tin mù.",
    goals: [
      "Tìm nguồn và hỏi bằng chứng trước khi tin.",
      "Tách cảm xúc, quảng cáo và sự thật kiểm được.",
      "Đổi ý khi có chứng mới — không xấu hổ.",
    ],
  },
  "ai-intro": {
    blurb:
      "AI đoán theo mẫu, có thể sai mà vẫn trông chắc — học hỏi an toàn, giữ bí mật, để người quyết định cuối.",
    goals: [
      "Hiểu AI dự đoán mẫu, không “biết hết”.",
      "Không đưa thông tin riêng tư vào câu hỏi.",
      "Kiểm lại và tự quyết định thay vì tin mù.",
    ],
  },
  "time-basics": {
    blurb:
      "Một ngày không thêm giờ — học chọn việc, ước lượng, chia nhỏ, nghỉ đúng lúc và giữ thói quen nhỏ.",
    goals: [
      "Chọn việc quan trọng trước khi hết giờ.",
      "Ước lượng và chia việc lớn thành bước nhỏ.",
      "Nghỉ có chủ đích để học lâu hơn.",
    ],
  },
  "plan-basics": {
    blurb:
      "Mục tiêu một câu, ghi việc ra ngoài, xếp thứ tự, phân biệt gấp–quan trọng, khung ngày ngắn và nhìn lại cuối ngày.",
    goals: [
      "Viết mục tiêu rõ và danh sách việc nhìn thấy được.",
      "Xếp thứ tự theo gấp và quan trọng.",
      "Nhìn lại cuối ngày để chỉnh kế hoạch.",
    ],
  },
};

function sentences(story) {
  return story
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 5);
}

function takeCards(cards, n) {
  return cards.slice(0, n).map((c, i) => ({
    id: `c${i + 1}`,
    front: c.front,
    back: c.back,
    ...(c.hint ? { hint: c.hint } : {}),
  }));
}

function withKinds(checks, max) {
  const kinds = ["recognize", "understand", "apply", "scenario", "understand"];
  return checks.slice(0, max).map((q, i) => ({
    id: `q${i + 1}`,
    prompt: q.prompt,
    choices: q.choices,
    answer: q.answer,
    feedbackCorrect: q.feedbackCorrect,
    feedbackWrong: q.feedbackWrong,
    kind: kinds[i] || "understand",
  }));
}

function simplifyPrompt(p) {
  return p
    .replace(/một cách (rõ ràng|chắc chắn)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function practiceFor(unit, level) {
  const id = `p-${level}`;
  if (level === "1") {
    return [
      {
        type: "truefalse",
        id: `${id}-tf`,
        prompt: `Ý chính bài “${unit.title}” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.`,
        answer: false,
        feedbackCorrect: "Ổn — cần thử nhỏ trong đời thật.",
        feedbackWrong: "Bài này muốn em áp dụng, không chỉ nhớ chữ.",
      },
      {
        type: "scenario",
        id: `${id}-sc`,
        prompt: `Sau khi đọc chuyện, em nên làm gì trước?`,
        choices: [
          "Bỏ qua và xem clip khác",
          "Nhắc lại ý mang đi và thử một việc nhỏ",
          "Chỉ khoe điểm",
          "Xóa bài",
        ],
        answer: 1,
        feedbackCorrect: "Nhớ ý rồi thử một bước nhỏ.",
        feedbackWrong: "Hãy giữ ý mang đi và thử hôm nay.",
      },
    ];
  }
  if (level === "2") {
    const items = (unit.explain || []).slice(0, 4);
    if (items.length >= 3) {
      return [
        {
          type: "ordering",
          id: `${id}-or`,
          prompt: "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
          items,
          correctOrder: items.map((_, i) => i),
          feedbackCorrect: "Thứ tự giúp nối ý.",
          feedbackWrong: "Thử đặt ý nền trước, áp dụng sau.",
        },
        {
          type: "scenario",
          id: `${id}-sc`,
          prompt: unit.tryToday
            ? `Bạn muốn làm ngay: “${unit.tryToday.slice(0, 80)}”. Bước hợp lý?`
            : "Khi áp dụng bài, bước hợp lý?",
          choices: [
            "Làm ồn cả nhà",
            "Chọn một việc nhỏ và kiểm sau",
            "Làm mười việc cùng lúc",
            "Chỉ nghĩ không làm",
          ],
          answer: 1,
          feedbackCorrect: "Một việc nhỏ + kiểm.",
          feedbackWrong: "Thu hẹp phạm vi rồi làm.",
        },
      ];
    }
  }
  // level 3 — matching concept cards
  const cards = unit.cards || [];
  const n = Math.min(4, cards.length);
  if (n >= 3) {
    const left = cards.slice(0, n).map((c) => c.front);
    const right = cards.slice(0, n).map((c) => c.back);
    // shuffle right visually but pairs point to original indices — UI maps left i → right index
    const order = right.map((_, i) => i);
    // rotate for challenge
    const rotated = order.map((_, i) => (i + 1) % n);
    const rightShuffled = rotated.map((i) => right[i]);
    // pairs: left i should match original right i, which is now at index where rotated[j]===i
    const pairs = left.map((_, i) => rotated.indexOf(i));
    return [
      {
        type: "matching",
        id: `${id}-match`,
        prompt: "Nối thuật ngữ với nghĩa đúng trong bài:",
        left,
        right: rightShuffled,
        pairs,
        feedbackCorrect: "Các cặp khớp kiến thức bài.",
        feedbackWrong: "Đọc lại thẻ ghi nhớ rồi nối lại.",
      },
      {
        type: "scenario",
        id: `${id}-sc`,
        prompt: "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
        choices: [
          "Đồng ý vì nghe chắc",
          "Nhắc giảm mức chắc cho khớp bằng chứng",
          "Cãi to",
          "Xóa chứng",
        ],
        answer: 1,
        feedbackCorrect: "Khớp độ mạnh kết luận với chứng.",
        feedbackWrong: "Đừng phóng đại.",
      },
    ];
  }
  return [
    {
      type: "truefalse",
      id: `${id}-tf`,
      prompt: "Có thể đổi ý khi có bằng chứng mới.",
      answer: true,
      feedbackCorrect: "Đúng — đổi ý là học.",
      feedbackWrong: "Đổi ý khi có chứng mới là tốt.",
    },
  ];
}

function softL1Story(story) {
  const s = sentences(story);
  const keep = s.slice(0, Math.min(7, Math.max(6, s.length)));
  return keep
    .map((line) =>
      line
        .replace(/một cách phức tạp/gi, "")
        .replace(/tuyệt đối/gi, "rất")
        .trim(),
    )
    .join(" ");
}

function deepenL3Story(story, idea) {
  const extra = [
    `Sau đó cả nhóm ghi lại giới hạn của kết luận: “${(idea || "ý bài").slice(0, 60)}”.`,
    "Họ so hai cách giải thích khác nhau trước khi chốt.",
    "Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
  ];
  return `${story} ${extra.join(" ")}`;
}

function levelBlock(unit, key) {
  const baseExplain = (unit.explain || []).slice();
  const baseExamples = (unit.examples || []).slice(0, 3);
  const baseWatch = (unit.watchOut || []).slice(0, 2);
  if (key === "1") {
    return {
      hook: simplifyPrompt(unit.hook || unit.title),
      story: softL1Story(unit.story),
      explain: baseExplain.slice(0, 4).map((e) =>
        e.length > 90 ? `${e.slice(0, 86)}…` : e,
      ),
      examples: baseExamples.slice(0, 2),
      watchOut: baseWatch,
      practice: practiceFor(unit, "1"),
      idea: unit.idea,
      tryToday: unit.tryToday,
      cards: takeCards(unit.cards, 4),
      checks: withKinds(unit.checks, 4).map((q) => ({
        ...q,
        prompt: simplifyPrompt(q.prompt),
      })),
    };
  }
  if (key === "2") {
    return {
      hook: unit.hook,
      story: unit.story,
      explain: baseExplain.slice(0, 6),
      examples: baseExamples,
      watchOut: baseWatch,
      practice: practiceFor(unit, "2"),
      idea: unit.idea,
      tryToday: unit.tryToday,
      cards: takeCards(unit.cards, 5),
      checks: withKinds(unit.checks, 4),
    };
  }
  return {
    hook: `${unit.hook} — còn góc nhìn nào khác?`,
    story: deepenL3Story(unit.story, unit.idea),
    explain: [
      ...baseExplain.slice(0, 5),
      "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
      "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp.",
    ].slice(0, 7),
    examples: [
      ...baseExamples,
      "So sánh hai tình huống gần giống nhưng kết luận khác vì bằng chứng khác.",
    ].slice(0, 3),
    watchOut: [
      ...baseWatch,
      "Hay phóng đại từ một ví dụ thành quy luật cho mọi người.",
    ].slice(0, 2),
    practice: practiceFor(unit, "3"),
    idea: unit.idea,
    tryToday: unit.tryToday,
    cards: takeCards(unit.cards, 5),
    checks: withKinds(
      [
        ...unit.checks,
        {
          id: "q5",
          prompt: `Trong bài “${unit.title}”, khi bằng chứng mới trái ý cũ, nên?`,
          choices: [
            "Giữ ý cũ bằng mọi giá",
            "Xem lại và có thể đổi ý",
            "Xóa bằng chứng",
            "Không đọc nữa",
          ],
          answer: 1,
          feedbackCorrect: "Đổi ý theo chứng là tư duy vững.",
          feedbackWrong: "Bám ý cũ bất chấp chứng là cứng nhắc.",
        },
      ],
      5,
    ),
  };
}

function migrateUnit(unit, index) {
  const difficulty = index < 3 ? 1 : index < 6 ? 2 : 3;
  return {
    id: unit.id,
    title: unit.title,
    goal: unit.idea || unit.hook || unit.title,
    difficulty,
    durationMin: 8 + Math.min(4, index),
    byLevel: {
      "1": levelBlock(unit, "1"),
      "2": levelBlock(unit, "2"),
      "3": levelBlock(unit, "3"),
    },
  };
}

function validate(p) {
  const lv = ["1", "2", "3"];
  let ok = p.units.length === 8;
  for (const u of p.units) {
    for (const k of lv) {
      const c = u.byLevel[k];
      if (
        !c ||
        c.cards.length < 3 ||
        c.cards.length > 5 ||
        c.checks.length < 4 ||
        c.checks.length > 5 ||
        !c.story ||
        !c.practice?.length
      ) {
        ok = false;
        console.error("bad", p.id, u.id, k);
      }
    }
  }
  return ok;
}

const targets = [
  "econ-basics",
  "critical",
  "ai-intro",
  "time-basics",
  "plan-basics",
];

for (const id of targets) {
  const srcPath = path.join(dataDir, `${id}.json`);
  const raw = JSON.parse(fs.readFileSync(srcPath, "utf8"));
  if (raw.units.every((u) => u.byLevel)) {
    console.log(id, "already byLevel — skip");
    continue;
  }
  const meta = PACK_META[id] || {};
  const pack = {
    id: raw.id,
    title: raw.title,
    blurb: meta.blurb || raw.blurb,
    goals: meta.goals,
    readingAge: "7–16",
    attribution: "Nội dung gốc Study Desk · local-only",
    units: raw.units.map((u, i) => migrateUnit(u, i)),
  };
  const ok = validate(pack);
  const out = path.join(__dirname, `pack-${id}.mjs`);
  fs.writeFileSync(
    out,
    `/** Migrated byLevel pack — ${id} */\nexport default ${JSON.stringify(pack, null, 2)};\n`,
    "utf8",
  );
  console.log(id, pack.units.length, ok);
  if (!ok) process.exitCode = 1;
}
