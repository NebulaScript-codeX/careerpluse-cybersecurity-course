import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const roleAccents = [
  "#f59e0b",
  "#6366f1",
  "#10b981",
  "#f43f5e",
  "#8b5cf6",
  "#14b8a6",
  "#d97706",
];

export default function CareerOutcomesSection({ data }) {
  return (
    <section
      id="career-outcomes"
      style={{
        padding: "4.5rem 0",
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 2.25rem" }}>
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
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          {data.roles.map((role, idx) => {
            const accent = roleAccents[idx % roleAccents.length];
            return (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -3, borderColor: accent }}
                style={{
                  flex: "1 1 250px",
                  maxWidth: "280px",
                  padding: "1.25rem 1.35rem",
                  borderRadius: "14px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderLeft: `3px solid ${accent}`,
                  transition: "border-color 0.2s ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    marginBottom: "0.45rem",
                  }}
                >
                  <ShieldCheck size={17} color={accent} style={{ flexShrink: 0 }} />
                  <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>{role.title}</h3>
                </div>
                <p
                  style={{
                    fontSize: "0.86rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  {role.focus}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
