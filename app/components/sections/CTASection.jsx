"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      style={{
        padding: "120px 1.5rem",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 16,
              lineHeight: 1.15,
            }}
          >
            Describe your first app.
            <br />
            The platform is already waiting.
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.45)",
              marginBottom: 36,
              maxWidth: 460,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Start with the client system. Generate the tools you need. Ship to your portal.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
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
                padding: "0.8rem 2.5rem",
                borderRadius: "9999px",
                textDecoration: "none",
                transition: "all 0.2s ease",
                display: "inline-flex",
                alignItems: "center",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fff";
                e.currentTarget.style.boxShadow =
                  "0 0 24px rgba(214, 249, 144, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(255, 255, 255, 0.9)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Start building
            </a>
            <a
              href="https://assembly.com/blog/introducing-assembly-2-0"
              target="_blank"
              rel="noopener"
              style={{
                fontFamily: "'PP Mori', var(--font-sans)",
                fontWeight: 400,
                fontSize: "0.85rem",
                color: "rgba(255, 255, 255, 0.5)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.5)";
              }}
            >
              Learn more about Assembly 2.0
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
