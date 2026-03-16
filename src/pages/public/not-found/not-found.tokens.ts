import type { CSSProperties } from "react";

export const notFoundTokens = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "28px 16px",
    background: "var(--md-sys-color-surface)",
  } as CSSProperties,
  card: {
    width: "100%",
    maxWidth: "820px",
    overflow: "hidden",
    borderRadius: "28px",
    background: "var(--md-sys-color-surface-bright)",
    border: "1px solid var(--md-sys-color-outline-variant)",
  } as CSSProperties,
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  } as CSSProperties,
  left: {
    padding: "32px 24px",
    background:
      "linear-gradient(180deg,color-mix(in srgb,var(--md-sys-color-primary) 18%,var(--md-sys-color-surface-container)),var(--md-sys-color-surface-container))",
  } as CSSProperties,
  code: {
    marginTop: "36px",
    color: "var(--md-sys-color-on-surface)",
    fontSize: "5.5rem",
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: "-0.06em",
  } as CSSProperties,
  badge: {
    display: "inline-flex",
    marginTop: "12px",
    padding: "4px 12px",
    borderRadius: "999px",
    border: "1px solid var(--md-sys-color-outline-variant)",
    background: "var(--md-sys-color-surface-bright)",
    color: "var(--md-sys-color-on-surface-variant)",
    fontSize: "12px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
  } as CSSProperties,
  right: {
    padding: "32px 24px",
  } as CSSProperties,
  title: {
    margin: 0,
    color: "var(--md-sys-color-on-surface)",
    fontSize: "2rem",
    fontWeight: 800,
    letterSpacing: "-0.03em",
  } as CSSProperties,
  description: {
    margin: "14px 0 0",
    color: "var(--md-sys-color-on-surface-variant)",
    fontSize: "15px",
    lineHeight: 1.6,
  } as CSSProperties,
  actions: {
    marginTop: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  } as CSSProperties,
  actionButton: {
    width: "100%",
    borderRadius: "999px",
    border: "1px solid var(--md-sys-color-primary)",
    padding: "12px 16px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  } as CSSProperties,
  actionOutline: {
    background: "transparent",
    color: "var(--md-sys-color-primary)",
  } as CSSProperties,
  actionPrimary: {
    background: "var(--md-sys-color-primary)",
    color: "var(--md-sys-color-on-primary)",
  } as CSSProperties,
} as const;
