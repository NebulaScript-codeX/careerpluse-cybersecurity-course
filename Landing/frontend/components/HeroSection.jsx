import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, ShieldCheck, Lock, Wifi, Terminal } from "lucide-react";

export default function HeroSection({ data, onWatchBriefing }) {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "7.5rem",
        paddingBottom: "4.5rem",
      }}
    >
      {/* Subtle Background Orbs & Grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(99, 102, 241, 0.14), transparent 42%), radial-gradient(circle at 82% 28%, rgba(245, 158, 11, 0.12), transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="landing-grid-bg"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.35,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          className="landing-hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.35rem 0.85rem",
                borderRadius: "999px",
                background: "rgba(245, 158, 11, 0.1)",
                border: "1px solid rgba(245, 158, 11, 0.28)",
                color: "var(--accent-cyan)",
                fontSize: "0.8rem",
                fontWeight: 600,
                marginBottom: "1.25rem",
              }}
            >
              <ShieldCheck size={14} />
              <span>{data.badge}</span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 4.2vw, 3.35rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                marginBottom: "1.15rem",
              }}
            >
              Defend the Core.{" "}
              <span className="landing-gradient-text">
                Master Cybersecurity.
              </span>
            </h1>

            <p
              style={{
                fontSize: "1.06rem",
                color: "var(--text-secondary)",
                maxWidth: "560px",
                marginBottom: "1.85rem",
                lineHeight: 1.65,
              }}
            >
              {data.subheadline}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.85rem",
                marginBottom: "2.5rem",
              }}
            >
              <Link
                to={data.primaryCta.to}
                className="btn landing-cta-amber"
                style={{ padding: "0.78rem 1.45rem", borderRadius: "10px" }}
              >
                {data.primaryCta.label}
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                onClick={onWatchBriefing}
                className="btn btn-secondary"
                style={{ padding: "0.78rem 1.35rem", borderRadius: "10px" }}
              >
                <Play size={15} />
                {data.secondaryCta.label}
              </button>
            </div>

            {/* Compact Hero Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: "0.75rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--border-subtle)",
              }}
              className="landing-hero-stats"
            >
              {data.stats.map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Custom Cybersecurity Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                padding: "1.75rem",
                background:
                  "linear-gradient(155deg, rgba(34, 211, 238, 0.08), var(--bg-card) 55%)",
                border: "1px solid var(--border-strong)",
                boxShadow: "0 20px 50px rgba(2, 6, 23, 0.16)",
              }}
            >
              {/* Subtle Shield Glow */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "220px",
                  height: "220px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(245,158,11,0.14), transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              {/* Top Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                  fontSize: "0.78rem",
                  color: "var(--text-secondary)",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#f59e0b",
                      boxShadow: "0 0 8px rgba(245, 158, 11, 0.6)",
                    }}
                  />
                  CARRER-PLUSE DEFENSE CONSOLE
                </span>
                <span style={{ color: "var(--accent-cyan)", fontFamily: "monospace" }}>
                  TLS 1.3 • ZERO TRUST
                </span>
              </div>

              {/* Network Node Visual */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "0.85rem",
                  marginBottom: "1.25rem",
                }}
              >
                {[
                  { icon: Wifi, label: "Perimeter", status: "Protected" },
                  { icon: Lock, label: "Identity", status: "Verified" },
                  { icon: Terminal, label: "Endpoints", status: "Hardened" },
                ].map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.label}
                      style={{
                        padding: "0.9rem 0.75rem",
                        borderRadius: "12px",
                        background: "var(--bg-secondary)",
                        border: "1px solid var(--border-subtle)",
                        textAlign: "center",
                      }}
                    >
                      <Icon
                        size={20}
                        color="#f59e0b"
                        style={{ margin: "0 auto 0.45rem" }}
                      />
                      <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>
                        {node.label}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "#34d399" }}>
                        {node.status}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Simulated Data Flow / Packet Trace */}
              <div
                style={{
                  padding: "1rem",
                  borderRadius: "12px",
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.76rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                }}
              >
                <div style={{ color: "#818cf8" }}>$ cp-audit --scope enterprise</div>
                <div>[+] Analyzing 24 security domains...</div>
                <div>[+] Verifying Zero Trust &amp; IAM boundaries</div>
                <div style={{ color: "#f59e0b" }}>
                  [✓] Defense posture: Ready for real-world ops
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
