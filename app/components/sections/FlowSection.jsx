"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STEPS = [
  {
    label: "01 — Describe",
    title: "Write what you need",
    content:
      "A document request tracker that lets clients upload files, shows me completion status per client, and flags overdue items.",
    detail: "Natural language. Full logic.",
  },
  {
    label: "02 — Generate",
    title: "App is built with your data",
    clients: [
      { name: "Sarah Chen", status: "3 of 5 uploaded", overdue: false },
      { name: "Marcus Rivera", status: "0 of 4 uploaded", overdue: true },
      { name: "Apex Digital", status: "5 of 5 uploaded", overdue: false },
    ],
    detail: "Client names pulled from your CRM. Not sample data.",
  },
  {
    label: "03 — Live in portal",
    title: "Clients see their view",
    portalClient: "Sarah Chen",
    portalDocs: [
      { name: "W-2 Form", status: "Uploaded" },
      { name: "1099-MISC", status: "Uploaded" },
      { name: "Bank Statements", status: "Uploaded" },
      { name: "Profit & Loss", status: "Pending" },
      { name: "Balance Sheet", status: "Pending" },
    ],
    detail: "Permission-aware. Each client sees only their documents.",
  },
];

function StepPanel({ step, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        background: "#18181b",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        flex: 1,
        minWidth: 0,
      }}
    >
      {/* Step label */}
      <div
        style={{
          padding: "14px 20px 0",
          fontSize: "0.6rem",
          fontFamily: "var(--font-mono)",
          color: "rgba(255,255,255,0.3)",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        {step.label}
      </div>

      {/* Content */}
      <div style={{ padding: "12px 20px 20px" }}>
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "rgba(255,255,255,0.85)",
            marginBottom: 14,
          }}
        >
          {step.title}
        </div>

        {/* Step 1: Prompt text */}
        {step.content && (
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: 8,
              padding: "14px 16px",
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.6,
              border: "1px solid rgba(255,255,255,0.04)",
            }}
          >
            {step.content}
          </div>
        )}

        {/* Step 2: Client data table */}
        {step.clients && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {step.clients.map((c) => (
              <div
                key={c.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 6,
                  padding: "10px 14px",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.8)" }}>
                  {c.name}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontFamily: "var(--font-mono)",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {c.status}
                  </span>
                  {c.overdue && (
                    <span
                      style={{
                        fontSize: "0.55rem",
                        fontFamily: "var(--font-mono)",
                        color: "#f87171",
                        background: "rgba(248,113,113,0.1)",
                        padding: "2px 6px",
                        borderRadius: 4,
                        fontWeight: 500,
                      }}
                    >
                      OVERDUE
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Portal view */}
        {step.portalClient && (
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            {/* Portal chrome */}
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                padding: "8px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.55rem",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  S
                </div>
                <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.6)" }}>
                  {step.portalClient}
                </span>
              </div>
              <span
                style={{
                  fontSize: "0.55rem",
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255,255,255,0.25)",
                }}
              >
                Client portal view
              </span>
            </div>

            {/* Doc list */}
            <div style={{ padding: "8px 0" }}>
              {step.portalDocs.map((doc) => (
                <div
                  key={doc.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "6px 14px",
                    fontSize: "0.7rem",
                  }}
                >
                  <span style={{ color: "rgba(255,255,255,0.7)" }}>{doc.name}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color:
                        doc.status === "Uploaded"
                          ? "rgba(74,222,128,0.7)"
                          : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detail note */}
        <div
          style={{
            fontSize: "0.65rem",
            fontFamily: "var(--font-mono)",
            color: "rgba(255,255,255,0.3)",
            marginTop: 12,
          }}
        >
          {step.detail}
        </div>
      </div>
    </motion.div>
  );
}

export function FlowSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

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
            From description to deployed — inside the system.
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.45)",
              maxWidth: 520,
            }}
          >
            Every app you generate inherits your business context. No wiring. No deployment. No standalone tools.
          </p>
        </motion.div>

        {/* Three panels */}
        <div
          className="flow-panels"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            alignItems: "start",
          }}
        >
          {STEPS.map((step, i) => (
            <StepPanel key={i} step={step} index={i} inView={inView} />
          ))}
        </div>

        {/* Connector line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginTop: 20,
            opacity: 0.2,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.4)",
                }}
              />
              {i < 2 && (
                <div
                  style={{
                    width: 80,
                    height: 1,
                    background: "rgba(255,255,255,0.2)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .flow-panels {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
