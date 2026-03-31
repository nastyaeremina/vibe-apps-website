"use client";

import { motion } from "framer-motion";
import { useTypewriter } from "../ui/Typewriter";

const PROMPT_TEXT =
  "An onboarding checklist that assigns tasks based on the client's service package and sends a reminder 3 days before each deadline";

const STATUS_ITEMS = [
  { label: "CRM connected", color: "#4ade80" },
  { label: "Permissions inherited", color: "#4ade80" },
  { label: "Portal-ready", color: "#4ade80" },
];

/* ── Fake generated app UI ── */
function GeneratedAppUI({ visible }) {
  const clients = [
    { name: "Sarah Chen", package: "Growth Plan", progress: 75, tasks: 6, completed: 4 },
    { name: "Marcus Rivera", package: "Starter", progress: 33, tasks: 3, completed: 1 },
    { name: "Apex Digital", package: "Enterprise", progress: 100, tasks: 8, completed: 8 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        background: "#18181b",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
      }}
    >
      {/* App inside platform chrome */}
      <div style={{ display: "flex", minHeight: 340 }}>
        {/* Sidebar — platform context */}
        <div
          style={{
            width: 180,
            borderRight: "1px solid rgba(255,255,255,0.06)",
            padding: "16px 12px",
            background: "#141416",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: "0.65rem",
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 12,
              fontFamily: "var(--font-mono)",
            }}
          >
            Assembly
          </div>

          {/* Client indicator */}
          <motion.div
            animate={visible ? { scale: [1, 1.03, 1] } : {}}
            transition={{ delay: 1.5, duration: 0.6 }}
            style={{
              background: "rgba(255,255,255,0.06)",
              borderRadius: 6,
              padding: "8px 10px",
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", marginBottom: 2 }}>
              Client
            </div>
            <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
              Sarah Chen
            </div>
            <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)" }}>
              Growth Plan
            </div>
          </motion.div>

          {/* Nav items */}
          {["Messages", "Payments", "Files", "Apps"].map((item, i) => (
            <div
              key={item}
              style={{
                fontSize: "0.75rem",
                color: item === "Apps" ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)",
                padding: "6px 10px",
                borderRadius: 4,
                marginBottom: 2,
                background: item === "Apps" ? "rgba(255,255,255,0.06)" : "transparent",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main app content */}
        <div style={{ flex: 1, padding: "16px 20px" }}>
          <div
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "rgba(255,255,255,0.85)",
              marginBottom: 4,
            }}
          >
            Onboarding Checklist
          </div>
          <div
            style={{
              fontSize: "0.7rem",
              color: "rgba(255,255,255,0.35)",
              marginBottom: 16,
              fontFamily: "var(--font-mono)",
            }}
          >
            Generated app
          </div>

          {/* Client rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {clients.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, x: 10 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 8,
                  padding: "10px 14px",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
                      {client.name}
                    </span>
                    <span
                      style={{
                        fontSize: "0.6rem",
                        color: "rgba(255,255,255,0.3)",
                        marginLeft: 8,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {client.package}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "0.6rem",
                      fontFamily: "var(--font-mono)",
                      color: client.progress === 100 ? "#4ade80" : "rgba(255,255,255,0.4)",
                    }}
                  >
                    {client.completed}/{client.tasks} tasks
                  </span>
                </div>
                {/* Progress bar */}
                <div
                  style={{
                    height: 3,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={visible ? { width: `${client.progress}%` } : {}}
                    transition={{ delay: 1 + i * 0.15, duration: 0.8, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: client.progress === 100 ? "#4ade80" : "rgba(255,255,255,0.25)",
                      borderRadius: 2,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const { displayedText, isComplete } = useTypewriter(PROMPT_TEXT, 35, 600);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 1.5rem 80px",
      }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", width: "100%" }}>
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ marginBottom: 48 }}
        >
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 16,
              maxWidth: 720,
            }}
          >
            Describe the app.
            <br />
            It already knows your clients.
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.6,
              maxWidth: 580,
              marginBottom: 32,
            }}
          >
            Generate custom apps by describing them — every app is born inside a
            platform with your CRM, projects, payments, and client portal
            already connected.
          </p>
          <a
            href="https://assembly.com/signup?utm_source=vibeapps&utm_medium=web&utm_campaign=vibe-apps-launch"
            target="_blank"
            rel="noopener"
            style={{
              fontFamily: "'PP Mori', var(--font-sans)",
              fontWeight: 500,
              fontSize: "0.9rem",
              color: "#101010",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              padding: "0.75rem 2rem",
              borderRadius: "9999px",
              textDecoration: "none",
              transition: "all 0.2s ease",
              display: "inline-flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.boxShadow = "0 0 24px rgba(214, 249, 144, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Start building
          </a>
        </motion.div>

        {/* Demo area */}
        <div
          className="hero-demo"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left: prompt input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div
              style={{
                fontSize: "0.65rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 10,
              }}
            >
              Describe your app
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                padding: "20px 24px",
                minHeight: 120,
              }}
            >
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {displayedText}
                {!isComplete && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 2,
                      height: "1em",
                      background: "rgba(255,255,255,0.5)",
                      marginLeft: 2,
                      verticalAlign: "text-bottom",
                      animation: "blink 1s step-end infinite",
                    }}
                  />
                )}
              </p>
            </div>

            {/* Status indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isComplete ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              style={{
                display: "flex",
                gap: 16,
                marginTop: 14,
                flexWrap: "wrap",
              }}
            >
              {STATUS_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={isComplete ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.7rem",
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: item.color,
                      opacity: 0.7,
                    }}
                  />
                  {item.label}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: generated app */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div
              style={{
                fontSize: "0.65rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 10,
              }}
            >
              Generated inside Assembly
            </div>
            <GeneratedAppUI visible={isComplete} />
          </motion.div>
        </div>

        {/* Cursor blink keyframes */}
        <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          @media (max-width: 768px) {
            .hero-demo {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
