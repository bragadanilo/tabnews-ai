import "./globals.css";

export const metadata = {
  title: "TabNews com IA — em construção",
  description:
    "Reconstrução do TabNews com funcionalidades de IA, construída no curso.dev.",
  applicationName: "TabNews com IA",
  keywords: ["TabNews", "curso.dev", "IA", "notícias", "comunidade"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "TabNews com IA — em construção",
    description:
      "Reconstrução do TabNews com funcionalidades de IA, construída no curso.dev.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "TabNews com IA — em construção",
    description:
      "Reconstrução do TabNews com funcionalidades de IA, construída no curso.dev.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
