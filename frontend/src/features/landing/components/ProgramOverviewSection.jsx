import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Clock,
  Layers,
  Terminal,
  FolderGit2,
  Flag,
  Compass,
  Award,
} from "lucide-react";

const iconMap = {
  TrendingUp,
  Clock,
  Layers,
  Terminal,
  FolderGit2,
  Flag,
  Compass,
  Award,
};

export default function ProgramOverviewSection({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex !== null ? data.items[activeIndex] : null;
  const ActiveIcon = activeItem ? iconMap[activeItem.icon] || Layers : Layers;

  return (
    <section style={{ padding: "4.5rem 0" }}>
      <div className="container">
        {/* Centered Single-Line Styled Heading */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "820px",
            margin: "0 auto 2.5rem",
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
              marginBottom: "0.7rem",
            }}
          >
            {data.heading}
          </h2>
          {data.description && (
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.98rem",
                maxWidth: "640px",
                margin: "0 auto",
              }}
            >
              {data.description}
            </p>
          )}
        </div>

        {/* Specification Panel with Subtle Gradient & Interactive Brief Dialogue */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          style={{
            borderRadius: "16px",
            background:
              "linear-gradient(155deg, rgba(99, 102, 241, 0.06), var(--bg-card) 50%, rgba(245, 158, 11, 0.05))",
            border: "1px solid var(--border-subtle)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            position: "relative",
          }}
        >
          {data.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || Layers;
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.label}
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(isActive ? null : idx)}
                style={{
                  position: "relative",
                  padding: "1.45rem 1.5rem",
                  borderRight: "1px solid var(--border-subtle)",
                  borderBottom: "1px solid var(--border-subtle)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                  cursor: "pointer",
                  background: isActive
                    ? "rgba(245, 158, 11, 0.06)"
                    : "transparent",
                  transition: "background-color 0.18s ease",
                  outline: "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: isActive ? "var(--accent-cyan)" : "var(--text-muted)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    transition: "color 0.18s ease",
                  }}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </div>
                <div
                  style={{
                    fontSize: "1.12rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.value}
                </div>

              </div>
            );
          })}
        </motion.div>

        {/* Dedicated Brief Detail Bar Below Table (Auto-collapses when not hovered) */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              key={activeItem.label}
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: "1rem" }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  padding: "1.1rem 1.35rem",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-strong)",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  background: "rgba(245, 158, 11, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ActiveIcon size={18} color="var(--accent-cyan)" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "0.15rem",
                  }}
                >
                  {activeItem.value}
                </div>
                <div
                  style={{
                    fontSize: "0.86rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  {activeItem.detail}
                </div>
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
