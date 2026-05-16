export const metadata = {
  title: "AI Agent Playbook — AIwithFloren",
  description: "Get the AI Agent Playbook for Rp 350k. A practical guide to building your first AI agent without wasting months.",
};

export default function PlaybookPage() {
  const LYNK_URL = "https://lynk.id/aiwithfloren"; // TODO: replace with real Lynk.id product URL

  return (
    <>
      {/* Hero */}
      <section
        style={{
          padding: "80px 24px 60px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 500,
            height: 250,
            background: "radial-gradient(ellipse, rgba(255,61,154,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 720, margin: "0 auto", position: "relative" }}>
          <div className="pill-pink" style={{ display: "inline-flex", marginBottom: 20 }}>
            Rp 350k · Digital product
          </div>
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 68px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 24,
              lineHeight: 1.1,
            }}
          >
            AI Agent Playbook
          </h1>
          <p
            style={{
              color: "#888",
              fontSize: 19,
              lineHeight: 1.8,
              marginBottom: 40,
              maxWidth: 560,
              margin: "0 auto 40px",
            }}
          >
            The practical guide to building your first AI agent — without wasting months
            figuring out what tools to use, what to automate, or how to scope it.
          </p>
          <a
            href={LYNK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pink"
            style={{ fontSize: 17, padding: "16px 36px" }}
          >
            Pre-order → Rp 350k
          </a>
          <div style={{ color: "#555", fontSize: 13, marginTop: 16 }}>
            Available on Lynk.id · Instant download after payment
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section
        style={{
          padding: "64px 24px",
          borderTop: "1px solid #1a1a1a",
          background: "#0d0d0d",
        }}
      >
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 20 }}>What&apos;s inside</div>
          <h2
            style={{
              color: "#fff",
              fontWeight: 800,
              fontSize: 32,
              letterSpacing: "-0.02em",
              marginBottom: 36,
            }}
          >
            Practical, not theoretical.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {[
              { n: "01", title: "How to find the right task to automate", desc: "The exact framework we use in every audit to rank automation opportunities by ROI." },
              { n: "02", title: "Picking the right tools", desc: "n8n vs Zapier vs LangChain vs custom — when to use what, and how to avoid over-engineering." },
              { n: "03", title: "Building your first agent", desc: "Step-by-step for a real workflow: from blank canvas to deployed agent in your existing tools." },
              { n: "04", title: "Making it last", desc: "How to maintain, debug, and improve agents over time. What breaks and why. How to train your team." },
            ].map((item) => (
              <div key={item.n} className="card" style={{ gap: 12, display: "flex", flexDirection: "column" }}>
                <div style={{ color: "#FF3D9A", fontWeight: 800, fontSize: 12, letterSpacing: "0.1em" }}>{item.n}</div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 17, lineHeight: 1.4 }}>{item.title}</h3>
                <p style={{ color: "#888", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 20 }}>Who it&apos;s for</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {[
              "Founders who want to automate ops before hiring",
              "Marketing teams running repetitive workflows",
              "Developers who want to ship AI features fast",
              "Anyone who's said 'I should automate this'",
            ].map((item) => (
              <div
                key={item}
                style={{
                  background: "#111",
                  border: "1px solid #1a1a1a",
                  borderRadius: 12,
                  padding: "18px 20px",
                  color: "#ccc",
                  fontSize: 15,
                  lineHeight: 1.6,
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "#FF3D9A", flexShrink: 0 }}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "72px 24px",
          background: "#0d0d0d",
          borderTop: "1px solid #1a1a1a",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <h2
            style={{
              color: "#fff",
              fontWeight: 800,
              fontSize: 36,
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            Ready to build your first agent?
          </h2>
          <p style={{ color: "#888", fontSize: 16, marginBottom: 32 }}>
            Pre-order the Playbook for Rp 350k. Instant download after payment.
          </p>
          <a
            href={LYNK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pink"
            style={{ fontSize: 17, padding: "16px 36px" }}
          >
            Pre-order → Rp 350k
          </a>
          <div style={{ color: "#444", fontSize: 13, marginTop: 20 }}>
            Or work with us directly —{" "}
            <a href="/audit" style={{ color: "#FF3D9A", textDecoration: "none" }}>
              get an AI Workflow Audit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
