/** Vùng địa lý Trung Quốc (macro) + tên tiếng Việt — offline, free. */

export type ChinaRegionId =
  | "north"
  | "northeast"
  | "east"
  | "central"
  | "south"
  | "southwest"
  | "northwest";

export type ChinaRegion = {
  id: ChinaRegionId;
  nameZh: string;
  nameVi: string;
  nameShort: string;
  blurbVi: string;
  terrain: string;
  /** English province/area labels as used in china-heritage-seed `areas` */
  areasEn: string[];
  /** Chinese admin names matching Aliyun Datav GeoJSON `properties.name` */
  provincesZh: string[];
};

export const CHINA_REGIONS: ChinaRegion[] = [
  {
    id: "north",
    nameZh: "华北",
    nameVi: "Hoa Bắc",
    nameShort: "Hoa Bắc",
    blurbVi: "Bắc Kinh, Thiên Tân, Hà Bắc, Sơn Tây, Nội Mông — cố cung, Vạn Lý Trường Thành.",
    terrain: "#6a8a6a",
    areasEn: ["Beijing", "Tianjin", "Hebei", "Shanxi", "Inner Mongolia"],
    provincesZh: ["北京市", "天津市", "河北省", "山西省", "内蒙古自治区"],
  },
  {
    id: "northeast",
    nameZh: "东北",
    nameVi: "Đông Bắc",
    nameShort: "Đông Bắc",
    blurbVi: "Liêu Ninh, Cát Lâm, Hắc Long Giang — di sản Koguryo, công nghiệp cổ.",
    terrain: "#5a8a78",
    areasEn: ["Liaoning", "Jilin", "Heilongjiang"],
    provincesZh: ["辽宁省", "吉林省", "黑龙江省"],
  },
  {
    id: "east",
    nameZh: "华东",
    nameVi: "Hoa Đông",
    nameShort: "Hoa Đông",
    blurbVi: "Thượng Hải, Giang Tô, Chiết Giang, An Huy, Phúc Kiến, Giang Tây, Sơn Đông — Tây Hồ, vườn Tô Châu.",
    terrain: "#73965f",
    areasEn: ["Shanghai", "Jiangsu", "Zhejiang", "Anhui", "Fujian", "Jiangxi", "Shandong"],
    provincesZh: [
      "上海市",
      "江苏省",
      "浙江省",
      "安徽省",
      "福建省",
      "江西省",
      "山东省",
    ],
  },
  {
    id: "central",
    nameZh: "华中",
    nameVi: "Hoa Trung",
    nameShort: "Hoa Trung",
    blurbVi: "Hà Nam, Hồ Bắc, Hồ Nam — Ân Khư, Vũ Lăng Nguyên, Long Môn.",
    terrain: "#7f9456",
    areasEn: ["Henan", "Hubei", "Hunan"],
    provincesZh: ["河南省", "湖北省", "湖南省"],
  },
  {
    id: "south",
    nameZh: "华南",
    nameVi: "Hoa Nam",
    nameShort: "Hoa Nam",
    blurbVi: "Quảng Đông, Quảng Tây, Hải Nam, Ma Cao — Diaolou, karst Nam Trung.",
    terrain: "#62986c",
    areasEn: ["Guangdong", "Guangxi", "Hainan", "Macao", "Hong Kong"],
    provincesZh: ["广东省", "广西壮族自治区", "海南省", "澳门特别行政区", "香港特别行政区"],
  },
  {
    id: "southwest",
    nameZh: "西南",
    nameVi: "Tây Nam",
    nameShort: "Tây Nam",
    blurbVi: "Tứ Xuyên, Trùng Khánh, Quý Châu, Vân Nam, Tây Tạng — Cửu Trại Câu, Potala, Lệ Giang.",
    terrain: "#588a74",
    areasEn: ["Sichuan", "Chongqing", "Guizhou", "Yunnan", "Tibet"],
    provincesZh: ["四川省", "重庆市", "贵州省", "云南省", "西藏自治区"],
  },
  {
    id: "northwest",
    nameZh: "西北",
    nameVi: "Tây Bắc",
    nameShort: "Tây Bắc",
    blurbVi: "Thiểm Tây, Cam Túc, Thanh Hải, Ninh Hạ, Tân Cương — Mạc Cao, Thiên Sơn, Tơ lụa.",
    terrain: "#8a8560",
    areasEn: ["Shaanxi", "Gansu", "Qinghai", "Ningxia", "Xinjiang"],
    provincesZh: ["陕西省", "甘肃省", "青海省", "宁夏回族自治区", "新疆维吾尔自治区"],
  },
];

const areaToRegion = new Map<string, ChinaRegionId>();
for (const r of CHINA_REGIONS) {
  for (const a of r.areasEn) {
    areaToRegion.set(a.toLowerCase(), r.id);
  }
}

/** Match heritage `areas` string (e.g. "Beijing" or "Beijing, Hebei") to a macro region. */
export function chinaItemInRegion(areas: string, regionId: ChinaRegionId): boolean {
  const region = CHINA_REGIONS.find((r) => r.id === regionId);
  if (!region) return false;
  const parts = String(areas || "")
    .split(/[,;/|]+/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (!parts.length) return false;
  return parts.some((p) => {
    if (areaToRegion.get(p) === regionId) return true;
    return region.areasEn.some((a) => a.toLowerCase() === p || p.includes(a.toLowerCase()));
  });
}

export function chinaAreasToVi(areas: string): string {
  const parts = String(areas || "")
    .split(/[,;/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!parts.length) return areas;
  return parts
    .map((p) => {
      const id = areaToRegion.get(p.toLowerCase());
      const reg = id ? CHINA_REGIONS.find((r) => r.id === id) : undefined;
      return reg ? `${p} · ${reg.nameVi}` : p;
    })
    .join(", ");
}

/** Compact place label for culture cards (Vietnamese region / area only). */
export function chinaAreasShort(areas: string): string {
  const parts = String(areas || "")
    .split(/[,;/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!parts.length) return "";
  const labels = parts.map((p) => {
    const id = areaToRegion.get(p.toLowerCase());
    const reg = id ? CHINA_REGIONS.find((r) => r.id === id) : undefined;
    if (reg) return reg.nameVi;
    return REGION_EN_VI[p] || p;
  });
  return [...new Set(labels)].slice(0, 2).join(" · ");
}

const REGION_EN_VI: Record<string, string> = {
  Anhui: "An Huy",
  Beijing: "Bắc Kinh",
  Chongqing: "Trùng Khánh",
  Fujian: "Phúc Kiến",
  Gansu: "Cam Túc",
  Guangdong: "Quảng Đông",
  Guangxi: "Quảng Tây",
  Guizhou: "Quý Châu",
  Hainan: "Hải Nam",
  Hebei: "Hà Bắc",
  Heilongjiang: "Hắc Long Giang",
  Henan: "Hà Nam",
  "Hong Kong": "Hồng Kông",
  Hubei: "Hồ Bắc",
  Hunan: "Hồ Nam",
  "Inner Mongolia": "Nội Mông",
  Jiangsu: "Giang Tô",
  Jiangxi: "Giang Tây",
  Jilin: "Cát Lâm",
  Liaoning: "Liêu Ninh",
  Macao: "Ma Cao",
  Ningxia: "Ninh Hạ",
  Qinghai: "Thanh Hải",
  Shaanxi: "Thiểm Tây",
  Shandong: "Sơn Đông",
  Shanghai: "Thượng Hải",
  Shanxi: "Sơn Tây",
  Sichuan: "Tứ Xuyên",
  Tianjin: "Thiên Tân",
  Tibet: "Tây Tạng",
  Xinjiang: "Tân Cương",
  Yunnan: "Vân Nam",
  Zhejiang: "Chiết Giang",
};
