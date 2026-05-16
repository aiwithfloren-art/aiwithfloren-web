import Link from "next/link";

export const metadata = {
  title: "About — AIwithFloren",
  description: "AIwithFloren is an AI implementation studio. Builder-first. No fluff.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: "80px 24px 60px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="pill" style={{ display: "inline-flex", marginBottom: 20 }}>About</div>
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 32,
              lineHeight: 1.1,
            }}
          >
            We exist because
            <br />
            <span style={{ color: "#FF3D9A" }}>the gap is real.</span>
          </h1>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, color: "#888", fontSize: 17, lineHeight: 1.85, maxWidth: 680 }}>
            <p>
              AIwithFloren is an AI implementation studio founded in 2026.
            </p>
            <p>
              We exist because there&apos;s a gap. Every company knows AI can replace boring work.
              Almost none know how to actually do it without burning months on a failed project.
            </p>
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>
              That&apos;s our job.
            </p>
            <p>
              We&apos;re builder-first. Every engagement starts with a one-week audit — concrete,
              scoped, fixed price. If a build makes sense, we ship it in weeks, not quarters.
              We document our work publicly because we believe AI implementation should be
              transparent, not mystified.
            </p>
            <p>
              Founded and led by Floren — engineer, founder, and the face you see on TikTok and
              YouTube. The team behind the scenes is a mix of humans and AI agents (yes, really —
              and we&apos;ll show you how).
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          padding: "48px 24px",
          borderTop: "1px solid #1a1a1a",
          borderBottom: "1px solid #1a1a1a",
          background: "#0d0d0d",
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 32,
          }}
        >
          {[
            { value: "1 week", label: "Audit turnaround" },
            { value: "Rp 5jt", label: "Fixed audit price" },
            { value: "2026", label: "Founded" },
            { value: "Public", label: "All builds documented" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ color: "#FF3D9A", fontSize: 36, fontWeight: 800, marginBottom: 6 }}>{stat.value}</div>
              <div style={{ color: "#666", fontSize: 14 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 20 }}>How we work</div>
          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 40px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#fff",
              marginBottom: 40,
            }}
          >
            Three non-negotiables.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                n: "01",
                title: "Audit first",
                body: "We never start a build without an audit. Scope clarity protects your money and our reputation. Fixed price, one week, concrete output.",
              },
              {
                n: "02",
                title: "Ship fast",
                body: "We target 2–4 week build cycles. Not because we rush — because scoping discipline makes it possible. Months-long projects kill momentum.",
              },
              {
                n: "03",
                title: "Build in public",
                body: "Every build gets documented. On TikTok, YouTube, LinkedIn. Transparency is how we earn trust and how you learn what's actually possible.",
              },
            ].map((p) => (
              <div key={p.n} className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ color: "#FF3D9A", fontWeight: 800, fontSize: 13, letterSpacing: "0.1em" }}>{p.n}</div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20 }}>{p.title}</h3>
                <p style={{ color: "#888", fontSize: 15, lineHeight: 1.75, margin: 0 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder section */}
      <section
        style={{
          padding: "64px 24px",
          background: "#0d0d0d",
          borderTop: "1px solid #1a1a1a",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>The founder</div>
          <h2 style={{ color: "#fff", fontWeight: 800, fontSize: 32, marginBottom: 16 }}>Floren</h2>
          <p style={{ color: "#888", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
            Engineer, founder, and the face on TikTok and YouTube. Floren started AIwithFloren
            to prove that AI implementation doesn&apos;t need to be slow, expensive, or mystified.
            Every build is documented publicly. Every mistake is shared.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://tiktok.com/@aiwithfloren"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ fontSize: 13, padding: "10px 20px" }}
            >
              TikTok @aiwithfloren
            </a>
            <a
              href="https://instagram.com/aiwithfloren"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ fontSize: 13, padding: "10px 20px" }}
            >
              Instagram @aiwithfloren
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ color: "#fff", fontWeight: 800, fontSize: 36, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Want to work with us?
          </h2>
          <p style={{ color: "#888", fontSize: 16, marginBottom: 32 }}>
            Start with an audit. One week. Fixed price. Clear output.
          </p>
          <Link href="/audit" className="btn-pink" style={{ fontSize: 16, padding: "15px 32px" }}>
            Get an AI Workflow Audit → Rp 5jt
          </Link>
        </div>
      </section>
    </>
  );
}
