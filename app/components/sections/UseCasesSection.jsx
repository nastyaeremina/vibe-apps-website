"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const USE_CASES = [
  {
    type: "Accounting Firm",
    prompt:
      "A tax document collection portal where each client sees only their required forms, can upload directly, and I get notified when everything's complete.",
    app: {
      title: "Document Collector",
      rows: [
        { client: "Sarah Chen", docs: "5/5", status: "Complete" },
        { client: "Marcus Rivera", docs: "2/4", status: "In Progress" },
        { client: "Apex Digital", docs: "0/7", status: "Not Started" },
      ],
    },
    connections: [
      { module: "CRM", desc: "Client pulled from CRM" },
      { module: "Messaging", desc: "Notification on completion" },
      { module: "Tasks", desc: 'Creates "Review documents" task' },
    ],
  },
  {
    type: "Marketing Agency",
    prompt:
      "A campaign approval board where clients review creative assets, leave comments, and approve deliverables before we move to the next phase.",
    app: {
      title: "Approval Board",
      rows: [
        { client: "Homepage Redesign", docs: "Approved", status: "Done" },
        { client: "Social Campaign Q2", docs: "In Review", status: "Pending" },
        { client: "Brand Guidelines v3", docs: "Changes Requested", status: "Revision" },
      ],
    },
    connections: [
      { module: "Projects", desc: "Campaign tied to project" },
      { module: "Permissions", desc: "Client sees only their assets" },
      { module: "Automations", desc: "Approval triggers next phase" },
    ],
  },
  {
    type: "Consulting",
    prompt:
      "A weekly progress dashboard that auto-populates from project tasks and lets the client see hours logged, milestones hit, and upcoming deliverables.",
    app: {
      title: "Progress Dashboard",
      rows: [
        { client: "Hours This Week", docs: "24.5h", status: "On Track" },
        { client: "Milestones", docs: "3/5", status: "60%" },
        { client: "Next Deliverable", docs: "Strategy Doc", status: "Apr 4" },
      ],
    },
    connections: [
      { module: "Projects", desc: "Data from tasks + time" },
      { module: "Portal", desc: "Lives in client homepage" },
      { module: "Payments", desc: "Tied to billing hours" },
    ],
  },
];

function UseCaseCard({ useCase, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#18181b",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Type badge */}
      <div style={{ padding: "16px 20px 0" }}>
        <span
          style={{
            fontSize: "0.6rem",
            fontFamily: "var(--font-mono)",
            color: "rgba(255,255,255,0.3)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          {useCase.type}
        </span>
      </div>

      {/* Prompt */}
      <div style={{ padding: "10px 20px 16px" }}>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            borderRadius: 8,
            padding: "12px 14px",
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.6,
            border: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          {useCase.prompt}
        </div>
      </div>

      {/* App UI */}
      <div style={{ padding: "0 20px 16px" }}>
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "rgba(255,255,255,0.8)",
            marginBottom: 8,
          }}
        >
          {useCase.app.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {useCase.app.rows.map((row) => (
            <div
              key={row.client}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 10px",
                background: "rgba(255,255,255,0.02)",
                borderRadius: 4,
                fontSize: "0.65rem",
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.7)" }}>{row.client}</span>
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.35)" }}>
                  {row.docs}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.55rem",
                    color:
                      row.status === "Complete" || row.status === "Done" || row.status === "On Track"
                        ? "#4ade80"
                        : row.status === "Revision" || row.status === "Not Started"
                        ? "#f87171"
                        : "rgba(255,255,255,0.35)",
                  }}
                >
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System connections */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.04)",
          padding: "14px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            fontSize: "0.55rem",
            fontFamily: "var(--font-mono)",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 2,
          }}
        >
          Connected to
        </div>
        {useCase.connections.map((conn, ci) => (
          <motion.div
            key={conn.module}
            initial={{ opacity: 0.4, x: -6 }}
            animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0.4, x: -6 }}
            transition={{ delay: ci * 0.08, duration: 0.3 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            {/* Animated dot + line */}
            <motion.div
              animate={hovered ? { width: 24 } : { width: 8 }}
              transition={{ delay: ci * 0.08, duration: 0.3 }}
              style={{
                height: 1,
                background: hovered ? "rgba(74,222,128,0.4)" : "rgba(255,255,255,0.1)",
                borderRadius: 1,
                flexShrink: 0,
              }}
            />
            <motion.div
              animate={hovered ? { scale: 1, background: "rgba(74,222,128,0.6)" } : { scale: 0.8, background: "rgba(255,255,255,0.15)" }}
              transition={{ delay: ci * 0.08 + 0.15, duration: 0.2 }}
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                flexShrink: 0,
              }}
            />
            <div>
              <span
                style={{
                  fontSize: "0.6rem",
                  fontFamily: "var(--font-mono)",
                  color: hovered ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
              >
                {conn.module}
              </span>
              <span
                style={{
                  fontSize: "0.6rem",
                  color: hovered ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.15)",
                  marginLeft: 8,
                  transition: "color 0.2s",
                }}
              >
                {conn.desc}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function UseCasesSection() {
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
            What people actually build.
          </h2>
          <p
            style={{
              fontSize: "0.7rem",
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            Hover to see system connections
          </p>
        </motion.div>

        <div
          className="use-case-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            alignItems: "start",
          }}
        >
          {USE_CASES.map((uc, i) => (
            <UseCaseCard key={uc.type} useCase={uc} index={i} inView={inView} />
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .use-case-grid {
              grid-template-columns: 1fr !important;
              max-width: 480px;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
