import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export default function CertificationPreviewSection({ data }) {
  return (
    <section style={{ padding: "4.5rem 0" }}>
      <div className="container">
        {/* Unified Centered Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "780px",
            margin: "0 auto 2.75rem",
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
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.98rem",
              maxWidth: "620px",
              margin: "0 auto",
            }}
          >
            {data.description}
          </p>
        </div>

        <div
          className="landing-cert-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.08fr 0.92fr",
            gap: "2.5rem",
            alignItems: "center",
          }}
        >
          {/* Left: Realistic Certificate Preview */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            style={{
              padding: "0.75rem",
              borderRadius: "20px",
              background:
                "linear-gradient(145deg, rgba(245, 158, 11, 0.1), var(--bg-card) 55%, rgba(99, 102, 241, 0.08))",
              border: "1px solid var(--border-strong)",
              boxShadow: "0 20px 48px rgba(2, 6, 23, 0.16)",
            }}
          >
            {/* Inner Certificate Frame */}
            <div
              style={{
                padding: "1.85rem 1.75rem",
                borderRadius: "14px",
                border: "1px dashed rgba(245, 158, 11, 0.35)",
                background: "var(--bg-card)",
                position: "relative",
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.35rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    Carrer-Pluse Academy
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginTop: "0.15rem",
                    }}
                  >
                    Certificate of Mastery
                  </div>
                </div>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "rgba(245, 158, 11, 0.14)",
                    border: "1px solid rgba(245, 158, 11, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Award size={22} color="#f59e0b" />
                </div>
              </div>

              {/* Recipient */}
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginBottom: "0.25rem",
                }}
              >
                This is proudly presented to
              </div>
              <div
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  fontStyle: "italic",
                  paddingBottom: "0.5rem",
                  marginBottom: "0.85rem",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                Your Name Here
              </div>

              {/* Program Title */}
              <div
                style={{
                  fontSize: "1.12rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  lineHeight: 1.35,
                  marginBottom: "0.4rem",
                }}
              >
                {data.certificateTitle}
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  marginBottom: "1.5rem",
                }}
              >
                {data.certificateSubtitle}
              </div>

              {/* Footer: Signature + Credential ID */}
              <div
                style={{
                  paddingTop: "1rem",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  gap: "1rem",
                  fontSize: "0.76rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      fontStyle: "italic",
                    }}
                  >
                    A. Verma
                  </div>
                  <div style={{ color: "var(--text-muted)" }}>Program Director</div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      color: "#10b981",
                      fontWeight: 600,
                    }}
                  >
                    <ShieldCheck size={14} />
                    <span>Verified Credential</span>
                  </div>
                  <div
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "monospace",
                      marginTop: "0.1rem",
                    }}
                  >
                    ID: CP-CYB-2026-0842
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Career Prep Details */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                marginBottom: "1rem",
                color: "var(--text-primary)",
              }}
            >
              Career Preparation Included
            </h3>

            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                marginBottom: "1.85rem",
              }}
            >
              {data.highlights.map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    fontSize: "0.94rem",
                    color: "var(--text-primary)",
                  }}
                >
                  <CheckCircle2
                    size={17}
                    color="var(--accent-cyan)"
                    style={{ flexShrink: 0 }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to={data.ctaTo}
              className="btn landing-cta-amber"
              style={{ borderRadius: "10px", padding: "0.78rem 1.45rem" }}
            >
              {data.ctaLabel}
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
