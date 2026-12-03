import { motion } from "framer-motion";
import { BookOpen, Cpu, ShieldAlert, Briefcase } from "lucide-react";

const iconMap = { BookOpen, Cpu, ShieldAlert, Briefcase };

const pillarAccents = [
  { color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)", border: "rgba(245, 158, 11, 0.28)" },
  { color: "#6366f1", bg: "rgba(99, 102, 241, 0.12)", border: "rgba(99, 102, 241, 0.28)" },
  { color: "#10b981", bg: "rgba(16, 185, 129, 0.12)", border: "rgba(16, 185, 129, 0.28)" },
  { color: "#f43f5e", bg: "rgba(244, 63, 94, 0.12)", border: "rgba(244, 63, 94, 0.28)" },
];

export default function RealWorldSection({ data }) {
  return (
    <section style={{ padding: "4.5rem 0" }}>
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
              marginBottom: "0.7rem",
            }}
          >
            {data.heading}
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", maxWidth: "620px", margin: "0 auto" }}>
            {data.description}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.15rem",
          }}
        >
          {data.pillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon] || BookOpen;
            const accent = pillarAccents[idx % pillarAccents.length];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4, borderColor: accent.border }}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  padding: "1.5rem",
                  borderRadius: "16px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  transition: "border-color 0.2s ease",
                }}
              >
                {/* Subtle Watermark Number */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "0.85rem",
                    right: "1.15rem",
                    fontSize: "2.25rem",
                    fontWeight: 800,
                    fontFamily: "monospace",
                    color: accent.color,
                    opacity: 0.14,
                    lineHeight: 1,
                    pointerEvents: "none",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: accent.bg,
                    border: `1px solid ${accent.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Icon size={20} color={accent.color} />
                </div>
                <h3 style={{ fontSize: "1.12rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                  {pillar.title}
                </h3>
                <div
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: accent.color,
                    marginBottom: "0.6rem",
                  }}
                >
                  {pillar.subtitle}
                </div>
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.55,
                  }}
                >
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
