"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1a1a1a",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          style={{
            fontWeight: 800,
            fontSize: 18,
            color: "#fff",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          AIwith<span style={{ color: "#FF3D9A" }}>Floren</span>
        </Link>

        {/* Desktop links */}
        <div
          style={{
            display: "flex",
            gap: 32,
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/playbook">Playbook</NavLink>
          <Link href="/audit" className="btn-pink" style={{ padding: "10px 22px", fontSize: 14 }}>
            Get an Audit →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            fontSize: 22,
            display: "none",
          }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            padding: "16px 24px 24px",
            borderTop: "1px solid #1a1a1a",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
          className="show-mobile"
        >
          <MobileLink href="/services" onClick={() => setOpen(false)}>Services</MobileLink>
          <MobileLink href="/about" onClick={() => setOpen(false)}>About</MobileLink>
          <MobileLink href="/playbook" onClick={() => setOpen(false)}>Playbook</MobileLink>
          <Link href="/audit" className="btn-pink" style={{ textAlign: "center" }} onClick={() => setOpen(false)}>
            Get an Audit →
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        color: "#aaa",
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 500,
        transition: "color 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#aaa")}
    >
      {children}
    </Link>
  );
}

function MobileLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{
        color: "#ccc",
        textDecoration: "none",
        fontSize: 16,
        fontWeight: 500,
        padding: "8px 0",
        borderBottom: "1px solid #1a1a1a",
      }}
    >
      {children}
    </Link>
  );
}
