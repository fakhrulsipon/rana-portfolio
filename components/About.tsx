import Image from "next/image";
import { CONTENT } from "@/lib/content";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="sec-n">03</span>
          <div>
            <h2 className="h2">
              A bit <span className="hl hl-pink">about</span> me
            </h2>
          </div>
        </header>

        <div className="about">
          <figure className="card about-photo">
            <Image src={CONTENT.avatar} alt={`${CONTENT.name} at work`} width={900} height={1100} sizes="(max-width: 960px) 80vw, 340px" />
            <figcaption>{CONTENT.aboutCaption}</figcaption>
          </figure>

          <div className="about-body">
            <div className="card about-text reveal">
              {CONTENT.about.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
              <p className="about-close">{CONTENT.aboutClosing}</p>
              <ul className="tags tags-lg">
                {CONTENT.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="stack reveal">
              {CONTENT.stackGroups.map((g) => (
                <div key={g.label} className="card stack-col">
                  <span className="label">{g.label}</span>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
