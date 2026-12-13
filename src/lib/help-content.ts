import type { Lang } from "./i18n";
import { STORAGE_KEYS } from "./storage-keys";

export type HelpSection = {
  id: string;
  title: string;
  href?: string;
  paragraphs: string[];
  bullets: string[];
};

export function helpSections(lang: Lang): HelpSection[] {
  if (lang === "en") {
    return [
      {
        id: "overview",
        title: "What is Study Desk?",
        paragraphs: [
          "A calm space for files, focus, and language paths (Japanese, English, and Mandarin HSK). Progress stays in your browser (localStorage / IndexedDB) — export a backup from Settings if you change devices.",
        ],
        bullets: [
          "Sidebar: Desk · Learn · Culture · Rooms · Settings · Guide",
          "Switch VI/EN with the language button at the bottom of the sidebar",
        ],
      },
      {
        id: "desk",
        title: "Desk (study table)",
        href: "/desk",
        paragraphs: [
          "Your working surface: folders, files, tasks, focus timer, schedule, and desk look (color / wallpaper).",
          "Study Companion sits on the Desk overview and above Studio tabs (Out / Focus / Learn) — same drawer everywhere, not a separate app per file type.",
        ],
        bullets: [
          "Open from disk (recommended): keeps a write handle so Ctrl+S can overwrite the real file",
          "Studio: edit notes/DOC, annotate PDF, listen to audio in the background",
          "One Studio for notes, PDF, Word (.docx), Excel (.xlsx/CSV), PowerPoint (.pptx) — Office engines on by default (Settings can turn off on weak PCs)",
          "Create Word / Excel / PPT from the Desk toolbar, or open OOXML from disk",
          "Select text in a note / Office / PDF → Companion Chat → explain / split cards",
          "Leave with unsaved edits → save prompt for text/PDF/Office",
          "Tasks: add on the overview or inside Studio → Focus tab",
          "Sources panel: search by name + type filter dropdown",
          "Theme: background color picker (solid/gradient) + wallpaper presets / your image",
        ],
      },
      {
        id: "learn",
        title: "Learn (language path)",
        href: "/learn",
        paragraphs: [
          "Placement → personalized roadmap → weekly actions. Progress rises only when you really study (rate cards, successful dictionary hits, kanji marked known, grammar correct answers, mock ≥40%). Just opening a page does not count.",
          "Pick track JP / EN / ZH first — Companion coaches that track (e.g. “học tiếng Nhật” plans Japanese, not Vietnamese fluff).",
        ],
        bullets: [
          "JP N5–N1 · EN A1–C2 · ZH HSK1–6 — placement includes listening TTS where available",
          "Creating a path loads primary vocab (slim cards). Cover ≠ learned — track Mastery / Stable",
          "Level data → sequential lessons; finish one, start the next anytime",
          "Path shows lessons — not a vocab/grammar catalog",
          "Promote when mastery ≥85%, stable ≥50%, and mock ≥60%",
          "Free/Pro gates paused — daily caps unlocked (will return later)",
          "Mocks by band (vocab + listening) — unofficial practice",
        ],
      },
      {
        id: "companion",
        title: "Study Companion (how to use)",
        href: "/settings",
        paragraphs: [
          "One study partner on Desk, Learn, and Culture — not a per-format tool. Open the invite card or the floating “C” button → drawer with two tabs: Suggestions (coach) and Chat.",
          "Chat modes: Offline (always works, FSRS + Desk keywords, track-aware JP/ZH/EN) · Auto (site free server AI → your BYOK keys → Offline) · Cloud (server/BYOK only). On-device WebLLM/WebGPU was removed — it gave poor answers.",
        ],
        bullets: [
          "Coach tab: greeting + “do this now” + short session plan from due/weak cards and selection",
          "Chat examples: “Ôn gì hôm nay?”, “Học tiếng Nhật”, “Giải thích đoạn chọn” (select text in Studio first)",
          "Follow buttons under a reply: open Review / Error notebook / add flashcard or cloze",
          "No API key required for Offline. Settings → see if “Site free AI” is on; paste Gemini/Groq/OpenRouter keys for BYOK (browser only)",
          "Lite density in Settings reduces UI load on weak PCs",
          "Ask concrete study questions — Companion is a coach, not a generic chatbot essay writer",
        ],
      },
      {
        id: "skills",
        title: "Skills libraries (elementary-friendly)",
        href: "/learn/library",
        paragraphs: [
          "Vietnamese discovery lessons written so elementary students can understand and apply: time, planning, money sense, logic, critical reading, and a calm AI intro. Start at Explore (ages 7–9) if you want the simplest voice.",
        ],
        bullets: [
          "Suggested start: Time → then Plan / Logic / whatever you need",
          "Each unit: hook → story → explain (tied to the story) → try-today action → practice → cards → check",
          "“What you can do today” is a concrete ≤15-minute task at home or class",
          "Cards can go into your review deck (same FSRS as language study)",
          "Everything stays on this device — no account cloud required",
        ],
      },
      {
        id: "culture",
        title: "Culture",
        href: "/culture",
        paragraphs: [
          "Offline atlas for Japan and China — heritage stories plus Study Desk learning angles. Enrichment beside your path, not an official exam or tourism cert.",
          "Toggle Nhật / Trung at the top. On a wide screen, selecting a region keeps the map on the left and stories on the right; on a narrow screen they stack.",
        ],
        bullets: [
          "Japan: ~115 stories (Japan Heritage + Study Desk culture notes) on an 8-region map",
          "China: ~116 stories (full UNESCO Atlas list + Study Desk notes) on a 7-region map",
          "Compact search + Filter button (themes live in a menu — no tag flood)",
          "Open “Góc học & gợi ý” on a card for tips; Add study card → Review (JP or ZH track)",
          "← Toàn quốc / national view returns to the full map",
        ],
      },
      {
        id: "rooms",
        title: "Rooms",
        href: "/rooms",
        paragraphs: [
          "Optional study-room link (e.g. a shared call/space URL) stored with your desk.",
        ],
        bullets: ["Paste a room URL on Desk or Rooms and open it when you study together"],
      },
      {
        id: "settings",
        title: "Settings",
        href: "/settings",
        paragraphs: [
          "Account/session, Companion chat mode & keys, display density, backup & restore of local data.",
        ],
        bullets: [
          "Companion: Auto / Offline / Cloud · check Site free AI status · BYOK keys optional",
          "Office engines: BetterOffice for DOCX/XLSX/PPTX (on by default; optional off)",
          "No WebLLM/WebGPU — removed for quality",
          "Export backup JSON regularly (v2 includes IndexedDB blobs)",
          "Import only from files you trust",
          "Sign out clears the local session (desk data may remain until you clear site data)",
        ],
      },
    ];
  }

  return [
    {
      id: "overview",
      title: "Study Desk là gì?",
      paragraphs: [
        "Không gian học bình tĩnh: file, focus và lộ trình tiếng Nhật, Anh & Trung (HSK). Dữ liệu nằm trên máy bạn (localStorage / IndexedDB) — hãy xuất backup ở Cài đặt nếu đổi thiết bị.",
      ],
      bullets: [
        "Thanh bên: Bàn học · Học · Văn hóa · Phòng học · Cài đặt · Hướng dẫn",
        "Đổi VI/EN bằng nút ngôn ngữ dưới sidebar",
      ],
    },
    {
      id: "desk",
      title: "Bàn học",
      href: "/desk",
      paragraphs: [
        "Mặt bàn làm việc: thư mục, file, việc cần làm, đồng hồ focus, lịch, và giao diện (màu / hình nền).",
        "Study Companion có trên tổng quan Desk và phía trên các tab Studio (Out / Focus / Học) — cùng một cửa sổ, không phải tool riêng theo từng định dạng file.",
      ],
      bullets: [
        "Mở từ máy (nên dùng): giữ quyền ghi để Ctrl+S ghi đè file gốc",
        "Studio: sửa ghi chú/DOC, annotate PDF, nghe audio nền",
        "Một Studio cho ghi chú, PDF, Word (.docx), Excel (.xlsx/CSV), PowerPoint (.pptx) — Office engines mặc định bật (Cài đặt có thể tắt trên máy yếu)",
        "Tạo Word / Excel / PPT từ thanh Desk, hoặc mở OOXML từ máy",
        "Bôi đen trong ghi chú / Office / PDF → Companion · Chat → giải thích / tách thẻ",
        "Rời trang khi chưa lưu → hộp thoại lưu (text/PDF/Office)",
        "Tasks: thêm ở tổng quan hoặc trong Studio → tab Focus",
        "Nguồn: tìm theo tên + lọc loại file",
        "Theme: chọn màu nền (đồng nhất/gradient) + hình nền / ảnh của bạn",
      ],
    },
    {
      id: "learn",
      title: "Học (lộ trình ngôn ngữ)",
      href: "/learn",
      paragraphs: [
        "Placement → lộ trình cá nhân → việc từng tuần. % chỉ tăng khi học thật (chấm thẻ SRS, tra dictionary có kết quả, đánh dấu kanji biết, trả lời đúng grammar, mock ≥40%). Chỉ mở trang không tính.",
        "Chọn track JP / EN / ZH trước — Companion coach đúng track đó (vd. «học tiếng Nhật» = kế hoạch tiếng Nhật, không viết văn mẫu lệch ngôn ngữ).",
      ],
      bullets: [
        "JP N5–N1 · EN A1–C2 · ZH HSK1–6 — placement có nghe TTS (khi có)",
        "Tạo path = cover primary (thẻ slim). Cover ≠ đã học — xem Mastery / Stable",
        "Dữ liệu cấp → bài học nối tiếp; xong bài này học bài tiếp ngay",
        "Lộ trình hiện bài học — không phải danh mục từ/ngữ pháp",
        "Nâng band khi mastery ≥85%, stable ≥50%, mock ≥60%",
        "Free/Pro tạm tắt — hạn mức ngày đã mở (sẽ bật lại sau)",
        "Mock theo cấp (vocab + nghe) — không phải đề thi chính thức",
      ],
    },
    {
      id: "companion",
      title: "Study Companion (cách dùng)",
      href: "/settings",
      paragraphs: [
        "Một bạn học xuyên Desk, Learn và Culture — không phải tool riêng theo từng loại file. Mở thẻ mời hoặc nút nổi “C” → cửa sổ với hai tab: Gợi ý (coach) và Chat.",
        "Chế độ chat: Offline (luôn chạy, FSRS + từ khóa Desk, đúng track JP/ZH/EN) · Auto (AI free server của site → key BYOK của bạn → Offline) · Cloud (chỉ server/BYOK). Đã bỏ WebLLM/WebGPU trên máy vì trả lời kém.",
      ],
      bullets: [
        "Tab Gợi ý: lời chào + việc nên làm ngay + kế hoạch ngắn từ thẻ đến hạn/yếu và đoạn chọn",
        "Chat gợi ý: «Ôn gì hôm nay?», «Học tiếng Nhật», «Giải thích đoạn chọn» (bôi đen trong Studio trước)",
        "Nút dưới câu trả lời: mở Review / Sổ lỗi / thêm thẻ hoặc cloze",
        "Offline không cần API key. Cài đặt → xem «AI free của site»; dán key Gemini/Groq/OpenRouter (BYOK, chỉ trình duyệt) nếu muốn Cloud",
        "Lite ở Cài đặt giúp máy yếu nhẹ hơn",
        "Hỏi cụ thể về học tập — Companion là coach, không phải chatbot viết văn dài",
      ],
    },
    {
      id: "skills",
      title: "Thư viện kỹ năng (dễ với học sinh tiểu học)",
      href: "/learn/library",
      paragraphs: [
        "Bài tiếng Việt viết để tiểu học vừa hiểu vừa làm được: thời gian, kế hoạch, tiền, logic, đọc tin khôn, và AI an toàn. Nên chọn mức Khám phá (7–9) nếu muốn giọng đơn giản nhất.",
      ],
      bullets: [
        "Gợi ý bắt đầu: Thời gian → rồi Kế hoạch / Logic / chủ đề cần",
        "Mỗi bài: mở → chuyện → giảng gắn chuyện → việc làm hôm nay → thực hành → thẻ → kiểm tra",
        "“Việc em làm được hôm nay” là việc cụ thể ≤15 phút ở nhà hoặc lớp",
        "Thẻ có thể vào bộ ôn FSRS (cùng hệ với lộ trình ngôn ngữ)",
        "Dữ liệu chỉ trên máy — không cần cloud",
      ],
    },
    {
      id: "culture",
      title: "Văn hóa",
      href: "/culture",
      paragraphs: [
        "Atlas offline Nhật & Trung — câu chuyện di sản kèm góc học Study Desk. Bổ trợ lộ trình, không phải chứng chỉ thi hay cẩm nang du lịch.",
        "Chuyển Nhật / Trung ở đầu trang. Màn rộng: chọn vùng → bản đồ bên trái, thẻ bên phải; màn hẹp: xếp chồng.",
      ],
      bullets: [
        "Nhật: ~115 câu chuyện (Japan Heritage + ghi chú Study Desk) · bản đồ 8 miền",
        "Trung: ~116 câu chuyện (UNESCO Atlas đủ list + ghi chú Study Desk) · bản đồ 7 vùng",
        "Ô tìm gọn + nút Lọc (chủ đề trong menu — không tràn tag)",
        "Mở “Góc học & gợi ý” trên thẻ; Thêm thẻ học → Ôn (track JP hoặc ZH)",
        "← Toàn quốc để trở lại bản đồ đầy đủ",
      ],
    },
    {
      id: "rooms",
      title: "Phòng học",
      href: "/rooms",
      paragraphs: ["Link phòng học chung (call/space) lưu cùng bàn học."],
      bullets: ["Dán URL phòng trên Desk hoặc Rooms rồi mở khi học nhóm"],
    },
    {
      id: "settings",
      title: "Cài đặt",
      href: "/settings",
      paragraphs: [
        "Phiên đăng nhập, chế độ chat Companion & key, mật độ hiển thị, sao lưu & khôi phục dữ liệu local.",
      ],
      bullets: [
        "Companion: Auto / Offline / Cloud · xem trạng thái AI free site · BYOK tùy chọn",
        "Office engines: BetterOffice cho DOCX/XLSX/PPTX (mặc định bật; tắt tùy chọn)",
        "Không còn WebLLM/WebGPU",
        "Xuất backup JSON thường xuyên (v2 gồm blob IndexedDB)",
        "Chỉ import file bạn tin cậy",
        "Đăng xuất xóa phiên (dữ liệu desk có thể còn đến khi xóa dữ liệu site)",
      ],
    },
  ];
}

export type TourStep = {
  id: string;
  title: string;
  body: string;
  /** Sidebar data-tour target */
  target?: string;
  href?: string;
};

export function tourSteps(lang: Lang): TourStep[] {
  if (lang === "en") {
    return [
      {
        id: "welcome",
        title: "Welcome to Study Desk",
        body: "A short tour of the main areas. You can reopen it anytime from Guide.",
      },
      {
        id: "desk",
        title: "Desk",
        body: "Files, tasks, focus timer, and studio editing. Companion is on the overview and above Studio tabs.",
        target: "desk",
        href: "/desk",
      },
      {
        id: "learn",
        title: "Learn",
        body: "Placement, roadmap, SRS reviews, grammar, kanji/hanzi, and mocks — JP, EN, or ZH.",
        target: "learn",
        href: "/learn",
      },
      {
        id: "companion",
        title: "Companion",
        body: "Floating “C” or invite card → Suggestions + Chat. Prefer Offline or Auto; WebGPU models are gone.",
        href: "/settings",
      },
      {
        id: "culture",
        title: "Culture",
        body: "Japan & China atlas: pick a region (map left, stories right), search + Filter, add study cards.",
        target: "culture",
        href: "/culture",
      },
      {
        id: "rooms",
        title: "Rooms",
        body: "Keep a shared study-room link handy.",
        target: "rooms",
        href: "/rooms",
      },
      {
        id: "help",
        title: "Guide",
        body: "Full written help is on this page. Finish the tour when you’re ready.",
        target: "help",
        href: "/help",
      },
    ];
  }
  return [
    {
      id: "welcome",
      title: "Chào mừng đến Study Desk",
      body: "Tour ngắn các khu vực chính. Bạn có thể mở lại bất cứ lúc nào trong Hướng dẫn.",
    },
    {
      id: "desk",
      title: "Bàn học",
      body: "File, việc cần làm, đồng hồ focus và studio. Companion nằm trên tổng quan và phía trên tab Studio.",
      target: "desk",
      href: "/desk",
    },
    {
      id: "learn",
      title: "Học",
      body: "Placement, lộ trình, ôn SRS, ngữ pháp, kanji/chữ Hán và mock — JP, EN hoặc ZH.",
      target: "learn",
      href: "/learn",
    },
    {
      id: "companion",
      title: "Companion",
      body: "Nút nổi “C” hoặc thẻ mời → Gợi ý + Chat. Nên dùng Offline hoặc Auto; đã bỏ model WebGPU.",
      href: "/settings",
    },
    {
      id: "culture",
      title: "Văn hóa",
      body: "Atlas Nhật & Trung: chọn vùng (map trái, thẻ phải), tìm + Lọc, thêm thẻ học.",
      target: "culture",
      href: "/culture",
    },
    {
      id: "rooms",
      title: "Phòng học",
      body: "Giữ link phòng học chung để mở nhanh.",
      target: "rooms",
      href: "/rooms",
    },
    {
      id: "help",
      title: "Hướng dẫn",
      body: "Hướng dẫn viết đầy đủ nằm ở trang này. Kết thúc tour khi bạn sẵn sàng.",
      target: "help",
      href: "/help",
    },
  ];
}

export const TOUR_EVENT = "studydesk:start-tour";

export function requestStartTour() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOUR_EVENT));
}

export function isTourDone() {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(STORAGE_KEYS.tourDone) === "1";
  } catch {
    return true;
  }
}

export function setTourDone(done: boolean) {
  try {
    if (done) localStorage.setItem(STORAGE_KEYS.tourDone, "1");
    else localStorage.removeItem(STORAGE_KEYS.tourDone);
  } catch {
    /* ignore */
  }
}
