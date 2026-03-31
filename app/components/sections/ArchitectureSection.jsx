"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const MODULES = ["CRM", "Projects", "Payments", "Messaging", "Automations"];
const APPS = [
  { name: "Doc Tracker", connects: [0, 3] },
  { name: "Approval Board", connects: [1, 3] },
  { name: "Dashboard", connects: [1, 2] },
];
const CLIENTS = ["Sarah C.", "Marcus R.", "Apex D."];

export function ArchitectureSection() {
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
            One system. Shared context. Every app.
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.45)",
              maxWidth: 560,
            }}
          >
            When you generate an app, it starts with your client list, project structure, payment data, and permission model.
          </p>
        </motion.div>

        {/* Architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            background: "#141416",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "48px 40px",
            maxWidth: 800,
          }}
        >
          {/* Generated Apps layer */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontSize: "0.55rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: 12,
              }}
            >
              Generated Apps
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {APPS.map((app, i) => (
                <motion.div
                  key={app.name}
                  initial={{ opacity: 0, y: -8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    padding: "10px 20px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  {app.name}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Connection lines */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "8px 0",
            }}
          >
            <div style={{ display: "flex", gap: 4 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 0.3 } : {}}
                  transition={{ delay: 0.6 + i * 0.05, duration: 0.3 }}
                  style={{
                    width: 1,
                    height: 20,
                    background: "rgba(255,255,255,0.15)",
                    margin: "0 10px",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Platform layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10,
              padding: "20px 24px",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                fontSize: "0.55rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: 14,
              }}
            >
              Assembly Platform
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {MODULES.map((mod, i) => (
                <motion.div
                  key={mod}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.3 }}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: 6,
                    padding: "8px 16px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "rgba(255,255,255,0.55)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {mod}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Connection lines */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "8px 0",
            }}
          >
            <div style={{ display: "flex", gap: 4 }}>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 0.3 } : {}}
                  transition={{ delay: 0.8 + i * 0.05, duration: 0.3 }}
                  style={{
                    width: 1,
                    height: 20,
                    background: "rgba(255,255,255,0.15)",
                    margin: "0 16px",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Client Portal layer */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.4 }}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 10,
              padding: "16px 24px",
            }}
          >
            <div
              style={{
                fontSize: "0.55rem",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: 10,
              }}
            >
              Client Portal
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {CLIENTS.map((client, i) => (
                <div
                  key={client}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: `rgba(255,255,255,${0.06 + i * 0.02})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.55rem",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {client[0]}
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
