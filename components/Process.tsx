import { CONTENT } from "@/lib/content";

const COLORS = ["tint-lime", "tint-sky", "tint-pink", "tint-yellow"];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="sec-n">02</span>
          <div>
            <h2 className="h2">
              How we&apos;ll <span className="hl hl-lime">work</span>
            </h2>
            <p className="sec-lead">Four simple steps from idea to a site that is live and looked after.</p>
          </div>
        </header>

        <ol className="steps">
          {CONTENT.process.map((s, i) => (
            <li key={s.title} className={`card step ${COLORS[i % COLORS.length]} reveal`} style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <span className="step-n">Step {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
