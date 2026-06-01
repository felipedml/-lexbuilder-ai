/* ──────────────────────────────────────────────────────────────────────────
   Aletheia — dados compartilhados entre a landing e o console.
   Fonte única para módulos, áreas/peças, orquestrador, planos e comparativo.
   ────────────────────────────────────────────────────────────────────────── */

export interface AletModule {
  id: string;
  icon: string;
  label: string;
  llm: string;
  desc: string;
  phase: 1 | 2;
  highlight?: boolean;
}

export const MODULES: AletModule[] = [
  { id: "monitor",   icon: "⚡", label: "Monitor Processual",      llm: "Claude Opus 4.8",
    desc: "Alertas em tempo real + classificação automática de urgência e sugestão de ação pelo LLM.", phase: 1 },
  { id: "nexus",     icon: "🔍", label: "Nexus Jurisprudencial",   llm: "Sonar 2 + Claude Opus 4.8",
    desc: "70M+ decisões com busca no conteúdo integral + síntese automática de tendências e percentuais.", phase: 1 },
  { id: "precif",    icon: "⚖️", label: "Precificador Estatístico", llm: "GPT-5.5 + Claude Opus 4.8",
    desc: "P25/P50/P75/P90 de condenações + redação automática do parágrafo de análise para honorários.", phase: 1 },
  { id: "radar",     icon: "📡", label: "Radar de Partes v2",      llm: "Gemini 3.5 Pro + Claude Opus 4.8",
    desc: "Situação cadastral RF (CPF/CNPJ + QSA) + histórico judicial completo em todos os vínculos. Due diligence em <3s.", phase: 1 },
  { id: "vault",     icon: "🗄️", label: "Vault de Peças",          llm: "Gemini 3.5 Pro",
    desc: "Autos via certificado digital + análise de documentos longos + cronologia processual automática.", phase: 1 },
  { id: "doutrina",  icon: "📚", label: "Doutrina Avançada",       llm: "Claude Opus 4.8 + Sonar 2",
    desc: "9 bases simultâneas: OpenAlex, Semantic Scholar, Crossref, Unpaywall, CORE, ArXiv, SerpAPI + LexML + JusBrasil.", phase: 1, highlight: true },
  { id: "analytics", icon: "📊", label: "Analytics de Carteira",   llm: "GPT-5.5",
    desc: "Win rate real, teses vencedoras por tribunal, projeção de honorários + relatório narrativo mensal.", phase: 1 },
  { id: "sentinel",  icon: "🛡️", label: "Sentinel Corporativo",    llm: "Claude Opus 4.8",
    desc: "Monitoramento de entidades em novos processos + briefing automático antes do cliente ligar.", phase: 1 },
  { id: "atlas",     icon: "📄", label: "Atlas de Contratos",      llm: "Gemini 3.5 Pro + GPT-5.5",
    desc: "Análise, red-lining e extração estruturada de cláusulas com identificação de risco.", phase: 2 },
  { id: "atelie",    icon: "✍️", label: "Ateliê de Peças",         llm: "GPT-5.5 + Claude Opus 4.8",
    desc: "10 áreas do Direito. 80+ templates. RAG anti-alucinação — cita apenas jurisprudência verificada.", phase: 1, highlight: true },
];

/* Ateliê de Peças ─────────────────────────────────────────────────────── */
export const AREAS = [
  "Civil", "Trabalhista", "Tributário", "Consumidor", "Previdenciário",
  "Família", "Empresarial", "Criminal", "Ambiental", "Administrativo",
];

export const PECAS: Record<string, string[]> = {
  Civil:          ["Petição Inicial", "Contestação", "Réplica", "Apelação", "Agravo de Instrumento", "Embargos de Declaração", "Recurso Especial"],
  Trabalhista:    ["Reclamação Trabalhista", "Contestação", "Recurso Ordinário", "Embargos de Declaração", "Agravo de Petição"],
  Tributário:     ["Mandado de Segurança", "Ação Anulatória", "Embargos à Execução Fiscal", "Apelação", "Recurso Administrativo"],
  Consumidor:     ["Petição Inicial", "Contestação", "Resposta ao PROCON", "Apelação"],
  Previdenciário: ["Petição Inicial", "Recurso ao CRPS", "Ação Revisional", "Embargos de Declaração"],
  Família:        ["Petição de Divórcio", "Ação de Alimentos", "Regulamentação de Guarda", "Inventário", "Separação"],
  Empresarial:    ["Petição Inicial", "Ação de Dissolução", "Pedido de Recuperação Judicial", "Impugnação de Crédito"],
  Criminal:       ["Resposta à Acusação", "Memoriais", "Habeas Corpus", "Recurso em Sentido Estrito", "Apelação Criminal"],
  Ambiental:      ["Ação Civil Pública", "Impugnação de Auto de Infração", "Recurso Administrativo Ambiental"],
  Administrativo: ["Mandado de Segurança", "Recurso Administrativo", "Impugnação de Edital", "Ação Anulatória"],
};

export const TRIBUNAIS = ["TJSP", "TJRJ", "TJMG", "TRT2", "TRF3", "STJ", "STF", "TRF1", "TJRS", "TJPR"];

export interface Juris {
  id: number;
  court: string;
  relator: string;
  date: string;
  score: number;
  ementa: string;
}

export const MOCK_JURIS: Juris[] = [
  { id: 0, court: "STJ", relator: "Min. Nancy Andrighi", date: "12/04/2026", score: 97,
    ementa: "Dano moral in re ipsa. Configuração. Responsabilidade objetiva da instituição financeira. Valor arbitrado em R$8.000." },
  { id: 1, court: "TJSP", relator: "Des. Rogério Murillo", date: "03/03/2026", score: 93,
    ementa: "Responsabilidade civil. Falha na prestação de serviço bancário. Indenização devida. Quantum mantido." },
  { id: 2, court: "TJRJ", relator: "Des. Ana Cristina", date: "18/01/2026", score: 88,
    ementa: "Dano moral. Negativação indevida. Presunção de dano. Procedência. R$6.000." },
  { id: 3, court: "STF", relator: "Min. Alexandre de Moraes", date: "05/12/2025", score: 82,
    ementa: "Relação de consumo. CDC aplicável. Solidariedade da cadeia de fornecimento." },
];

/* Radar de Partes ─────────────────────────────────────────────────────── */
export type Vinculo = "PARTE" | "ADVOGADO" | "TERCEIRO";

export interface Processo {
  cnj: string;
  tribunal: string;
  polo: string;
  tipo: string;
  valor: string;
  status: string;
  vinculo: Vinculo;
}

export const MOCK_PROCESSOS: Processo[] = [
  { cnj: "0001234-56.2023.8.26.0100", tribunal: "TJSP", polo: "Réu",           tipo: "Ação de Indenização",      valor: "R$15.000",  status: "Em andamento", vinculo: "PARTE" },
  { cnj: "0004321-11.2022.5.02.0001", tribunal: "TRT2", polo: "Reclamada",     tipo: "Reclamação Trabalhista",   valor: "R$28.000",  status: "Em andamento", vinculo: "PARTE" },
  { cnj: "0009876-54.2021.4.03.6100", tribunal: "TRF3", polo: "Executada",     tipo: "Execução Fiscal",          valor: "R$142.000", status: "ATIVO ⚠",      vinculo: "PARTE" },
  { cnj: "0002345-78.2024.8.26.0200", tribunal: "TJSP", polo: "Advogado",      tipo: "Ação de Cobrança",         valor: "R$8.500",   status: "Arquivado",    vinculo: "ADVOGADO" },
  { cnj: "0006789-12.2023.8.26.0300", tribunal: "TJSP", polo: "Litisconsorte", tipo: "Ação Popular",             valor: "R$0",       status: "Em andamento", vinculo: "TERCEIRO" },
];

/* Orquestrador ────────────────────────────────────────────────────────── */
export interface OrchChain {
  task: string;
  primary: string;
  fallbacks: string[];
}

export const ORCH_CHAINS: OrchChain[] = [
  { task: "Raciocínio jurídico complexo", primary: "Claude Opus 4.8",
    fallbacks: ["Claude Opus 4.7", "Claude Opus 4.6", "Claude Sonnet 4.6", "Claude Haiku 4.5"] },
  { task: "Documentos longos · multimodal", primary: "Gemini 3.5 Pro",
    fallbacks: ["Gemini 3.0 Ultra", "Gemini 2.0 Flash", "Gemini 1.5 Pro", "Gemini 1.5 Flash"] },
  { task: "Geração de texto jurídico", primary: "GPT-5.5",
    fallbacks: ["GPT-5", "GPT-4.5", "GPT-4o", "GPT-4o mini"] },
  { task: "Pesquisa em tempo real", primary: "Sonar 2 Deep Research",
    fallbacks: ["Sonar 2 Pro", "Sonar Pro", "Sonar", "Sonar Small"] },
];

export const LLM_STATUS = ["Claude Opus 4.8", "GPT-5.5", "Gemini 3.5", "Sonar 2"];

/* Planos ──────────────────────────────────────────────────────────────── */
export interface Plan {
  label: string;
  price: string;
  period: string;
  flagship?: boolean;
  tag?: string;
  features: { text: string; hi?: boolean }[];
  cta: string;
}

export const PLANS: Plan[] = [
  {
    label: "FIRMA", price: "R$2.500", period: "/mês · até 15 usuários",
    features: [
      { text: "Módulos 1–6 ativos", hi: true },
      { text: "Key Vault completo", hi: true },
      { text: "Orquestrador com 2 providers", hi: true },
      { text: "500 processos monitorados" },
      { text: "Dashboard de consumo" },
      { text: "SLA 99,5%" },
      { text: "Suporte prioritário" },
    ],
    cta: "SOLICITAR DEMO",
  },
  {
    label: "BANCA", price: "R$8.000", period: "/mês · até 60 usuários",
    flagship: true, tag: "MAIS ADOTADO",
    features: [
      { text: "Módulos 1–8 ativos", hi: true },
      { text: "Key Vault completo", hi: true },
      { text: "Orquestrador com 4 providers", hi: true },
      { text: "Doutrina Avançada (9 bases)", hi: true },
      { text: "5.000 processos monitorados", hi: true },
      { text: "Dashboard de consumo granular", hi: true },
      { text: "SLA 99,9%", hi: true },
      { text: "CSM dedicado", hi: true },
    ],
    cta: "SOLICITAR DEMO",
  },
  {
    label: "CORPORATIVO", price: "R$20.000", period: "/mês · usuários ilimitados",
    features: [
      { text: "Todos os 10 módulos", hi: true },
      { text: "Atlas de Contratos + Ateliê", hi: true },
      { text: "API de saída para integração", hi: true },
      { text: "Processos ilimitados", hi: true },
      { text: "SLA 99,95% com penalidade", hi: true },
      { text: "Squad técnico dedicado", hi: true },
      { text: "Implementação full", hi: true },
    ],
    cta: "FALAR COM O TIME",
  },
];

/* Comparativo ─────────────────────────────────────────────────────────── */
export interface CompRow {
  capability: string;
  tr: string;   // Thomson Reuters
  harvey: string;
  jus: string;  // JusBrasil
}

export const COMP_ROWS: CompRow[] = [
  { capability: "Orquestração multi-LLM",                tr: "—",        harvey: "—", jus: "—" },
  { capability: "Fallback automático em 4 camadas",      tr: "—",        harvey: "—", jus: "—" },
  { capability: "100% BYOK — custo transparente",        tr: "—",        harvey: "—", jus: "—" },
  { capability: "APIs jurídicas brasileiras (9)",        tr: "—",        harvey: "—", jus: "própria" },
  { capability: "9 bases acadêmicas globais",            tr: "—",        harvey: "—", jus: "—" },
  { capability: "Precificação estatística de causas",    tr: "—",        harvey: "—", jus: "—" },
  { capability: "Dashboard de consumo de API",           tr: "—",        harvey: "—", jus: "—" },
  { capability: "Judiciário brasileiro nativo",          tr: "parcial",  harvey: "—", jus: "✓" },
];

/* Camadas do Key Vault ────────────────────────────────────────────────── */
export interface VaultLayer {
  num: string;
  title: string;
  desc: string;
  tags?: string[];
  free?: boolean;
}

export const VAULT_LAYERS: VaultLayer[] = [
  { num: "CAMADA 1", title: "LLMs Motores", desc: "Chaves de API de cada provider de linguagem",
    tags: ["Anthropic", "Google AI", "OpenAI", "Perplexity"] },
  { num: "CAMADA 2", title: "Dados Jurídicos", desc: "APIs processuais e jurisprudenciais brasileiras",
    tags: ["JUDIT", "JUIT", "JusBrasil", "+5 APIs"] },
  { num: "CAMADA 3", title: "Doutrina e Bases Acadêmicas", desc: "7 bases globais de pesquisa científica e doutrinária",
    tags: ["OpenAlex", "Semantic Scholar", "Crossref", "+4 bases"] },
  { num: "GRATUITO", title: "DataJud + LexML", desc: "Bases oficiais do CNJ e Governo Federal — sem chave necessária",
    free: true },
];

export const MANIFESTO = [
  { num: "01", title: "100% BYOK",
    desc: "Você traz suas próprias chaves de API. Aletheia orquestra. O custo de cada chamada é transparente, direto com o provider, sem markup e sem intermediário." },
  { num: "02", title: "Roteamento Inteligente",
    desc: "Cada tarefa vai para o modelo certo: Claude Opus 4.8 para raciocínio jurídico, Gemini 3.5 para documentos longos, GPT-5.5 para geração de texto, Sonar 2 para pesquisa em tempo real." },
  { num: "03", title: "Fallback em 4 Camadas",
    desc: "Se o modelo primário falha (rate limit, timeout, indisponibilidade), Aletheia escala automaticamente para o próximo da chain — até 4 versões anteriores de cada provider." },
];

export const PROCESS_STEPS = [
  { n: "01", title: "Demonstração privada de 60 minutos",
    desc: "Mostramos o produto com dados reais do setor. Entendemos sua stack atual, seus volumes e suas dores prioritárias. Nenhuma demo é genérica." },
  { n: "02", title: "Proposta com arquitetura customizada",
    desc: "Módulos relevantes para seu perfil, estimativa de custo de API com suas chaves, SLA específico. Você sabe exatamente o que está contratando." },
  { n: "03", title: "POC de 15 dias com seus dados reais",
    desc: "Para planos Banca e Corporativo: prova de conceito com seus processos, suas partes, sua jurisprudência. Resultado mensurável antes do contrato." },
  { n: "04", title: "Onboarding assistido + configuração do Key Vault",
    desc: "Sua equipe configura as chaves, ajusta o roteamento, treina os perfis de uso. Suporte técnico presente em cada sessão de onboarding." },
];
