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
        ],
        bullets: [
          "Open from disk (recommended): keeps a write handle so Ctrl+S can overwrite the real file",
          "Studio: edit notes/DOC, annotate PDF, listen to audio in the background",
          "Learn tab Companion: offline next-steps from due/weak cards + selection → flashcard/cloze",
          "Leave with unsaved edits → save prompt for text/PDF/DOC",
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
          "Study Companion on the Learn hub reads your track, due queue, and weak cards — free offline suggestions, not a cloud chatbot.",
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
        title: "Study Companion (AI layer)",
        href: "/settings",
        paragraphs: [
          "A real study companion across Desk, Learn, and Culture — coach suggestions plus optional chat. Offline core always works; Auto can use site free AI (server Gemini/Groq/OpenRouter env), your BYOK keys, or Private WebLLM.",
        ],
        bullets: [
          "Coach: greeting + “do this now” + session plan from FSRS / path / selection",
          "Open Companion from the invite card or floating button — separate drawer with tabs Gợi ý / Chat (Auto · Private · Cloud)",
          "No key required — deterministic + Desk keyword retrieve always answer",
          "Settings: see if site free AI is on, chat mode, paste BYOK keys (local only), Lite density for weak PCs",
          "Vercel demo stays usable without GPU or cloud keys",
        ],
      },
      {
        id: "skills",
        title: "Skills libraries (beginner-friendly)",
        href: "/learn/library",
        paragraphs: [
          "Extra Vietnamese lessons for age 10+: time, planning, logic, money sense, critical thinking, and a gentle AI intro. Designed so newcomers can start without an exam path.",
        ],
        bullets: [
          "Suggested start: Time management → then pick what you need",
          "Each unit: story first → optional explain → cards → 4 quick checks",
          "Cards go into your review deck (same FSRS as language study)",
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
          "Account/session, plan hint, Companion preference, backup & restore of local data.",
        ],
        bullets: [
          "Study Companion: choose Auto / Offline only (WebLLM & Ollama prefs are reserved)",
          "Export backup JSON regularly",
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
      ],
      bullets: [
        "Mở từ máy (nên dùng): giữ quyền ghi để Ctrl+S ghi đè file gốc",
        "Studio: sửa ghi chú/DOC, annotate PDF, nghe audio nền",
        "Tab Learn · Companion: gợi ý offline từ thẻ đến hạn/yếu + đoạn chọn → thẻ/cloze",
        "Rời trang khi chưa lưu → hộp thoại lưu (text/PDF/DOC)",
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
        "Study Companion trên hub Learn đọc track, hàng ôn và thẻ yếu — gợi ý offline miễn phí, không phải chatbot cloud.",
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
      title: "Study Companion (lớp AI)",
      href: "/settings",
      paragraphs: [
        "Companion thật xuyên Desk, Learn và Culture — coach gợi ý kèm chat tùy chọn. Phần lõi offline luôn chạy; Auto có thể dùng AI free của site (env Gemini/Groq/OpenRouter), key BYOK của bạn, hoặc Private WebLLM.",
      ],
      bullets: [
        "Coach: lời chào + việc nên làm ngay + kế hoạch từ FSRS / lộ trình / đoạn chọn",
        "Mở Companion từ thẻ mời hoặc nút nổi — cửa sổ riêng tab Gợi ý / Chat (Auto · Private · Cloud)",
        "Không cần key — offline + tìm keyword Desk luôn trả lời được",
        "Cài đặt: xem AI free site có bật, chế độ chat, dán key BYOK (chỉ local), Lite cho máy yếu",
        "Demo Vercel dùng được khi không có GPU hay key cloud",
      ],
    },
    {
      id: "skills",
      title: "Thư viện kỹ năng (dễ vào với người mới)",
      href: "/learn/library",
      paragraphs: [
        "Bài tiếng Việt thêm cho khoảng 10 tuổi+: thời gian, kế hoạch, logic, tiền, phản biện, và làm quen AI nhẹ nhàng. Người mới có thể học mà chưa cần lộ trình thi.",
      ],
      bullets: [
        "Gợi ý bắt đầu: Quản lý thời gian → rồi chọn chủ đề cần",
        "Mỗi bài: đọc chuyện trước → mở giải thích nếu cần → thẻ → 4 câu kiểm tra",
        "Thẻ vào bộ ôn FSRS (cùng hệ thống với lộ trình ngôn ngữ)",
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
        "Phiên đăng nhập, gợi ý gói, tùy chọn Companion, sao lưu & khôi phục dữ liệu local.",
      ],
      bullets: [
        "Study Companion: chọn Tự động / Chỉ offline (WebLLM & Ollama dành chỗ sau)",
        "Xuất backup JSON thường xuyên",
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
        body: "Files, tasks, focus timer, and studio editing live here.",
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
      body: "File, việc cần làm, đồng hồ focus và studio chỉnh sửa.",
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
