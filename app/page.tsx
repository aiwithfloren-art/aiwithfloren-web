import Link from "next/link";

const S = {
  wrap: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "0 24px",
  } as React.CSSProperties,
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        style={{
          padding: "100px 24px 80px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 300,
            background: "radial-gradient(ellipse, rgba(255,61,154,0.15) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ ...S.wrap, position: "relative" }}>
          <div className="pill" style={{ marginBottom: 24, display: "inline-flex" }}>
            AI Implementation Studio · Jakarta
          </div>

          <h1
            style={{
              fontSize: "clamp(48px, 7vw, 80px)",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 24,
            }}
          >
            We turn repetitive work
            <br />
            <span style={{ color: "#FF3D9A" }}>into AI agents.</span>
          </h1>

          <p
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "#888",
              maxWidth: 580,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            AIwithFloren is an AI implementation studio. We audit your workflow,
            build the agent, train your team — in weeks, not quarters.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/audit" className="btn-pink">
              Get an AI Workflow Audit → Rp 5jt
            </Link>
            <Link href="#builds" className="btn-ghost">
              See our builds
            </Link>
          </div>

          {/* Trust strip */}
          <div
            style={{
              marginTop: 56,
              paddingTop: 32,
              borderTop: "1px solid #1a1a1a",
              color: "#555",
              fontSize: 13,
              letterSpacing: "0.04em",
            }}
          >
            Trusted by founders building with AI · Featured builds shipped in 7 days
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "80px 24px" }}>
        <div style={S.wrap}>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <div className="section-label" style={{ marginBottom: 12 }}>What we do</div>
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Three ways to work with us
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            <ServiceCard
              tag="Audit"
              title="AI Workflow Audit"
              price="Rp 5jt · 1 week"
              body="We map your team's workflows, find the 3–5 highest-ROI tasks AI can take over, and give you a clear build plan. No fluff, no buzzwords."
              cta="Start an audit"
              href="/audit"
              highlight
            />
            <ServiceCard
              tag="Build"
              title="Agent Build"
              price="Rp 15–40jt · 2–4 weeks"
              body="We ship 1–2 working AI agents tailored to your workflow. Live in your tools (Slack, email, CRM, internal docs). Your team trained to operate them."
              cta="See sample builds"
              href="#builds"
            />
            <ServiceCard
              tag="Embed"
              title="Embed Retainer"
              price="From Rp 5jt/month"
              body="We keep your agents alive — fix breakage, ship improvements, train new team members. Like having an AI engineer on call."
              cta="Talk to us"
              href="/audit"
            />
          </div>
        </div>
      </section>

      {/* BUILDS PLACEHOLDER */}
      <section id="builds" style={{ padding: "80px 24px" }}>
        <div style={S.wrap}>
          <div style={{ marginBottom: 48 }}>
            <div className="section-label" style={{ marginBottom: 12 }}>Builds</div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#fff",
                marginBottom: 12,
              }}
            >
              Real builds, shipped publicly
            </h2>
            <p style={{ color: "#666", fontSize: 16, maxWidth: 480 }}>
              We document every build. Case studies dropping in the next 14 days.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  background: "#111",
                  border: "1px dashed #2a2a2a",
                  borderRadius: 16,
                  padding: 32,
                  minHeight: 160,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#333",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Build #{i} — dropping soon
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section
        style={{
          padding: "80px 24px",
          background: "#0d0d0d",
          borderTop: "1px solid #1a1a1a",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <div
          style={{
            ...S.wrap,
            display: "flex",
            gap: 64,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 340px" }}>
            <div className="section-label" style={{ marginBottom: 16 }}>Who we are</div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#fff",
                marginBottom: 20,
                lineHeight: 1.2,
              }}
            >
              Builder-first.
              <br />
              No fluff, no quarters.
            </h2>
            <p style={{ color: "#888", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              AIwithFloren is an AI implementation studio founded in 2026. We exist
              because there&apos;s a gap — every company knows AI can replace boring work,
              almost none know how to actually do it.
            </p>
            <Link href="/about" className="btn-ghost">
              Read our story
            </Link>
          </div>

          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Avg build time", value: "2–4 weeks" },
              { label: "Audit price (fixed)", value: "Rp 5jt" },
              { label: "Build docs public", value: "Yes, always" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "#111",
                  border: "1px solid #1a1a1a",
                  borderRadius: 12,
                  padding: "20px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ color: "#666", fontSize: 14 }}>{item.label}</span>
                <span style={{ color: "#FF3D9A", fontWeight: 700, fontSize: 18 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={S.wrap}>
          <div className="section-label" style={{ marginBottom: 16 }}>Start here</div>
          <h2
            style={{
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: 16,
            }}
          >
            Not sure where to start?
          </h2>
          <p style={{ color: "#888", fontSize: 18, marginBottom: 36, maxWidth: 460, margin: "0 auto 36px" }}>
            Book a one-week AI Workflow Audit. Fixed price. Clear output. No commitment to build.
          </p>
          <Link href="/audit" className="btn-pink" style={{ fontSize: 17, padding: "16px 36px" }}>
            Get an AI Workflow Audit → Rp 5jt
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  tag,
  title,
  price,
  body,
  cta,
  href,
  highlight,
}: {
  tag: string;
  title: string;
  price: string;
  body: string;
  cta: string;
  href: string;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        background: highlight ? "#130a0e" : "#111",
        border: `1px solid ${highlight ? "#FF3D9A44" : "#1a1a1a"}`,
        borderRadius: 16,
        padding: 32,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        position: "relative",
      }}
    >
      {highlight && (
        <div
          style={{
            position: "absolute",
            top: -1,
            left: 24,
            right: 24,
            height: 2,
            background: "#FF3D9A",
            borderRadius: "0 0 2px 2px",
          }}
        />
      )}
      <span className={highlight ? "pill-pink" : "pill"} style={{ alignSelf: "flex-start" }}>
        {tag}
      </span>
      <div>
        <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{title}</h3>
        <div style={{ color: "#FF3D9A", fontWeight: 600, fontSize: 14 }}>{price}</div>
      </div>
      <p style={{ color: "#888", fontSize: 15, lineHeight: 1.7, flexGrow: 1 }}>{body}</p>
      <Link href={href} className={highlight ? "btn-pink" : "btn-ghost"} style={{ alignSelf: "flex-start" }}>
        {cta} →
      </Link>
    </div>
  );
}
