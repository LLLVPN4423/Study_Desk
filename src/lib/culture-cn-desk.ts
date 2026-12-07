import heritage from "@/data/china-heritage-seed.json";
import deskLayer from "@/data/culture-cn-desk-layer.json";

export type CultureCnSeedItem = {
  id: number;
  name: string;
  subname: string;
  areas: string;
  url: string;
  titleVi?: string;
  descVi?: string;
};

export type CultureCnDeskNote = {
  themes: string[];
  tipVi: string;
  angleVi: string;
};

export type CultureCnStory = CultureCnSeedItem & {
  themes: string[];
  tipVi: string;
  angleVi: string;
  deskLabel: string;
};

const layerById = (deskLayer as { byId: Record<string, CultureCnDeskNote> }).byId;

/** UNESCO/Atlas China seed + Study Desk editorial (local, offline). */
export function listCultureCnStories(): CultureCnStory[] {
  return (heritage as CultureCnSeedItem[]).map((item) => {
    const note = layerById[String(item.id)];
    return {
      ...item,
      themes: note?.themes?.length ? note.themes : ["Di sản"],
      tipVi:
        note?.tipVi ||
        "Học ZH trên Study Desk: đọc tên Hán → thêm thẻ → ôn Review track ZH.",
      angleVi:
        note?.angleVi ||
        "Góc Study Desk: biến câu chuyện di sản Trung thành thẻ học của bạn.",
      deskLabel: item.id >= 9000 ? "Câu chuyện" : "UNESCO",
    };
  });
}
