# Aletheia — Orquestração de Inteligência Jurídica

Plataforma que orquestra múltiplos LLMs (Claude, Gemini, GPT, Sonar) com as
principais APIs jurídicas brasileiras e bases acadêmicas globais — **100% BYOK**
(Bring Your Own Key), sem markup e sem intermediário.

Este repositório contém o frontend da Aletheia, construído sobre o **design
system do [felipedml/Academic_Dashboard](https://github.com/felipedml/Academic_Dashboard)**:
paleta ouro/oliva/slate, glass panels, fundo ambiente e suporte a tema
claro/escuro, com tipografia Plus Jakarta Sans + Inter + JetBrains Mono.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4** + tokens do design system em `app/globals.css`
- **lucide-react** para ícones

## Estrutura

```
app/
  layout.tsx          Fontes do design system + metadata
  globals.css         Tokens, glass panels, blobs e utilitários Aletheia
  page.tsx            Landing page (hero, BYOK, Key Vault, orquestrador,
                      módulos, comparativo, planos, processo, CTA)
  app/page.tsx        Console interativo (sidebar de módulos)
components/
  ThemeToggle.tsx     Alternância light/dark com persistência
  AmbientCanvas.tsx   Blobs de fundo do design system
  console/            Ateliê de Peças, Radar de Partes e primitivas de UI
lib/
  data.ts             Fonte única de módulos, áreas/peças, planos etc.
  utils.ts            Helper `cn` (clsx + tailwind-merge)
```

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

Rotas: `/` (landing) e `/app` (console). O Ateliê de Peças e o Radar de Partes
estão implementados de ponta a ponta com dados de demonstração; os demais
módulos exibem um placeholder.

## Configuração

Aletheia é BYOK: as chaves de API ficam sob controle do usuário. Veja
`.env.example` para a lista de providers suportados (DataJud e LexML são
gratuitos e não exigem chave).
