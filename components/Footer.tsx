import { CONTENT } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-word" aria-hidden="true">
          rana<span>_</span>
        </p>
        <div className="footer-row">
          <span>
            © {year} {CONTENT.name}. Built with Next.js.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
