import Image from "next/image";
import { CONTENT } from "@/lib/content";
import { Arrow } from "./icons";

export default function Hero() {
  const fullName = [CONTENT.firstName, CONTENT.lastName].filter(Boolean).join(" ");

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-head">
          <p className="sticker sticker-lime pop" style={{ ["--d" as string]: "0.05s" }}>
            <span className="live-dot" aria-hidden="true" />
            {CONTENT.available}
          </p>

          <h1 className="hero-title pop" style={{ ["--d" as string]: "0.12s" }}>
            Hi, I&apos;m <span className="name-tag">{fullName}</span>
            <br />I build <span className="hl hl-violet">websites</span> people
            <br />
            actually <span className="scribble">enjoy</span> using.
          </h1>
        </div>

        <div className="bento">
          <figure className="card b-photo pop" style={{ ["--d" as string]: "0.2s" }}>
            <div className="b-photo-img">
              <Image
                src={CONTENT.photo}
                alt={`Portrait of ${CONTENT.name}`}
                width={1000}
                height={1080}
                priority
                sizes="(max-width: 760px) 92vw, 380px"
              />
            </div>
            <figcaption className="b-photo-cap">
              <strong>{fullName}</strong>
              <span>{CONTENT.role}</span>
            </figcaption>
            <span className="tilt-tag tilt-a" aria-hidden="true">
              {CONTENT.heroChips[0].icon} {CONTENT.heroChips[0].label}
            </span>
            <span className="tilt-tag tilt-b" aria-hidden="true">
              {CONTENT.heroChips[1].label}
            </span>
          </figure>

          <div className="card b-intro pop" style={{ ["--d" as string]: "0.28s" }}>
            <span className="label">About me, quickly</span>
            <p className="b-intro-text">{CONTENT.tagline}</p>
            <div className="b-actions">
              <a href="#work" className="btn btn-violet">
                See my work <Arrow />
              </a>
              <a href="#contact" className="btn btn-white">
                Let&apos;s talk
              </a>
            </div>
          </div>

          <div className="card b-stat pop" style={{ ["--d" as string]: "0.36s" }}>
            <span className="b-stat-n">{String(CONTENT.projects.length).padStart(2, "0")}</span>
            <span className="b-stat-l">projects live on the web</span>
          </div>

          <div className="card b-stack pop" style={{ ["--d" as string]: "0.44s" }}>
            <span className="label label-light">Daily toolkit</span>
            <ul>
              {CONTENT.tools.map((t) => (
                <li key={t.short}>
                  <b>{t.short}</b>
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
