import Image from "next/image";
import { CONTENT, type Project } from "@/lib/content";
import { ArrowUpRight } from "./icons";

const TINTS = ["tint-yellow", "tint-sky", "tint-pink", "tint-lime"];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <article className={`card work ${TINTS[i % TINTS.length]} reveal`}>
      <div className="work-top">
        <span className="work-n">{String(i + 1).padStart(2, "0")}</span>
        <span className="work-kind">{p.kind}</span>
      </div>

      <a className="work-shot" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`}>
        <span className="work-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <em>{p.domain}</em>
        </span>
        <Image src={p.image} alt={`${p.name} website`} width={1518} height={687} sizes="(max-width: 960px) 92vw, 560px" />
      </a>

      <div className="work-body">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <ul className="tags">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a className="btn btn-ink work-link" href={p.url} target="_blank" rel="noopener noreferrer">
          Visit site <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="sec-n">01</span>
          <div>
            <h2 className="h2">
              Things I&apos;ve <span className="hl hl-yellow">built</span>
            </h2>
            <p className="sec-lead">Real websites and web apps, designed, developed and live for real users.</p>
          </div>
        </header>

        <div className="work-grid">
          {CONTENT.projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
