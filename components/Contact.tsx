"use client";

import { useState } from "react";
import { CONTENT } from "@/lib/content";
import { ArrowUpRight, Check, Copy, Mail, Phone, WhatsApp } from "./icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const hasAny = Boolean(CONTENT.email || CONTENT.whatsapp || CONTENT.phoneHref);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTENT.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTENT.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="card contact reveal">
          <div className="contact-copy">
            <span className="sec-n sec-n-light">04</span>
            <h2 className="h2 contact-title">
              Got a project?
              <br />
              Let&apos;s <span className="hl hl-lime">talk</span>.
            </h2>
            <p>Need a new website, an online store, a web app or a fresh look for an old one? Send me a message and let&apos;s talk about it.</p>
          </div>

          <div className="contact-list">
            {!hasAny && (
              <div className="crow">
                <span className="crow-icon">
                  <Mail />
                </span>
                <span className="crow-text">
                  <span className="crow-label">Contact</span>
                  <span className="crow-value">Contact details coming soon</span>
                </span>
              </div>
            )}

            {CONTENT.email && (
              <div className="crow">
                <span className="crow-icon">
                  <Mail />
                </span>
                <span className="crow-text">
                  <span className="crow-label">Email</span>
                  <a href={`mailto:${CONTENT.email}`} className="crow-value">
                    {CONTENT.email}
                  </a>
                </span>
                <button type="button" className="crow-btn" onClick={copy} aria-live="polite" aria-label={copied ? "Email copied" : "Copy email"}>
                  {copied ? <Check /> : <Copy />}
                </button>
              </div>
            )}

            {CONTENT.whatsapp && (
              <a className="crow" href={CONTENT.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="crow-icon wa">
                  <WhatsApp />
                </span>
                <span className="crow-text">
                  <span className="crow-label">WhatsApp</span>
                  <span className="crow-value">{CONTENT.phoneDisplay}</span>
                </span>
                <span className="crow-btn" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </a>
            )}

            {CONTENT.phoneHref && (
              <a className="crow" href={CONTENT.phoneHref}>
                <span className="crow-icon">
                  <Phone />
                </span>
                <span className="crow-text">
                  <span className="crow-label">Phone</span>
                  <span className="crow-value">{CONTENT.phoneDisplay}</span>
                </span>
                <span className="crow-btn" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
