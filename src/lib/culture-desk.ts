import heritage from "@/data/japan-heritage-seed.json";
import deskLayer from "@/data/culture-desk-layer.json";
import { REGIONS, type RegionId } from "@/data/japan-regions";

export type CultureSeedItem = {
  id: number;
  name: string;
  subname: string;
  areas: string;
  url: string;
  titleVi?: string;
  descVi?: string;
};

export type CultureDeskNote = {
  themes: string[];
  tipVi: string;
  angleVi: string;
};

export type CultureStory = CultureSeedItem & {
  themes: string[];
  tipVi: string;
  angleVi: string;
  deskLabel: string;
};

const layerById = (deskLayer as { byId: Record<string, CultureDeskNote> }).byId;

/** External seed + Study Desk editorial voice (local, offline). */
export function listCultureStories(): CultureStory[] {
  return (heritage as CultureSeedItem[]).map((item) => {
    const note = layerById[String(item.id)];
    return {
      ...item,
      themes: note?.themes?.length ? note.themes : ["Di sản"],
      tipVi:
        note?.tipVi ||
        "Học JP trên Study Desk: đọc tên JP → thêm thẻ → ôn trong Review.",
      angleVi:
        note?.angleVi ||
        "Góc Study Desk: biến câu chuyện di sản thành thẻ học của bạn.",
      deskLabel: item.id >= 9000 ? "Câu chuyện" : "Di sản",
    };
  });
}

export function regionDeskHook(regionId: RegionId): string {
  const hooks: Record<RegionId, string> = {
    hokkaido:
      "Góc Desk: Hokkaido hợp luyện địa danh + từ biển/tuyết — thêm 1–2 thẻ rồi ôn cùng JP.",
    tohoku:
      "Góc Desk: Tohoku nhiều hành hương và nông thôn — luyện kanji địa danh chậm, rõ.",
    kanto:
      "Góc Desk: Kanto gần “đời sống Edo–Tokyo” — nối từ phố/nghề với bài N5–N4.",
    chubu:
      "Góc Desk: Chubu giàu thủ công & đường núi — thẻ nghề + vật liệu rất dễ nhớ.",
    kinki:
      "Góc Desk: Kansai là trà, kinh đô, hồ — đọc tên JP to rồi gắn vào Review.",
    chugoku:
      "Góc Desk: Chugoku có cảng và nghề xưa — luyện từ giao thương/công nghiệp nhẹ.",
    shikoku:
      "Góc Desk: Shikoku gắn hành hương — cụm từ lễ/đường đi rất hợp flashcard.",
    kyushu:
      "Góc Desk: Kyushu–Okinawa mở cửa biển & sứ — thêm thẻ địa danh đảo/cảng.",
  };
  return hooks[regionId] || REGIONS.find((r) => r.id === regionId)?.blurbVi || "";
}
