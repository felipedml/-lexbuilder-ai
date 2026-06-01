"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import AmbientCanvas from "@/components/AmbientCanvas";
import {
  MODULES, ORCH_CHAINS, PLANS, COMP_ROWS, VAULT_LAYERS, MANIFESTO, PROCESS_STEPS,
} from "@/lib/data";

const NAV_LINKS = [
  { href: "#byok", label: "Filosofia" },
  { href: "#vault", label: "Key Vault" },
  { href: "#orquestrador", label: "Orquestrador" },
  { href: "#modulos", label: "Módulos" },
  { href: "#planos", label: "Planos" },
];

const HERO_STATS = [
  { n: "4", l: "LLMs orquestrados" },
  { n: "10", l: "Módulos na Fase 1" },
  { n: "9", l: "APIs jurídicas integradas" },
  { n: "80+", l: "Templates de peças" },
];

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono mb-3 block text-[9px] uppercase tracking-[0.3em] text-[var(--color-brand-orange)]">
      {children}
    </span>
  );
}

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientCanvas />

      {/* NAV ───────────────────────────────────────────────────────────── */}
      <nav className="fixed inset-x-0 top-0 z-50 flex h-[58px] items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-brand-light)]/80 px-[6vw] backdrop-blur-xl">
        <a href="#" className="font-mono leading-none">
          <span className="text-[15px] tracking-[0.3em] text-[var(--color-brand-orange)]">ALETHEIA</span>
          <span className="mt-0.5 block text-[8px] tracking-[0.25em] text-[var(--color-text-muted)]">
            INTELIGÊNCIA JURÍDICA
          </span>
        </a>
        <ul className="hidden gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[10px] tracking-[0.12em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-body)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/app"
            className="font-mono rounded-md border border-[var(--color-border)] px-4 py-2 text-[10px] tracking-[0.12em] text-[var(--color-brand-orange)] transition-colors hover:border-[var(--color-brand-orange)]"
          >
            ABRIR CONSOLE
          </Link>
          <a
            href="#demo"
            className="font-mono hidden rounded-md border border-[rgba(180,134,31,0.4)] px-5 py-2 text-[10px] tracking-[0.12em] text-[var(--color-brand-orange)] transition-colors hover:bg-[var(--color-shadow-accent)] sm:inline-block"
          >
            SOLICITAR DEMO
          </a>
        </div>
      </nav>

      {/* HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[6vw] pb-20 pt-32 text-center">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="font-mono rise mb-6 flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.35em] text-[var(--color-brand-orange)]">
          <span className="h-px w-10 bg-[rgba(180,134,31,0.4)]" />
          Orquestração de Inteligência Jurídica
          <span className="h-px w-10 bg-[rgba(180,134,31,0.4)]" />
        </div>

        <h1 className="font-heading rise text-[clamp(52px,8vw,110px)] font-light leading-[0.98] tracking-[-0.02em]">
          <strong className="font-semibold">Todas as IAs.</strong>
          <br />
          Todos os dados.
          <br />
          <em className="text-gradient block font-light not-italic">Uma plataforma.</em>
        </h1>

        <p className="rise mx-auto mt-8 max-w-[580px] text-[17px] leading-[1.8] text-[var(--color-text-muted)]">
          Aletheia orquestra Claude, Gemini, GPT e Sonar com as 9 melhores APIs jurídicas do Brasil e
          7 bases acadêmicas globais — usando as suas próprias chaves. Sem intermediários. Sem markup.
          Sem precedente no mercado.
        </p>

        <div className="rise mt-12 flex flex-wrap justify-center gap-4">
          <a href="#demo" className="btn-primary font-mono text-[11px] tracking-[0.18em]">
            SOLICITAR DEMONSTRAÇÃO PRIVADA
          </a>
          <a href="#byok" className="btn-accent font-mono text-[11px] tracking-[0.15em]">
            ENTENDER A ARQUITETURA
          </a>
        </div>

        <div className="rise mt-16 flex flex-wrap justify-center gap-x-14 gap-y-8">
          {HERO_STATS.map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-heading text-4xl font-semibold leading-none text-[var(--color-brand-orange)]">
                {s.n}
              </div>
              <div className="font-mono mt-1.5 text-[9px] tracking-[0.15em] text-[var(--color-text-muted)]">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="sep" />

      {/* MANIFESTO BYOK ─────────────────────────────────────────────────── */}
      <section id="byok" className="px-[6vw] py-28">
        <div className="mx-auto max-w-[900px] text-center">
          <SectionTag>A Filosofia</SectionTag>
          <p className="font-heading text-[clamp(22px,3.5vw,38px)] font-light italic leading-[1.4]">
            “Você não precisa de mais uma plataforma que cobra markup sobre APIs que você mesmo poderia
            contratar. Você precisa de uma plataforma que{" "}
            <strong className="font-semibold not-italic text-[var(--color-brand-orange)]">
              faça todas elas trabalharem juntas
            </strong>
            .”
          </p>

          <div className="mt-14 grid gap-6 text-left md:grid-cols-3">
            {MANIFESTO.map((m) => (
              <div key={m.num} className="glass-panel rounded-md p-6">
                <div className="font-heading mb-3 text-[40px] font-light leading-none text-[rgba(180,134,31,0.45)]">
                  {m.num}
                </div>
                <div className="font-heading mb-2 text-[15px] font-semibold">{m.title}</div>
                <p className="text-[13px] leading-[1.6] text-[var(--color-text-muted)]">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* KEY VAULT ──────────────────────────────────────────────────────── */}
      <section id="vault" className="px-[6vw] py-28">
        <div className="mx-auto grid max-w-[1120px] items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTag>Key Vault</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              Suas chaves.
              <br />
              <em className="text-gradient not-italic">Sua soberania.</em>
            </h2>
            <p className="mt-4 max-w-[400px] text-[15px] leading-[1.8] text-[var(--color-text-muted)]">
              O Key Vault da Aletheia armazena todas as suas credenciais com criptografia AES-256-GCM,
              gerenciada pelo Google Cloud KMS. Nenhuma chave é compartilhada entre workspaces. Nenhuma
              é usada fora do seu contexto.
            </p>
            <p className="mt-3.5 max-w-[400px] text-[15px] leading-[1.8] text-[var(--color-text-muted)]">
              Você mantém controle total sobre cada provider. Troca uma chave, o sistema continua operando
              em tempo real. Dashboard de consumo granular por modelo, por módulo, por dia.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {VAULT_LAYERS.map((layer) => (
              <div
                key={layer.num}
                className={`glass-panel flex items-start gap-4 rounded-lg p-4 ${
                  layer.free ? "border-[rgba(180,134,31,0.4)]" : ""
                }`}
              >
                <div
                  className={`font-mono w-16 flex-shrink-0 text-[10px] tracking-[0.12em] ${
                    layer.free ? "text-[var(--color-brand-orange)]" : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {layer.num}
                </div>
                <div>
                  <div className="text-[13px] font-semibold">{layer.title}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">{layer.desc}</div>
                  {layer.tags && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {layer.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono rounded-sm border border-[var(--color-border)] bg-[var(--color-shadow-accent)] px-2 py-0.5 text-[9px] tracking-[0.06em] text-[var(--color-brand-orange)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* ORQUESTRADOR ───────────────────────────────────────────────────── */}
      <section id="orquestrador" className="px-[6vw] py-28">
        <div className="mx-auto max-w-[1000px]">
          <div className="mb-16 text-center">
            <SectionTag>O Orquestrador</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              O modelo certo.
              <br />
              <em className="text-gradient not-italic">Para cada tarefa.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-[500px] text-[var(--color-text-muted)]">
              Roteamento automático com fallback em 4 camadas. Você pode sobrescrever manualmente a
              qualquer momento.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ORCH_CHAINS.map((c) => (
              <div key={c.task} className="glass-panel top-line-card rounded-lg p-6">
                <div className="font-mono mb-2.5 text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  {c.task}
                </div>
                <div className="mb-2 text-[14px] font-semibold text-[var(--color-brand-orange)]">
                  {c.primary}
                </div>
                <div className="flex flex-col gap-1">
                  {c.fallbacks.map((f) => (
                    <div key={f} className="fb-line font-mono text-[10px] text-[var(--color-text-muted)]">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* MÓDULOS ────────────────────────────────────────────────────────── */}
      <section id="modulos" className="px-[6vw] py-28">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-16 text-center">
            <SectionTag>Módulos</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              10 módulos. <em className="text-gradient not-italic">Uma orquestração.</em>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[500px] text-[var(--color-text-muted)]">
              Cada módulo combina as APIs de dados certas com o LLM ideal. O resultado vai além dos dados
              — entrega inteligência jurídica pronta para uso.
            </p>
          </div>

          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m) => (
              <div
                key={m.id}
                className={`glass-panel top-line-card rounded-lg p-6 ${
                  m.highlight ? "border-[rgba(180,134,31,0.4)]" : ""
                } ${m.phase === 2 ? "opacity-70" : ""}`}
              >
                <div className="mb-3.5 text-2xl">{m.icon}</div>
                <div className="font-heading mb-1.5 text-[19px] font-semibold">
                  {m.label}
                  {m.phase === 2 && (
                    <span className="font-mono ml-2 text-[10px] text-[var(--color-text-muted)]">· Fase 2</span>
                  )}
                </div>
                <p className="mb-3 text-[12px] leading-[1.6] text-[var(--color-text-muted)]">{m.desc}</p>
                <span className="font-mono inline-block rounded-sm border border-[rgba(180,134,31,0.3)] bg-[var(--color-shadow-accent)] px-2 py-0.5 text-[9px] tracking-[0.08em] text-[var(--color-brand-orange)]">
                  {m.llm}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* COMPARATIVO ────────────────────────────────────────────────────── */}
      <section id="comparativo" className="px-[6vw] py-28">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-12 text-center">
            <SectionTag>Comparativo</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              Sem <em className="text-gradient not-italic">equivalente.</em>
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[var(--color-text-muted)]">
              Não existe produto no mercado brasileiro — ou mundial — que integre estes elementos
              simultaneamente.
            </p>
          </div>

          <div className="glass-panel overflow-x-auto rounded-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Capacidade", "Thomson Reuters", "Harvey AI", "JusBrasil", "Aletheia"].map((h, i) => (
                    <th
                      key={h}
                      className={`font-mono border-b border-[var(--color-border)] px-4 py-3 text-[10px] tracking-[0.1em] ${
                        i === 0 ? "text-left" : "text-center"
                      } ${
                        i === 4
                          ? "bg-[var(--color-shadow-accent)] text-[var(--color-brand-orange)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMP_ROWS.map((r) => (
                  <tr key={r.capability}>
                    <td className="border-b border-[var(--color-border)] px-4 py-3 text-[12px]">
                      {r.capability}
                    </td>
                    {[r.tr, r.harvey, r.jus].map((cell, idx) => (
                      <td
                        key={idx}
                        className="font-mono border-b border-[var(--color-border)] px-4 py-3 text-center text-[12px] text-[var(--color-text-muted)]"
                      >
                        {cell === "✓" ? <span className="text-[#22c55e]">✓</span> : cell === "—" ? (
                          <span className="opacity-40">—</span>
                        ) : (
                          <span className="text-[10px]">{cell}</span>
                        )}
                      </td>
                    ))}
                    <td className="border-b border-[var(--color-border)] bg-[var(--color-shadow-accent)] px-4 py-3 text-center">
                      <Check size={14} className="mx-auto text-[#22c55e]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* PLANOS ─────────────────────────────────────────────────────────── */}
      <section id="planos" className="px-[6vw] py-28">
        <div className="mx-auto max-w-[1000px]">
          <div className="mb-16 text-center">
            <SectionTag>Planos</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              Sem trial.
              <br />
              <em className="text-gradient not-italic">Sem desconto.</em>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[480px] text-[var(--color-text-muted)]">
              Aletheia é vendida com demonstração privada e onboarding assistido. Não existe botão
              “começar grátis” — porque o produto não é para todo mundo.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.label}
                className={`glass-panel relative rounded-lg p-8 ${
                  p.flagship ? "border-[rgba(180,134,31,0.5)]" : ""
                }`}
              >
                {p.tag && (
                  <div className="font-mono absolute -top-px right-5 rounded-b-md bg-[var(--color-brand-orange)] px-2.5 py-1 text-[8px] font-medium tracking-[0.15em] text-[#04050A]">
                    {p.tag}
                  </div>
                )}
                <div
                  className={`font-mono mb-2 text-[10px] tracking-[0.2em] ${
                    p.flagship ? "text-[var(--color-brand-orange)]" : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {p.label}
                </div>
                <div className="font-heading text-[42px] font-light leading-none">{p.price}</div>
                <div className="mb-5 mt-1 text-[12px] text-[var(--color-text-muted)]">{p.period}</div>
                <div className="my-4 h-px bg-[var(--color-border)]" />
                <ul className="flex flex-col gap-2">
                  {p.features.map((f) => (
                    <li
                      key={f.text}
                      className={`flex items-start gap-2 text-[13px] ${
                        f.hi ? "text-[var(--color-text-body)]" : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      <span className="flex-shrink-0 text-[var(--color-brand-orange)]">
                        {f.hi ? "✦" : "—"}
                      </span>
                      {f.text}
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo"
                  className={`font-mono mt-7 block rounded-md py-3 text-center text-[10px] tracking-[0.15em] transition-all ${
                    p.flagship
                      ? "bg-[var(--color-brand-orange)] font-medium text-[#04050A] hover:brightness-110"
                      : "border border-[rgba(180,134,31,0.3)] text-[var(--color-brand-orange)] hover:bg-[var(--color-shadow-accent)]"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* PROCESSO ───────────────────────────────────────────────────────── */}
      <section className="px-[6vw] py-28">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-16 text-center">
            <SectionTag>Como Funciona</SectionTag>
            <h2 className="font-heading text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
              Do contato ao
              <br />
              <em className="text-gradient not-italic">primeiro resultado.</em>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[480px] text-[var(--color-text-muted)]">
              Aletheia não é self-service. É implementada. Você não compra um software — contrata uma
              infraestrutura de inteligência.
            </p>
          </div>

          <div className="flex flex-col">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.n}
                className="grid items-start gap-8 border-b border-[var(--color-border)] py-8 last:border-none sm:grid-cols-[80px_1fr]"
              >
                <div className="font-heading text-center text-[52px] font-light leading-none text-[rgba(180,134,31,0.45)]">
                  {s.n}
                </div>
                <div>
                  <div className="mb-2 text-[17px] font-semibold">{s.title}</div>
                  <div className="text-[14px] leading-[1.7] text-[var(--color-text-muted)]">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      {/* CTA FINAL ──────────────────────────────────────────────────────── */}
      <section id="demo" className="relative overflow-hidden px-[6vw] py-36 text-center">
        <div
          className="pointer-events-none absolute -bottom-24 left-1/2 h-[600px] w-[900px] -translate-x-1/2"
          style={{ background: "radial-gradient(ellipse, rgba(180,134,31,0.16) 0%, transparent 65%)" }}
        />
        <div className="relative">
          <SectionTag>Demonstração Privada</SectionTag>
          <h2 className="font-heading mb-5 text-[clamp(32px,5vw,60px)] font-light leading-[1.1] tracking-[-0.02em]">
            Nenhum concorrente
            <br />
            <em className="text-gradient not-italic">tem isto.</em>
          </h2>
          <p className="mx-auto mb-10 max-w-[480px] text-[16px] text-[var(--color-text-muted)]">
            Solicite uma demonstração. Sem script genérico — mostramos a plataforma com dados do seu
            segmento de atuação.
          </p>
          <form
            className="mx-auto grid max-w-[520px] gap-2.5 sm:grid-cols-[1fr_1fr_auto]"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="text" className="field" placeholder="Nome completo" />
            <input type="email" className="field" placeholder="E-mail profissional" />
            <button type="submit" className="btn-primary font-mono inline-flex items-center justify-center gap-1.5 text-[11px] tracking-[0.15em]">
              SOLICITAR <ArrowRight size={14} />
            </button>
          </form>
          <p className="font-mono mt-3.5 text-[9px] tracking-[0.1em] text-[var(--color-text-muted)] opacity-70">
            RESPOSTA EM ATÉ 24 HORAS ÚTEIS · DEMONSTRAÇÃO POR VIDEOCONFERÊNCIA OU PRESENCIAL
          </p>
          <p className="mx-auto mt-6 max-w-[400px] text-[12px] leading-[1.6] text-[var(--color-text-muted)]">
            Aletheia não tem plano gratuito, trial público ou desconto por volume. O preço reflete a
            raridade da arquitetura — não da audiência.
          </p>
          <div className="mt-10">
            <Link
              href="/app"
              className="font-mono inline-flex items-center gap-2 text-[11px] tracking-[0.12em] text-[var(--color-brand-orange)] transition-opacity hover:opacity-80"
            >
              EXPLORAR O CONSOLE INTERATIVO <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] px-[6vw] py-10">
        <span className="font-mono text-[13px] tracking-[0.3em] text-[var(--color-brand-orange)]">ALETHEIA</span>
        <div className="flex gap-5">
          {["Termos", "Privacidade", "LGPD", "Segurança"].map((l) => (
            <a
              key={l}
              href="#"
              className="font-mono text-[9px] tracking-[0.1em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-body)]"
            >
              {l}
            </a>
          ))}
        </div>
        <span className="font-mono text-[9px] tracking-[0.1em] text-[var(--color-text-muted)] opacity-60">
          © 2026 ALETHEIA · TODOS OS DIREITOS RESERVADOS
        </span>
      </footer>
    </div>
  );
}
