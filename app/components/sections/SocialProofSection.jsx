"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const BUILT_WITH = [
  { type: "Accounting Firm", app: "Document Collection Portal", desc: "Client-specific tax form uploads with deadline tracking" },
  { type: "Marketing Agency", app: "Campaign Approval Board", desc: "Creative asset review and client sign-off workflow" },
  { type: "Consulting Firm", app: "Weekly Progress Dashboard", desc: "Auto-populated project status for client visibility" },
  { type: "Law Firm", app: "Case Intake Form", desc: "Conditional questionnaire that routes to the right team" },
  { type: "Real Estate", app: "Property Listing Tracker", desc: "Client-facing pipeline of active and sold properties" },
  { type: "Design Studio", app: "Revision Tracker", desc: "Version history and approval status per deliverable" },
];

export function SocialProofSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{
        padding: "100px 1.5rem",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48 }}
        >
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              fontWeight: 600,
              letterSpacing: "-0.025em",
              color: "#fff",
              marginBottom: 12,
            }}
          >
            Used by teams who need their tools to know their clients.
          </h2>
        </motion.div>

        {/* Built with Assembly grid */}
        <div
          className="proof-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
        >
          {BUILT_WITH.map((item, i) => (
            <motion.div
              key={item.app}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                borderRadius: 10,
                padding: "20px",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div
                style={{
                  fontSize: "0.55rem",
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255,255,255,0.25)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}
              >
                {item.type}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: 6,
                }}
              >
                {item.app}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.35)",
                  lineHeight: 1.5,
                }}
              >
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            marginTop: 48,
            paddingTop: 32,
            borderTop: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <span
            style={{
              fontSize: "0.65rem",
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.2)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Integrates with
          </span>
          {["QuickBooks", "Xero", "Zapier", "Make"].map((name) => (
            <span
              key={name}
              style={{
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.35)",
                fontWeight: 500,
              }}
            >
              {name}
            </span>
          ))}
        </motion.div>

        <style>{`
          @media (max-width: 900px) {
            .proof-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 600px) {
            .proof-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
