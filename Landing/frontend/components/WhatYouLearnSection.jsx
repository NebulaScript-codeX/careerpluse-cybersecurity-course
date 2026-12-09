import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function WhatYouLearnSection({ data }) {
  const [expanded, setExpanded] = useState(false);
  const visibleModules = expanded ? data.modules : data.modules.slice(0, 12);

  return (
    <section
      id="what-you-learn"
      style={{
        padding: "4.5rem 0",
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container">
        <div
          style={{
            textAlign: "center",
            maxWidth: "780px",
            margin: "0 auto 2.25rem",
          }}
        >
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
              marginBottom: "0.65rem",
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
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "0.85rem",
          }}
        >
          {visibleModules.map((mod) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -2, borderColor: "var(--border-strong)" }}
              style={{
                padding: "1rem 1.15rem",
                borderRadius: "12px",
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                transition: "border-color 0.18s ease, box-shadow 0.18s ease",
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "var(--accent-cyan)",
                  background: "rgba(245, 158, 11, 0.12)",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "6px",
                  flexShrink: 0,
                }}
              >
                {String(mod.moduleNumber).padStart(2, "0")}
              </span>
              <span
                style={{
                  fontSize: "0.92rem",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                }}
              >
                {mod.title}
              </span>
            </motion.div>
          ))}
        </div>

        {data.modules.length > 12 && (
          <div style={{ marginTop: "1.75rem", textAlign: "center" }}>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="btn btn-secondary"
              style={{ borderRadius: "10px", padding: "0.65rem 1.35rem" }}
            >
              {expanded ? (
                <>
                  Show Fewer Modules
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  View All {data.modules.length} Modules
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
