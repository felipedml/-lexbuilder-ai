"use client";

import { useState } from "react";
import { MOCK_PROCESSOS, type Vinculo } from "@/lib/data";
import { Tag, PALETTE, GOLD } from "./ui";

const VINC_COLOR: Record<Vinculo, string> = {
  PARTE: PALETTE.red,
  ADVOGADO: PALETTE.blue,
  TERCEIRO: PALETTE.amber,
};

const CADASTRAL_FIELDS: [string, string][] = [
  ["Natureza Jurídica", "Sociedade Empresária Limitada"],
  ["Data de Abertura", "15/03/2012"],
  ["Porte", "Empresa de Pequeno Porte (EPP)"],
  ["Capital Social", "R$ 250.000,00"],
  ["CNAE Principal", "4712100 — Comércio varejista"],
  ["Situação Especial", "Nenhuma"],
];

const QSA = [
  { nome: "João da Silva", cpf: "123.456.***-**", qual: "Sócio-administrador", desde: "15/03/2012" },
  { nome: "Maria Santos", cpf: "987.654.***-**", qual: "Sócia", desde: "01/06/2018" },
];

export default function RadarView() {
  const [query, setQuery] = useState("");
  const [polos, setPolos] = useState({ parte: true, advogado: true, terceiro: true });
  const [ran, setRan] = useState(false);
  const [activePanel, setActivePanel] = useState<"cadastral" | "judicial" | "processos">("cadastral");

  const togglePolo = (k: keyof typeof polos) => setPolos((p) => ({ ...p, [k]: !p[k] }));

  const tabs: [typeof activePanel, string][] = [
    ["cadastral", "📋 Cadastral RF"],
    ["judicial", "⚖️ Perfil Judicial"],
    ["processos", "📁 Processos (5)"],
  ];

  return (
    <div>
      {/* Busca */}
      <div className="mb-4">
        <div className="mb-2.5 flex gap-2.5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setRan(true)}
            placeholder="CPF, CNPJ, Nome completo ou OAB..."
            className="field flex-1"
          />
          <button
            onClick={() => setRan(true)}
            className="btn-primary font-mono text-[11px] tracking-[0.12em]"
          >
            CONSULTAR
          </button>
        </div>

        {/* Filtros de vínculo */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-mono">BUSCAR COMO:</span>
          {(
            [
              ["parte", "PARTE", "Autor/Réu", PALETTE.red],
              ["advogado", "ADVOGADO", "Patrono", PALETTE.blue],
              ["terceiro", "TERCEIRO", "Interveniente", PALETTE.amber],
            ] as [keyof typeof polos, string, string, string][]
          ).map(([k, label, sub, color]) => {
            const on = polos[k];
            return (
              <button
                key={k}
                onClick={() => togglePolo(k)}
                className="font-mono rounded-md px-3 py-1.5 text-[10px] transition-colors"
                style={{
                  background: on ? `${color}18` : "var(--color-surface)",
                  border: `1px solid ${on ? `${color}44` : "var(--color-border)"}`,
                  color: on ? color : "var(--color-text-muted)",
                }}
              >
                {on ? "✓" : "○"} {label} <span className="text-[9px] opacity-60">({sub})</span>
              </button>
            );
          })}
        </div>
      </div>

      {ran ? (
        <div>
          {/* Abas */}
          <div className="flex gap-0.5">
            {tabs.map(([id, label]) => {
              const on = activePanel === id;
              return (
                <button
                  key={id}
                  onClick={() => setActivePanel(id)}
                  className="font-mono rounded-t-md px-4 py-2 text-[11px] tracking-[0.06em] transition-colors"
                  style={{
                    background: on ? "var(--color-shadow-accent)" : "var(--color-surface)",
                    border: `1px solid ${on ? "rgba(180,134,31,0.45)" : "var(--color-border)"}`,
                    borderBottom: "none",
                    color: on ? GOLD : "var(--color-text-muted)",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* PAINEL CADASTRAL */}
          {activePanel === "cadastral" && (
            <div className="glass-panel rounded-b-lg rounded-tr-lg p-5">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="grid h-12 w-12 place-items-center rounded-full text-xl"
                  style={{ background: `${PALETTE.green}20`, border: `2px solid ${PALETTE.green}` }}
                >
                  🏢
                </div>
                <div>
                  <div className="text-[16px] font-bold">EMPRESA XYZ COMÉRCIO LTDA</div>
                  <div className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                    CNPJ: 12.345.678/0001-90
                  </div>
                </div>
                <div className="ml-auto">
                  <div
                    className="rounded px-3.5 py-1.5"
                    style={{ background: `${PALETTE.green}15`, border: `1px solid ${PALETTE.green}44` }}
                  >
                    <span className="font-mono text-[11px] tracking-[0.08em]" style={{ color: PALETTE.green }}>
                      ATIVA ✓
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4 grid gap-3 sm:grid-cols-2">
                {CADASTRAL_FIELDS.map(([k, v]) => (
                  <div key={k} className="rounded-md p-3" style={{ background: "var(--color-shadow-accent)" }}>
                    <div className="label-mono mb-0.5">{k}</div>
                    <div className="text-[12px]">{v}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg p-3.5" style={{ background: "var(--color-shadow-accent)" }}>
                <div className="label-mono mb-2.5">QUADRO SOCIETÁRIO (QSA)</div>
                {QSA.map((s, i) => (
                  <div
                    key={s.nome}
                    className="flex items-center gap-3 py-2"
                    style={{ borderBottom: i === 0 ? "1px solid var(--color-border)" : "none" }}
                  >
                    <div
                      className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full text-sm"
                      style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}
                    >
                      👤
                    </div>
                    <div className="flex-1">
                      <div className="text-[12px] font-semibold">{s.nome}</div>
                      <div className="text-[10px] text-[var(--color-text-muted)]">
                        CPF: {s.cpf} · {s.qual} · desde {s.desde}
                      </div>
                    </div>
                    <button
                      className="font-mono rounded px-2.5 py-1 text-[9px] transition-opacity hover:opacity-80"
                      style={{ background: `${PALETTE.blue}15`, border: `1px solid ${PALETTE.blue}33`, color: PALETTE.blue }}
                    >
                      PESQUISAR CPF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAINEL JUDICIAL */}
          {activePanel === "judicial" && (
            <div className="glass-panel rounded-b-lg rounded-tr-lg p-5">
              <div className="mb-5 flex items-center gap-3.5">
                <div
                  className="grid h-14 w-14 place-items-center rounded-full text-2xl"
                  style={{ background: `${PALETTE.red}20`, border: `2px solid ${PALETTE.red}` }}
                >
                  ⚠
                </div>
                <div>
                  <div className="text-[16px] font-bold">
                    Score de Risco: <span style={{ color: PALETTE.red }}>ALTO</span>
                  </div>
                  <div className="text-[11px] text-[var(--color-text-muted)]">
                    74/100 · 1 execução fiscal ativa
                  </div>
                </div>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: "Total processos", val: "5", color: PALETTE.blue },
                  { label: "Como parte", val: "3", color: PALETTE.red },
                  { label: "Como advogado", val: "1", color: PALETTE.blue },
                  { label: "Como terceiro", val: "1", color: PALETTE.amber },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-lg p-3"
                    style={{ background: "var(--color-shadow-accent)", border: "1px solid var(--color-border)" }}
                  >
                    <div className="font-heading text-[20px] font-bold" style={{ color: s.color }}>
                      {s.val}
                    </div>
                    <div className="text-[10px] text-[var(--color-text-muted)]">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg p-3.5" style={{ background: `${PALETTE.red}10`, border: `1px solid ${PALETTE.red}33` }}>
                <div className="mb-1 text-[11px] font-bold" style={{ color: PALETTE.red }}>
                  ⚠ Execução Fiscal Ativa — TRF3
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  Processo 0009876-54.2021.4.03.6100 · Valor: R$142.000 · Em andamento há 4 anos e 5 meses
                </div>
              </div>
            </div>
          )}

          {/* PAINEL PROCESSOS */}
          {activePanel === "processos" && (
            <div className="glass-panel overflow-hidden rounded-b-lg rounded-tr-lg">
              {MOCK_PROCESSOS.filter(
                (p) =>
                  (p.vinculo === "PARTE" && polos.parte) ||
                  (p.vinculo === "ADVOGADO" && polos.advogado) ||
                  (p.vinculo === "TERCEIRO" && polos.terceiro)
              ).map((p, i, arr) => (
                <div
                  key={p.cnj}
                  className="px-4 py-3.5"
                  style={{ borderBottom: i < arr.length - 1 ? "1px solid var(--color-border)" : "none" }}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <Tag label={p.vinculo} color={VINC_COLOR[p.vinculo]} small />
                    <Tag label={p.tribunal} color={PALETTE.indigo} small />
                    <span className="font-mono text-[10px] text-[var(--color-text-muted)]">{p.cnj}</span>
                    <span
                      className="ml-auto text-[10px]"
                      style={{ color: p.status.includes("⚠") ? PALETTE.red : "var(--color-text-muted)" }}
                    >
                      {p.status}
                    </span>
                  </div>
                  <div className="mb-0.5 text-[13px] font-semibold">{p.tipo}</div>
                  <div className="flex gap-3 text-[11px] text-[var(--color-text-muted)]">
                    <span>Polo: {p.polo}</span>
                    <span>Valor: {p.valor}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Export */}
          <div className="mt-3 flex gap-2">
            <button
              className="font-mono flex-1 rounded-md py-2.5 text-[10px] transition-opacity hover:opacity-80"
              style={{ background: "var(--color-shadow-accent)", border: "1px solid rgba(180,134,31,0.3)", color: GOLD }}
            >
              EXPORTAR RELATÓRIO DE DUE DILIGENCE (PDF)
            </button>
            <button className="font-mono rounded-md border border-[var(--color-border)] px-3.5 py-2.5 text-[10px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-body)]">
              ADICIONAR AO SENTINEL
            </button>
          </div>
        </div>
      ) : (
        <div className="px-5 py-12 text-center text-[var(--color-text-muted)]">
          <div className="mb-3 text-3xl opacity-30">📡</div>
          <div className="font-mono text-[11px] tracking-[0.1em]">
            RECEITA FEDERAL · JUDIT · PREDICTUS · DATAJUD
          </div>
          <div className="mt-1.5 text-[11px] opacity-70">
            Busca simultânea em todos os vínculos processuais
          </div>
        </div>
      )}
    </div>
  );
}
