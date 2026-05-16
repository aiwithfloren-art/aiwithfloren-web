import Link from "next/link";

export const metadata = {
  title: "Services — AIwithFloren",
  description: "AI Workflow Audit, Agent Build, and Embed Retainer — fixed prices, real output.",
};

const cards = [
  {
    tag: "Audit",
    title: "AI Workflow Audit",
    price: "Rp 5jt",
    duration: "1 week · Fixed price",
    body: "We map your team's workflows, find the 3–5 highest-ROI tasks AI can take over, and give you a clear build plan. No fluff, no buzzwords.",
    includes: [
      "Workflow mapping session (1–2 hrs)",
      "AI opportunity scorecard",
      "Prioritized build plan (3–5 tasks)",
      "Tech stack recommendation",
      "Final debrief call",
    ],
    cta: "Start an audit",
    href: "/audit",
    highlight: true,
  },
  {
    tag: "Build",
    title: "Agent Build",
    price: "Rp 15–40jt",
    duration: "2–4 weeks",
    body: "We ship 1–2 working AI agents tailored to your workflow. Live in your tools (Slack, email, CRM, internal docs). Your team trained to operate them.",
    includes: [
      "1–2 custom AI agents built & deployed",
      "Integration with your existing tools",
      "Team training session",
      "Handover documentation",
      "2-week post-launch support",
    ],
    cta: "Talk about a build",
    href: "/audit",
    highlight: false,
  },
  {
    tag: "Embed",
    title: "Embed Retainer",
    price: "From Rp 5jt/month",
    duration: "Monthly · Cancel anytime",
    body: "We keep your agents alive — fix breakage, ship improvements, train new team members. Like having an AI engineer on call.",
    includes: [
      "Ongoing agent maintenance",
      "Monthly improvement sprints",
      "New team member onboarding",
      "Priority support",
      "Monthly usage review call",
    ],
    cta: "Talk to us",
    href: "/audit",
    highlight: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: "80px 24px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div className="pill" style={{ display: "inline-flex", marginBottom: 20 }}>Services</div>
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 20,
            }}
          >
            Three ways to work
            <br />
            <span style={{ color: "#FF3D9A" }}>with us.</span>
          </h1>
          <p style={{ color: "#888", fontSize: 18, maxWidth: 520, margin: "0 auto" }}>
            Every engagement starts with an audit. No fluff, no lock-in.
            Clear scope, fixed price, real output.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section style={{ padding: "20px 24px 80px" }}>
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 28,
          }}
        >
          {cards.map((card) => (
            <div
              key={card.tag}
              style={{
                background: card.highlight ? "#130a0e" : "#111",
                border: `1px solid ${card.highlight ? "#FF3D9A55" : "#1a1a1a"}`,
                borderRadius: 20,
                padding: 36,
                display: "flex",
                flexDirection: "column",
                gap: 20,
                position: "relative",
              }}
            >
              {card.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: -1,
                    left: 32,
                    right: 32,
                    height: 2,
                    background: "#FF3D9A",
                  }}
                />
              )}

              <span className={card.highlight ? "pill-pink" : "pill"} style={{ alignSelf: "flex-start" }}>
                {card.tag}
              </span>

              <div>
                <h2 style={{ color: "#fff", fontWeight: 800, fontSize: 24, marginBottom: 6 }}>{card.title}</h2>
                <div style={{ color: "#FF3D9A", fontWeight: 700, fontSize: 22, marginBottom: 4 }}>{card.price}</div>
                <div style={{ color: "#555", fontSize: 13 }}>{card.duration}</div>
              </div>

              <p style={{ color: "#888", fontSize: 15, lineHeight: 1.75 }}>{card.body}</p>

              <div>
                <div style={{ color: "#444", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                  What&apos;s included
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {card.includes.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: "#bbb" }}>
                      <span style={{ color: "#FF3D9A", marginTop: 2, flexShrink: 0 }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={card.href}
                className={card.highlight ? "btn-pink" : "btn-ghost"}
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                {card.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ strip */}
      <section
        style={{
          padding: "64px 24px",
          borderTop: "1px solid #1a1a1a",
          background: "#0d0d0d",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 24 }}>Common questions</div>
          {[
            {
              q: "Do I need to do the audit before a build?",
              a: "Strongly recommended. The audit gives both sides clarity — exact scope, expected ROI, and no surprises. It also de-risks the build significantly.",
            },
            {
              q: "What tools do you build with?",
              a: "Whatever fits your stack. We commonly use n8n, LangChain, OpenAI, Anthropic, Zapier, and custom Python. We match the tool to the job, not the other way.",
            },
            {
              q: "Can I start with the Embed without doing a build?",
              a: "The Embed retainer is designed for post-build maintenance. If you have existing AI systems you want us to maintain, reach out — we can talk.",
            },
          ].map((item) => (
            <div
              key={item.q}
              style={{
                borderBottom: "1px solid #1a1a1a",
                padding: "28px 0",
              }}
            >
              <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 16, marginBottom: 10 }}>{item.q}</h3>
              <p style={{ color: "#888", fontSize: 15, lineHeight: 1.7, margin: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
