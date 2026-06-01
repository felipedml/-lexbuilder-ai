import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aletheia — Orquestração de Inteligência Jurídica',
  description:
    'Aletheia orquestra Claude, Gemini, GPT e Sonar com as melhores APIs jurídicas do Brasil e bases acadêmicas globais — 100% BYOK, sem markup.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
