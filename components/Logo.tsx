/** Rana's logo: a lime sticker with a bold "R" and a violet underscore cursor, plus the "rana_" wordmark. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true" className="logo-mark">
      <rect x="3" y="3" width="30" height="30" rx="8" fill="#16131f" />
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#c6f356" stroke="#16131f" strokeWidth="2" />
      <path
        d="M10.5 23V9.5h5.6a4.2 4.2 0 0 1 0 8.4h-5.6M15.9 17.9l3.9 5.1"
        fill="none"
        stroke="#16131f"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20.5" y="21" width="5.5" height="2.6" rx="1.3" fill="#6d4aff" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-word">
        rana<span className="logo-cursor">_</span>
      </span>
    </span>
  );
}
