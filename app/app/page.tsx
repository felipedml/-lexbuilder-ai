"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MODULES, LLM_STATUS } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";
import AmbientCanvas from "@/components/AmbientCanvas";
import { Tag, Dot, PALETTE, GOLD } from "@/components/console/ui";
import AtelieView from "@/components/console/AtelieView";
import RadarView from "@/components/console/RadarView";

export default function ConsolePage() {
  const [mod, setMod] = useState("atelie");
  const cur = MODULES.find((m) => m.id === mod);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden">
      <AmbientCanvas />

      {/* Topbar */}
      <div className="flex h-[52px] flex-shrink-0 items-center justify-between gap-5 border-b border-[var(--color-border)] bg-[var(--color-brand-light)]/70 px-5 backdrop-blur-xl">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-brand-orange)]"
        >
          <ArrowLeft size={14} />
          <span className="font-mono text-[13px] tracking-[0.3em] text-[var(--color-brand-orange)]">ALETHEIA</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3.5 md:flex">
            {LLM_STATUS.map((l) => (
              <div key={l} className="flex items-center gap-1.5">
                <Dot on />
                <span className="font-mono text-[10px] text-[var(--color-text-muted)]">{l}</span>
              </div>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="flex w-[220px] flex-shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-brand-light)]/40">
          <div className="hide-scrollbar flex-1 overflow-y-auto p-2">
            {MODULES.map((m) => {
              const active = mod === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMod(m.id)}
                  className="mb-0.5 flex w-full flex-col items-start rounded-lg px-2.5 py-2.5 transition-colors"
                  style={{
                    background: active ? "var(--color-shadow-accent)" : "transparent",
                    borderLeft: `2px solid ${active ? GOLD : "transparent"}`,
                  }}
                >
                  <div className="flex w-full items-center gap-2">
                    <span className="text-sm">{m.icon}</span>
                    <span
                      className="text-[12px]"
                      style={{
                        color: active ? GOLD : "var(--color-text-muted)",
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {m.label}
                    </span>
                  </div>
                  {active && (
                    <div className="font-mono mt-1 pl-[22px] text-[9px] tracking-[0.04em] text-[var(--color-text-muted)]">
                      {m.llm}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="m-2.5 rounded-lg p-3" style={{ background: "var(--color-shadow-accent)", border: "1px solid rgba(180,134,31,0.3)" }}>
            <div className="font-mono text-[10px] tracking-[0.1em]" style={{ color: GOLD }}>
              PLANO BANCA
            </div>
            <div className="mt-1 text-[11px] text-[var(--color-text-muted)]">
              10 módulos · 4 LLMs · R$8.000/mês
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-auto p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-xl">{cur?.icon}</span>
            <h2 className="font-heading m-0 text-[22px] font-semibold">{cur?.label}</h2>
            <Tag label={cur?.llm || ""} color={PALETTE.indigo} small />
          </div>

          {mod === "atelie" && <AtelieView />}
          {mod === "radar" && <RadarView />}
          {mod !== "atelie" && mod !== "radar" && (
            <div className="px-5 py-16 text-center">
              <div className="mb-3.5 text-4xl">{cur?.icon}</div>
              <div className="font-heading mb-2 text-[18px] font-semibold">{cur?.label}</div>
              <p className="mx-auto max-w-[340px] text-[12px] leading-[1.7] text-[var(--color-text-muted)]">
                Módulo ativo. Clique em <strong className="text-[var(--color-text-body)]">Ateliê de Peças</strong> ou{" "}
                <strong className="text-[var(--color-text-body)]">Radar de Partes</strong> para ver os módulos
                expandidos desta sessão.
              </p>
              <div className="mt-3.5 flex justify-center">
                <Tag label={cur?.llm || ""} color={PALETTE.indigo} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
