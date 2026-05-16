export const metadata = {
  title: "AI Workflow Audit — AIwithFloren",
  description: "Get an AI Workflow Audit for Rp 5jt. We map your workflows, find AI opportunities, and give you a clear build plan in one week.",
};

export default function AuditPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: "80px 24px 60px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="pill-pink" style={{ display: "inline-flex", marginBottom: 20 }}>
            Rp 5jt · 1 week · Fixed price
          </div>
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 24,
              lineHeight: 1.1,
            }}
          >
            AI Workflow Audit
          </h1>
          <p style={{ color: "#888", fontSize: 18, lineHeight: 1.8, marginBottom: 12 }}>
            We map your team&apos;s workflows, find the 3–5 highest-ROI tasks AI can take over,
            and give you a clear build plan. No fluff, no buzzwords.
          </p>
          <p style={{ color: "#666", fontSize: 15, lineHeight: 1.7 }}>
            No commitment to build after. You get the audit report regardless — and it&apos;s
            useful even if you build it yourself or use another team.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section
        style={{
          padding: "48px 24px 64px",
          borderTop: "1px solid #1a1a1a",
          background: "#0d0d0d",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 20 }}>What&apos;s included</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { title: "Workflow mapping session", desc: "1–2 hour call to understand your team's actual daily tasks. We identify manual, repetitive, or error-prone steps." },
              { title: "AI opportunity scorecard", desc: "We score each workflow by ROI, effort to automate, and business risk. Ranked, not just listed." },
              { title: "Prioritized build plan", desc: "3–5 concrete automation tasks, ordered by impact. Each with tech approach, estimated timeline, and expected result." },
              { title: "Tech stack recommendation", desc: "We match the right tools to your workflow (n8n, LangChain, Zapier, custom, etc) — not the trendy ones." },
              { title: "Final debrief call", desc: "Walk through the report together. We answer every question. You leave with clarity." },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#111",
                  border: "1px solid #1a1a1a",
                  borderRadius: 14,
                  padding: "20px 24px",
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "#FF3D9A", fontWeight: 700, fontSize: 18, flexShrink: 0, marginTop: 2 }}>✓</span>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.title}</div>
                  <div style={{ color: "#777", fontSize: 14, lineHeight: 1.65 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form section */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>Book your audit</div>
          <h2
            style={{
              color: "#fff",
              fontWeight: 800,
              fontSize: 32,
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            Let&apos;s start.
          </h2>
          <p style={{ color: "#888", fontSize: 15, marginBottom: 36 }}>
            Fill in your details below. We&apos;ll reply within 24 hours to confirm and schedule the kickoff session.
          </p>

          {/* Simple HTML form — replace with Tally embed when ready */}
          <AuditForm />
        </div>
      </section>
    </>
  );
}

function AuditForm() {
  return (
    <div
      style={{
        background: "#111",
        border: "1px solid #1a1a1a",
        borderRadius: 20,
        padding: "36px 32px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Tally.so embed placeholder */}
      <div
        style={{
          background: "#0d0d0d",
          border: "1px dashed #2a2a2a",
          borderRadius: 12,
          padding: "48px 24px",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        <div style={{ color: "#FF3D9A", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
          TALLY FORM EMBED
        </div>
        <div style={{ color: "#555", fontSize: 13, lineHeight: 1.7 }}>
          Replace this block with your Tally.so embed code.
          <br />
          Go to tally.so → Create form → Share → Embed → Copy iframe code.
          <br />
          Paste it here in <code style={{ color: "#888" }}>app/audit/page.tsx</code>
        </div>
      </div>

      {/* Fallback static form */}
      <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 20 }}>
        <div style={{ color: "#666", fontSize: 12, marginBottom: 16, textAlign: "center" }}>
          Or email us directly:
        </div>
        <a
          href="mailto:pramonolab@gmail.com?subject=AI Workflow Audit Request&body=Hi, I'd like to book an AI Workflow Audit.%0A%0ACompany:%0ATeam size:%0AMain workflows to audit:%0A"
          className="btn-pink"
          style={{ display: "flex", justifyContent: "center", textAlign: "center" }}
        >
          Email us to book → Rp 5jt
        </a>
      </div>
    </div>
  );
}
