export default function BrandLogo({ size = "md" }) {
  const iconSize = size === "sm" ? 28 : 34;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.6rem",
        fontWeight: 700,
        fontSize: size === "sm" ? "0.95rem" : "1.125rem",
        letterSpacing: "-0.02em",
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cpLogoGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          fill="url(#cpLogoGrad)"
          fillOpacity="0.14"
          stroke="url(#cpLogoGrad)"
          strokeWidth="1.5"
        />
        <path
          d="M18 7.5L26.5 11.2V17.6C26.5 22.8 22.85 27.1 18 28.5C13.15 27.1 9.5 22.8 9.5 17.6V11.2L18 7.5Z"
          stroke="url(#cpLogoGrad)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M18 14V21M14.5 17.5H21.5"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>
        Carrer-<span style={{ color: "var(--accent-cyan)" }}>Pluse</span>
      </span>
    </span>
  );
}
