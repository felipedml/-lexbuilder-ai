"use client";

/* Primitivas visuais do console, alinhadas ao design system Aletheia. */

/** Cores semânticas auxiliares do console (estáveis em light/dark). */
export const PALETTE = {
  green: "#22C55E",
  red: "#EF4444",
  blue: "#3B82F6",
  indigo: "#6366F1",
  amber: "#F59E0B",
  teal: "#14B8A6",
};

/** Cor de marca (ouro) resolvida via token do design system. */
export const GOLD = "var(--color-brand-orange)";

export function Tag({
  label,
  color,
  small,
}: {
  label: string;
  color: string;
  small?: boolean;
}) {
  return (
    <span
      className="font-mono inline-block whitespace-nowrap rounded-sm"
      style={{
        fontSize: small ? 9 : 10,
        letterSpacing: "0.06em",
        padding: small ? "1px 6px" : "2px 8px",
        border: `1px solid ${color}44`,
        color,
        background: `${color}14`,
      }}
    >
      {label}
    </span>
  );
}

export function Dot({ on, color }: { on?: boolean; color?: string }) {
  const c = color || (on ? PALETTE.green : "var(--color-text-muted)");
  return (
    <span
      className="inline-block flex-shrink-0 rounded-full"
      style={{
        width: 7,
        height: 7,
        background: c,
        boxShadow: on ? `0 0 6px ${c}` : "none",
      }}
    />
  );
}
