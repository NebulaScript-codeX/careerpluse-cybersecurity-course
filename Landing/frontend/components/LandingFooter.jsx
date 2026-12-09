import BrandLogo from "../../../frontend/src/components/layout/BrandLogo.jsx";

export default function LandingFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-subtle)",
        padding: "2rem 0",
        background: "var(--bg-secondary)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          fontSize: "0.85rem",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <BrandLogo size="sm" />
          <span>• Cybersecurity &amp; Ethical Hacking Academy</span>
        </div>
        <div>© {new Date().getFullYear()} Carrer-Pluse. All rights reserved.</div>
      </div>
    </footer>
  );
}
