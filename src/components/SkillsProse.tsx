"use client";

/** Split story/prose into readable paragraphs for elementary readers. */
export function splitSkillsProse(text: string): string[] {
  const raw = (text || "").replace(/\r\n/g, "\n").trim();
  if (!raw) return [];
  const byBlank = raw
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\n+/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (byBlank.length > 1) return byBlank;

  const one = byBlank[0] || raw.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
  const sentences = one.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g);
  if (!sentences || sentences.length <= 2) return [one];

  const paras: string[] = [];
  let buf: string[] = [];
  for (const s of sentences) {
    const t = s.trim();
    if (!t) continue;
    buf.push(t);
    const joined = buf.join(" ");
    if (buf.length >= 2 && joined.length >= 140) {
      paras.push(joined);
      buf = [];
    }
  }
  if (buf.length) paras.push(buf.join(" "));
  return paras.length ? paras : [one];
}

export function SkillsProse({
  text,
  className = "skills-prose-block",
}: {
  text: string;
  className?: string;
}) {
  const paras = splitSkillsProse(text);
  return (
    <div className={className}>
      {paras.map((p, i) => (
        <p key={i} className="skills-prose-para">
          {p}
        </p>
      ))}
    </div>
  );
}
