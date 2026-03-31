"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CELLS = [
  {
    title: "CRM",
    headline: "Every client, full context.",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { name: "Sarah Chen", project: "Tax Prep 2026", lastPayment: "Mar 15", msgs: 2 },
          { name: "Marcus Rivera", project: "Quarterly Review", lastPayment: "Mar 8", msgs: 0 },
          { name: "Apex Digital", project: "Annual Audit", lastPayment: "Feb 28", msgs: 5 },
          { name: "Luna Studios", project: "Onboarding", lastPayment: "—", msgs: 1 },
        ].map((c) => (
          <div
            key={c.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              background: "rgba(255,255,255,0.02)",
              borderRadius: 6,
              fontSize: "0.7rem",
            }}
          >
            <div>
              <span style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{c.name}</span>
              <span style={{ color: "rgba(255,255,255,0.25)", marginLeft: 8, fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
                {c.project}
              </span>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-mono)", fontSize: "0.55rem" }}>
                {c.lastPayment}
              </span>
              {c.msgs > 0 && (
                <span
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "0.5rem",
                    padding: "1px 5px",
                    borderRadius: 8,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {c.msgs}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Projects",
    headline: "Tasks tied to clients, not floating in space.",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { task: "Review tax documents", client: "Sarah Chen", status: "In Progress" },
          { task: "Send quarterly report", client: "Marcus Rivera", status: "To Do" },
          { task: "Complete audit checklist", client: "Apex Digital", status: "Done" },
        ].map((t) => (
          <div
            key={t.task}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              background: "rgba(255,255,255,0.02)",
              borderRadius: 6,
              fontSize: "0.7rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 3,
                  border: `1.5px solid ${t.status === "Done" ? "#4ade80" : "rgba(255,255,255,0.2)"}`,
                  background: t.status === "Done" ? "rgba(74,222,128,0.15)" : "transparent",
                }}
              />
              <span style={{ color: "rgba(255,255,255,0.75)" }}>{t.task}</span>
            </div>
            <span
              style={{
                fontSize: "0.55rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.04)",
                padding: "2px 6px",
                borderRadius: 4,
              }}
            >
              {t.client}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Payments",
    headline: "QuickBooks and Xero. Already connected.",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { invoice: "INV-0047", client: "Sarah Chen", amount: "$2,400", status: "Paid", synced: true },
          { invoice: "INV-0048", client: "Apex Digital", amount: "$8,500", status: "Pending", synced: true },
          { invoice: "INV-0049", client: "Luna Studios", amount: "$1,200", status: "Draft", synced: false },
        ].map((inv) => (
          <div
            key={inv.invoice}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              background: "rgba(255,255,255,0.02)",
              borderRadius: 6,
              fontSize: "0.7rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)", fontSize: "0.6rem" }}>
                {inv.invoice}
              </span>
              <span style={{ color: "rgba(255,255,255,0.75)" }}>{inv.client}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-mono)", fontSize: "0.65rem" }}>
                {inv.amount}
              </span>
              <span
                style={{
                  fontSize: "0.5rem",
                  fontFamily: "var(--font-mono)",
                  color: inv.status === "Paid" ? "#4ade80" : inv.status === "Pending" ? "#facc15" : "rgba(255,255,255,0.3)",
                  fontWeight: 500,
                }}
              >
                {inv.status}
              </span>
              {inv.synced && (
                <span style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-mono)" }}>
                  QB
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Client Portal",
    headline: "Where your clients actually go.",
    content: (
      <div
        style={{
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            padding: "10px 12px",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
            Your Company Portal
          </span>
          <span style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-mono)" }}>
            Logged in as Sarah Chen
          </span>
        </div>
        <div style={{ padding: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {["Messages", "Invoices", "Documents", "Onboarding App"].map((item) => (
            <div
              key={item}
              style={{
                background: item === "Onboarding App" ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                borderRadius: 6,
                padding: "10px 12px",
                fontSize: "0.7rem",
                color: item === "Onboarding App" ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.5)",
                border: item === "Onboarding App" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.03)",
              }}
            >
              {item}
              {item === "Onboarding App" && (
                <div style={{ fontSize: "0.5rem", color: "rgba(255,255,255,0.3)", marginTop: 2, fontFamily: "var(--font-mono)" }}>
                  Generated
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Automations",
    headline: "Triggers that run on your timeline.",
    content: (
      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          borderRadius: 8,
          padding: 12,
          border: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div>
            <div style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.25)", marginBottom: 4 }}>
              TRIGGER
            </div>
            <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.65)" }}>
              3 days after onboarding starts
            </div>
          </div>
          <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.08)", marginLeft: 8 }} />
          <div>
            <div style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.25)", marginBottom: 4 }}>
              ACTION
            </div>
            <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.65)" }}>
              Send document checklist to client
            </div>
          </div>
          <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.08)", marginLeft: 8 }} />
          <div>
            <div style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.25)", marginBottom: 4 }}>
              THEN
            </div>
            <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.65)" }}>
              Create task: "Follow up on missing docs"
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Developer Platform",
    headline: "APIs, sessions, and the full stack.",
    content: (
      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          borderRadius: 8,
          padding: "12px 14px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          color: "rgba(255,255,255,0.45)",
          lineHeight: 1.8,
          border: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div><span style={{ color: "rgba(255,255,255,0.25)" }}>// Get current client context</span></div>
        <div>
          <span style={{ color: "#c084fc" }}>const</span> client = <span style={{ color: "#c084fc" }}>await</span>{" "}
          <span style={{ color: "#93c5fd" }}>assembly</span>.
          <span style={{ color: "#fbbf24" }}>getCurrentClient</span>();
        </div>
        <div>
          <span style={{ color: "#c084fc" }}>const</span> tasks = <span style={{ color: "#c084fc" }}>await</span>{" "}
          <span style={{ color: "#93c5fd" }}>assembly</span>.
          <span style={{ color: "#fbbf24" }}>tasks</span>.
          <span style={{ color: "#fbbf24" }}>list</span>({"{"} clientId: client.id {"}"});
        </div>
        <div style={{ marginTop: 4, color: "rgba(255,255,255,0.2)" }}>
          // Secure session · 5-min token · Full API
        </div>
      </div>
    ),
  },
];

export function PlatformSection() {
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
            The platform your apps live inside.
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.45)",
              maxWidth: 580,
            }}
          >
            CRM, projects, payments, portal, messaging, automations. Your generated apps extend this system — they don't replace it.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div
          className="bento-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
        >
          {CELLS.map((cell, i) => (
            <motion.div
              key={cell.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                background: "#18181b",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "20px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontSize: "0.6rem",
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255,255,255,0.25)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 6,
                }}
              >
                {cell.title}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: 14,
                }}
              >
                {cell.headline}
              </div>
              {cell.content}
            </motion.div>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .bento-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 600px) {
            .bento-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
