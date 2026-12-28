import { CONTENT } from "@/lib/content";

/** Two crossing tilted ribbons that scroll in opposite directions. */
export default function SkillsStrip() {
  const items = [...CONTENT.skills, ...CONTENT.strengths];
  const row = (key: string) => (
    <div className="ribbon-row" key={key} aria-hidden={key !== "a"}>
      {items.map((s) => (
        <span key={s} className="ribbon-item">
          {s}
          <i aria-hidden="true">✦</i>
        </span>
      ))}
    </div>
  );

  return (
    <section className="ribbons" aria-label="Skills">
      <div className="ribbon ribbon-lime">
        <div className="ribbon-track">
          {row("a")}
          {row("b")}
        </div>
      </div>
      <div className="ribbon ribbon-ink" aria-hidden="true">
        <div className="ribbon-track reverse">
          {row("c")}
          {row("d")}
        </div>
      </div>
    </section>
  );
}
