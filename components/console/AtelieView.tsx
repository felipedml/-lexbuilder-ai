"use client";

import { useState } from "react";
import { AREAS, PECAS, TRIBUNAIS, MOCK_JURIS } from "@/lib/data";
import { Tag, PALETTE, GOLD } from "./ui";

const STEPS = ["Briefing da Peça", "Jurisprudência RAG", "Peça Gerada"];

export default function AtelieView() {
  const [step, setStep] = useState(0);
  const [area, setArea] = useState("Civil");
  const [peca, setPeca] = useState("Petição Inicial");
  const [polo, setPolo] = useState("Autor");
  const [tribunal, setTribunal] = useState("TJSP");
  const [requerente, setRequerente] = useState("");
  const [requerido, setRequerido] = useState("");
  const [fatos, setFatos] = useState("");
  const [tese, setTese] = useState("");
  const [pedidos, setPedidos] = useState("");
  const [generating, setGenerating] = useState(false);
  const [selectedJuris, setSelectedJuris] = useState<number[]>([0, 1, 2]);

  const selCount = selectedJuris.length;

  const mockPeca = `EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA VARA CÍVEL DO FORO CENTRAL DA COMARCA DE SÃO PAULO – ESTADO DE SÃO PAULO

${requerente || "FULANO DE TAL"}, já qualificado nos autos, por intermédio de seu advogado, vem, respeitosamente, à presença de Vossa Excelência, com fundamento nos artigos 319 e seguintes do Código de Processo Civil, propor a presente

AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS

em face de ${requerido || "BANCO XYZ S.A."}, pessoa jurídica de direito privado, pelos fundamentos de fato e de direito a seguir expostos.

I – DOS FATOS

${fatos || "O autor é correntista do réu desde 2018. Em março de 2026, verificou a inclusão indevida de seu nome nos cadastros de inadimplentes (SERASA/SPC), sem que houvesse qualquer débito em aberto, configurando conduta ilícita do réu."}

II – DO DIREITO

A conduta do réu configura responsabilidade civil objetiva, nos termos do artigo 14 do Código de Defesa do Consumidor c/c artigo 927, parágrafo único, do Código Civil.

O dano moral é in re ipsa — prescinde de prova específica, sendo presumido pela própria conduta ilícita, consoante pacífico entendimento do Superior Tribunal de Justiça¹ e deste Egrégio Tribunal².

¹ STJ, Min. Nancy Andrighi, j. 12/04/2026 — "Dano moral in re ipsa. Configuração. Responsabilidade objetiva da instituição financeira."
² TJSP, Des. Rogério Murillo, j. 03/03/2026 — "Responsabilidade civil. Falha na prestação de serviço bancário. Indenização devida."
${tese ? `\nTESE ESPECÍFICA: ${tese}\n` : ""}
III – DOS PEDIDOS

Diante do exposto, requer-se:

${pedidos || "a) A condenação do réu ao pagamento de indenização por danos morais no valor de R$ 15.000,00 (quinze mil reais);\nb) A condenação ao pagamento de custas processuais e honorários advocatícios;\nc) A tutela de urgência para exclusão imediata do nome do autor dos cadastros restritivos."}

Dá-se à causa o valor de R$ 15.000,00 (quinze mil reais).

Nestes termos, pede deferimento.

São Paulo, ${new Date().toLocaleDateString("pt-BR")}.

_________________________
Advogado(a) — OAB/SP 000.000`;

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setStep(2);
    }, 1600);
  };

  return (
    <div>
      {/* Indicadores de etapa */}
      <div className="glass-panel mb-5 flex overflow-hidden rounded-lg">
        {STEPS.map((s, i) => {
          const active = step === i;
          const done = i < step;
          return (
            <button
              key={s}
              onClick={() => i <= step && setStep(i)}
              disabled={i > step}
              className="font-mono flex-1 px-3.5 py-2.5 text-[10px] tracking-[0.1em] transition-colors"
              style={{
                background: active ? "var(--color-shadow-accent)" : "transparent",
                borderRight: i < 2 ? "1px solid var(--color-border)" : "none",
                color: active ? GOLD : done ? "var(--color-text-body)" : "var(--color-text-muted)",
                cursor: i <= step ? "pointer" : "not-allowed",
              }}
            >
              <span className="mr-1.5" style={{ opacity: done ? 1 : 0.5 }}>
                {done ? "✓" : `0${i + 1}`}
              </span>
              {s}
            </button>
          );
        })}
      </div>

      {/* STEP 0 — BRIEFING */}
      {step === 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Coluna 1 */}
          <div className="flex flex-col gap-3">
            <Field label="ÁREA DO DIREITO">
              <select
                className="field font-mono text-[11px]"
                value={area}
                onChange={(e) => {
                  setArea(e.target.value);
                  setPeca(PECAS[e.target.value][0]);
                }}
              >
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </Field>

            <Field label="TIPO DE PEÇA">
              <select
                className="field font-mono text-[11px]"
                value={peca}
                onChange={(e) => setPeca(e.target.value)}
              >
                {(PECAS[area] || []).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Field>

            <Field label="POLO">
              <div className="flex gap-2">
                {["Autor", "Réu", "Terceiro"].map((p) => {
                  const on = polo === p;
                  return (
                    <button
                      key={p}
                      onClick={() => setPolo(p)}
                      className="font-mono flex-1 rounded-md py-2 text-[11px] transition-colors"
                      style={{
                        background: on ? "var(--color-shadow-accent)" : "var(--color-surface)",
                        border: `1px solid ${on ? "rgba(180,134,31,0.45)" : "var(--color-border)"}`,
                        color: on ? GOLD : "var(--color-text-muted)",
                      }}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="TRIBUNAL-ALVO">
              <select
                className="field font-mono text-[11px]"
                value={tribunal}
                onChange={(e) => setTribunal(e.target.value)}
              >
                {TRIBUNAIS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* Coluna 2 */}
          <div className="flex flex-col gap-3">
            <Field label="REQUERENTE / AUTOR">
              <input
                className="field"
                value={requerente}
                onChange={(e) => setRequerente(e.target.value)}
                placeholder="Nome completo ou razão social"
              />
            </Field>
            <Field label="REQUERIDO / RÉU">
              <input
                className="field"
                value={requerido}
                onChange={(e) => setRequerido(e.target.value)}
                placeholder="Nome completo ou razão social"
              />
            </Field>
            <Field label="TESE PRINCIPAL">
              <input
                className="field"
                value={tese}
                onChange={(e) => setTese(e.target.value)}
                placeholder="Ex: responsabilidade objetiva por falha bancária"
              />
            </Field>
            <Field label="FATOS ESSENCIAIS">
              <textarea
                className="field resize-y"
                rows={3}
                value={fatos}
                onChange={(e) => setFatos(e.target.value)}
                placeholder="Descreva os fatos relevantes do caso..."
              />
            </Field>
            <Field label="PEDIDOS">
              <textarea
                className="field resize-y"
                rows={3}
                value={pedidos}
                onChange={(e) => setPedidos(e.target.value)}
                placeholder="Liste os pedidos separados por linha..."
              />
            </Field>
            <button
              onClick={() => setStep(1)}
              className="btn-primary font-mono text-[11px] tracking-[0.12em]"
            >
              BUSCAR JURISPRUDÊNCIA →
            </button>
          </div>
        </div>
      )}

      {/* STEP 1 — JURISPRUDÊNCIA */}
      {step === 1 && (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <div className="text-[13px] font-semibold">Jurisprudência encontrada pelas APIs</div>
              <div className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                Selecione as decisões que farão parte da peça. Apenas as marcadas serão citadas.
              </div>
            </div>
            <Tag label={`${selCount} selecionadas`} color={GOLD} />
          </div>

          <div className="mb-4 flex flex-col gap-2">
            {MOCK_JURIS.map((j) => {
              const sel = selectedJuris.includes(j.id);
              return (
                <div
                  key={j.id}
                  onClick={() =>
                    setSelectedJuris((s) => (sel ? s.filter((x) => x !== j.id) : [...s, j.id]))
                  }
                  className="glass-panel flex cursor-pointer items-start gap-3.5 rounded-lg p-3.5 transition-colors"
                  style={{ borderColor: sel ? "rgba(180,134,31,0.45)" : undefined }}
                >
                  <div
                    className="mt-0.5 grid h-[18px] w-[18px] flex-shrink-0 place-items-center rounded-sm text-[10px]"
                    style={{
                      background: sel ? GOLD : "transparent",
                      border: `1px solid ${sel ? GOLD : "var(--color-border)"}`,
                      color: "#04050A",
                    }}
                  >
                    {sel && "✓"}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <Tag label={j.court} color={PALETTE.indigo} small />
                      <span className="text-[11px] text-[var(--color-text-muted)]">
                        {j.relator} · {j.date}
                      </span>
                      <div className="ml-auto flex items-center gap-1.5">
                        <div
                          className="h-1 w-9 overflow-hidden rounded-full"
                          style={{ background: "var(--color-border)" }}
                        >
                          <div style={{ width: `${j.score}%`, height: "100%", background: GOLD }} />
                        </div>
                        <span className="font-mono text-[10px]" style={{ color: GOLD }}>
                          {j.score}
                        </span>
                      </div>
                    </div>
                    <p className="m-0 text-[12px] leading-[1.6]">{j.ementa}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={() => setStep(0)}
              className="font-mono rounded-md border border-[var(--color-border)] px-5 py-2.5 text-[11px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-body)]"
            >
              ← VOLTAR
            </button>
            <button
              onClick={handleGenerate}
              disabled={selCount === 0}
              className="btn-primary font-mono flex-1 text-[11px] tracking-[0.12em] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {generating
                ? "GERANDO PEÇA..."
                : `GERAR PEÇA COM ${selCount} CITAÇÕES VERIFICADAS →`}
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 — PEÇA GERADA */}
      {step === 2 && (
        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          {/* Editor */}
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <Tag label="JURISPRUDÊNCIA VERIFICADA" color={PALETTE.green} />
              <Tag label={`${selCount} CITAÇÕES DAS APIs`} color={PALETTE.teal} small />
              <Tag label={`${area} · ${peca}`} color={PALETTE.indigo} small />
            </div>
            <textarea
              defaultValue={mockPeca}
              rows={24}
              className="field resize-y leading-[1.8]"
              style={{ fontSize: 12 }}
            />
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-2.5">
            <div className="glass-panel rounded-lg p-3.5">
              <div className="label-mono mb-2.5">FONTES VERIFICADAS</div>
              {MOCK_JURIS.filter((j) => selectedJuris.includes(j.id)).map((j) => (
                <div
                  key={j.id}
                  className="mb-2 rounded-md p-2.5"
                  style={{ background: `${PALETTE.green}10`, border: `1px solid ${PALETTE.green}22` }}
                >
                  <div className="mb-0.5 text-[10px] font-bold" style={{ color: PALETTE.green }}>
                    {j.court} · {j.date}
                  </div>
                  <div className="text-[10px] leading-[1.5] text-[var(--color-text-muted)]">
                    {j.ementa.substring(0, 60)}...
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-lg p-3.5"
              style={{ background: `${PALETTE.amber}10`, border: `1px solid ${PALETTE.amber}33` }}
            >
              <div className="label-mono mb-2" style={{ color: PALETTE.amber }}>
                ANÁLISE DO ORQUESTRADOR
              </div>
              <p className="m-0 text-[11px] leading-[1.6] text-[var(--color-text-muted)]">
                Esta tese tem <strong className="text-[var(--color-text-body)]">71% de procedência</strong>{" "}
                no {tribunal} nos últimos 24 meses. Considere reforçar com precedente do STJ sobre quantum.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              {[
                { label: "EXPORTAR DOCX", color: GOLD },
                { label: "EXPORTAR PDF", color: PALETTE.blue },
                { label: "COPIAR PARA ÁREA", color: "var(--color-text-muted)" },
              ].map((btn) => (
                <button
                  key={btn.label}
                  className="font-mono rounded-md py-2.5 text-[10px] tracking-[0.1em] transition-opacity hover:opacity-80"
                  style={{
                    background: `color-mix(in srgb, ${btn.color} 14%, transparent)`,
                    border: `1px solid color-mix(in srgb, ${btn.color} 33%, transparent)`,
                    color: btn.color,
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(0)}
              className="font-mono rounded-md border border-[var(--color-border)] py-2 text-[10px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-body)]"
            >
              NOVA PEÇA
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label-mono mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
