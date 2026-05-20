import type { CSSProperties, PropsWithChildren } from "react";

export function SectionShell({
  title,
  eyebrow,
  children,
  dark = false
}: PropsWithChildren<{ title: string; eyebrow: string; dark?: boolean }>) {
  const shellStyle: CSSProperties = dark
    ? {
        borderRadius: 28,
        border: "1px solid rgba(255,255,255,0.08)",
        background: "linear-gradient(180deg, rgba(30,30,30,0.92), rgba(17,17,17,0.98))",
        padding: 24,
        color: "#f9f7f4",
        boxShadow: "0 24px 60px rgba(0,0,0,0.24)"
      }
    : {
        borderRadius: 28,
        border: "1px solid rgba(17,17,17,0.08)",
        background: "rgba(255,255,255,0.92)",
        padding: 24,
        color: "#111111",
        boxShadow: "0 24px 60px rgba(17,17,17,0.06)"
      };

  return (
    <section style={shellStyle}>
      <div style={{ marginBottom: 18 }}>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: dark ? "rgba(255,255,255,0.72)" : "#4b5563",
            fontWeight: 700
          }}
        >
          {eyebrow}
        </p>
        <h2 style={{ margin: "10px 0 0", fontSize: 32, lineHeight: 1.05, fontWeight: 700 }}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export function Pill({
  children,
  tone = "default"
}: PropsWithChildren<{ tone?: "default" | "danger" | "accent" }>) {
  const styles: Record<string, CSSProperties> = {
    default: {
      background: "rgba(17,17,17,0.08)",
      color: "#111111"
    },
    danger: {
      background: "rgba(220,38,38,0.14)",
      color: "#b91c1c"
    },
    accent: {
      background: "rgba(17,17,17,0.12)",
      color: "#111111"
    }
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 999,
        padding: "8px 12px",
        fontSize: 12,
        fontWeight: 700,
        lineHeight: 1,
        ...styles[tone]
      }}
    >
      {children}
    </span>
  );
}
