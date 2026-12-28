"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { Arrow } from "./icons";

const LINKS = [
  { href: "#work", label: "Work", n: "01" },
  { href: "#process", label: "Process", n: "02" },
  { href: "#about", label: "About", n: "03" },
  { href: "#contact", label: "Contact", n: "04" },
];

/** Full-width bar with a hard bottom border. Gets a shadow once the page scrolls. */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav-row">
        <a href="#top" className="nav-logo" aria-label="Rana, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              <span className="nav-n">{l.n}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-violet nav-cta">
          Hire me <Arrow size={15} />
        </a>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="nav-sheet" aria-hidden={!open}>
        <div className="wrap">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span className="nav-n">{l.n}</span>
              {l.label}
              <Arrow size={22} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
