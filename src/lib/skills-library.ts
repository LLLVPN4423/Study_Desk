import type {
  SkillsCatalogEntry,
  SkillsLibrary,
  SkillsUnit,
} from "./skills-types";
import catalog from "@/data/skills/catalog.json";
import econBasics from "@/data/skills/econ-basics.json";
import logic from "@/data/skills/logic.json";
import critical from "@/data/skills/critical.json";
import aiIntro from "@/data/skills/ai-intro.json";
import timeBasics from "@/data/skills/time-basics.json";
import planBasics from "@/data/skills/plan-basics.json";

const PACKS: Record<string, SkillsLibrary> = {
  "econ-basics": econBasics as SkillsLibrary,
  logic: logic as SkillsLibrary,
  critical: critical as SkillsLibrary,
  "ai-intro": aiIntro as SkillsLibrary,
  "time-basics": timeBasics as SkillsLibrary,
  "plan-basics": planBasics as SkillsLibrary,
};

export function listSkillsLibraries(): SkillsCatalogEntry[] {
  return (catalog as SkillsCatalogEntry[]).slice();
}

export function getSkillsLibrary(id: string): SkillsLibrary | undefined {
  return PACKS[id];
}

export function getSkillsUnit(
  libraryId: string,
  unitId: string,
): { library: SkillsLibrary; unit: SkillsUnit } | undefined {
  const library = getSkillsLibrary(libraryId);
  if (!library) return undefined;
  const unit = library.units.find((u) => u.id === unitId);
  if (!unit) return undefined;
  return { library, unit };
}

export function libraryCardItemId(unitId: string, cardId: string): string {
  return `${unitId}:${cardId}`;
}
