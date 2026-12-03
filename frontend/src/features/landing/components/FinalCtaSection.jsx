import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function FinalCtaSection({ data, onWatchBriefing }) {
  return (
    <section style={{ padding: "3.5rem 0 4.5rem" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          style={{
            width: "100%",
            padding: "2.25rem 2rem",
            borderRadius: "18px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-strong)",
            boxShadow: "0 16px 38px rgba(2, 6, 23, 0.12)",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "0.85rem" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.25rem 0.75rem",
                borderRadius: "999px",
                background: "rgba(245, 158, 11, 0.1)",
                border: "1px solid rgba(245, 158, 11, 0.28)",
                color: "var(--accent-cyan)",
                fontSize: "0.74rem",
                fontWeight: 600,
              }}
            >
              <Sparkles size={12} />
              <span>Ready to Begin?</span>
            </span>
          </div>

          <h2
            className="landing-gradient-text"
            style={{
              display: "block",
              fontSize: "clamp(1.45rem, 2.3vw, 1.85rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.22,
              marginBottom: "0.55rem",
            }}
          >
            {data.heading}
          </h2>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.94rem",
              lineHeight: 1.55,
              maxWidth: "520px",
              margin: "0 auto 1.5rem",
            }}
          >
            {data.description}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <Link
              to={data.primaryCta.to}
              className="btn landing-cta-amber"
              style={{ padding: "0.72rem 1.35rem", borderRadius: "10px", fontSize: "0.9rem" }}
            >
              {data.primaryCta.label}
              <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={onWatchBriefing}
              className="btn btn-secondary"
              style={{ padding: "0.72rem 1.25rem", borderRadius: "10px", fontSize: "0.9rem" }}
            >
              <Play size={14} />
              {data.secondaryCta.label}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
