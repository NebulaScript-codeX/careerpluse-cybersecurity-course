import { motion } from "framer-motion";
import { Shield, Globe, Terminal, Search, Crosshair } from "lucide-react";

const iconMap = { Shield, Globe, Terminal, Search, Crosshair };

const cardThemes = [
  {
    gradient: "linear-gradient(160deg, rgba(34, 211, 238, 0.14) 0%, var(--bg-card) 55%)",
    border: "rgba(34, 211, 238, 0.28)",
    hoverShadow: "0 14px 32px rgba(34, 211, 238, 0.16)",
    iconBg: "rgba(34, 211, 238, 0.18)",
    iconColor: "#22d3ee",
    topBar: "linear-gradient(90deg, #22d3ee, #38bdf8)",
  },
  {
    gradient: "linear-gradient(160deg, rgba(99, 102, 241, 0.14) 0%, var(--bg-card) 55%)",
    border: "rgba(99, 102, 241, 0.3)",
    hoverShadow: "0 14px 32px rgba(99, 102, 241, 0.18)",
    iconBg: "rgba(99, 102, 241, 0.2)",
    iconColor: "#818cf8",
    topBar: "linear-gradient(90deg, #6366f1, #818cf8)",
  },
  {
    gradient: "linear-gradient(160deg, rgba(245, 158, 11, 0.14) 0%, var(--bg-card) 55%)",
    border: "rgba(245, 158, 11, 0.28)",
    hoverShadow: "0 14px 32px rgba(245, 158, 11, 0.16)",
    iconBg: "rgba(245, 158, 11, 0.18)",
    iconColor: "#fbbf24",
    topBar: "linear-gradient(90deg, #f59e0b, #fb923c)",
  },
  {
    gradient: "linear-gradient(160deg, rgba(16, 185, 129, 0.14) 0%, var(--bg-card) 55%)",
    border: "rgba(16, 185, 129, 0.28)",
    hoverShadow: "0 14px 32px rgba(16, 185, 129, 0.16)",
    iconBg: "rgba(16, 185, 129, 0.18)",
    iconColor: "#34d399",
    topBar: "linear-gradient(90deg, #10b981, #2dd4bf)",
  },
  {
    gradient: "linear-gradient(160deg, rgba(244, 63, 94, 0.14) 0%, var(--bg-card) 55%)",
    border: "rgba(244, 63, 94, 0.28)",
    hoverShadow: "0 14px 32px rgba(244, 63, 94, 0.16)",
    iconBg: "rgba(244, 63, 94, 0.18)",
    iconColor: "#fb7185",
    topBar: "linear-gradient(90deg, #f43f5e, #fb7185)",
  },
];

export default function IntroSection({ data }) {
  return (
    <section id="about-program" style={{ padding: "4.5rem 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 2.5rem" }}>
          <div
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--accent-cyan)",
              marginBottom: "0.5rem",
            }}
          >
            {data.eyebrow}
          </div>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 2.4vw, 2rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
            }}
          >
            {data.heading}
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", maxWidth: "620px", margin: "0 auto" }}>
            {data.description}
          </p>
        </div>

        <div
          className="landing-intro-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: "1rem",
          }}
        >
          {data.features.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || Shield;
            const theme = cardThemes[idx % cardThemes.length];
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6, boxShadow: theme.hoverShadow }}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  padding: "1.35rem 1.15rem",
                  borderRadius: "14px",
                  background: theme.gradient,
                  border: `1px solid ${theme.border}`,
                  transition: "border-color 0.2s ease",
                }}
              >
                {/* Top colored accent bar */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: theme.topBar,
                  }}
                />

                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: theme.iconBg,
                    marginBottom: "0.95rem",
                  }}
                >
                  <Icon size={20} color={theme.iconColor} />
                </div>
                <h3
                  style={{
                    fontSize: "0.98rem",
                    fontWeight: 600,
                    marginBottom: "0.45rem",
                    lineHeight: 1.3,
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.84rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.55,
                  }}
                >
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
