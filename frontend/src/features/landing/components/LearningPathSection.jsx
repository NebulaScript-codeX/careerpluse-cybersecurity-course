import { motion } from "framer-motion";

const stageAccents = [
  { color: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)" },
  { color: "#6366f1", bg: "rgba(99, 102, 241, 0.14)" },
  { color: "#f43f5e", bg: "rgba(244, 63, 94, 0.14)" },
  { color: "#10b981", bg: "rgba(16, 185, 129, 0.14)" },
  { color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)" },
  { color: "#d97706", bg: "rgba(217, 119, 6, 0.14)" },
];

export default function LearningPathSection({ data }) {
  return (
    <section
      style={{
        padding: "4.5rem 0",
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "840px", margin: "0 auto 3rem" }}>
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

        {/* Connected Stepper Timeline */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "1.25rem",
              position: "relative",
              zIndex: 1,
            }}
          >
            {data.stages.map((stage, index) => {
              const accent = stageAccents[index % stageAccents.length];
              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.9rem",
                  }}
                >
                  {/* Step Node + Connector */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                      gap: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: accent.bg,
                        border: `2px solid ${accent.color}`,
                        color: accent.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "monospace",
                        fontWeight: 800,
                        fontSize: "0.85rem",
                        flexShrink: 0,
                        boxShadow: `0 0 16px ${accent.bg}`,
                      }}
                    >
                      {stage.step}
                    </div>
                    {index < data.stages.length - 1 && (
                      <div
                        aria-hidden="true"
                        style={{
                          flex: 1,
                          height: "2px",
                          background: `linear-gradient(90deg, ${accent.color}, var(--border-subtle))`,
                          opacity: 0.65,
                        }}
                      />
                    )}
                  </div>

                  {/* Content Card */}
                  <div
                    style={{
                      width: "100%",
                      padding: "1.1rem 1.15rem",
                      borderRadius: "12px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-subtle)",
                      borderLeft: `3px solid ${accent.color}`,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.02rem",
                        fontWeight: 700,
                        marginBottom: "0.35rem",
                      }}
                    >
                      {stage.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.84rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.5,
                      }}
                    >
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
