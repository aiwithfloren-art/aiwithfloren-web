"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1a1a1a",
        padding: "48px 24px",
        marginTop: 80,
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          {/* Wordmark + tagline */}
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 20,
                color: "#fff",
                letterSpacing: "-0.02em",
                marginBottom: 8,
              }}
            >
              AIwith<span style={{ color: "#FF3D9A" }}>Floren</span>
            </div>
            <div style={{ color: "#888", fontSize: 14, maxWidth: 280, lineHeight: 1.6 }}>
              AI implementation studio. We turn repetitive work into AI agents.
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 12 }}>Services</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <FooterLink href="/audit">AI Workflow Audit</FooterLink>
                <FooterLink href="/services">Agent Build</FooterLink>
                <FooterLink href="/services">Embed Retainer</FooterLink>
              </div>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 12 }}>Company</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <FooterLink href="/about">About</FooterLink>
                <FooterLink href="/playbook">Playbook</FooterLink>
                <FooterLink href="https://tiktok.com/@aiwithfloren" target="_blank">TikTok</FooterLink>
                <FooterLink href="https://instagram.com/aiwithfloren" target="_blank">Instagram</FooterLink>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            borderTop: "1px solid #1a1a1a",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ color: "#555", fontSize: 13 }}>
            @aiwithfloren · Built by Floren · 2026
          </div>
          <Link href="/audit" className="btn-pink" style={{ padding: "8px 20px", fontSize: 13 }}>
            Get an Audit →
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
  target,
}: {
  href: string;
  children: React.ReactNode;
  target?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      style={{ color: "#666", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
    >
      {children}
    </Link>
  );
}
