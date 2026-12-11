import type { Metadata } from "next";
import "./globals.css";

const description =
  "Portfólio de José Herbert, desenvolvedor full stack em Sergipe. Atuação em desenvolvimento web e DevOps, com projetos nas áreas de IoT e educação.";

export const metadata: Metadata = {
  title: "José Herbert | Desenvolvedor Full Stack",
  description,
  openGraph: {
    title: "José Herbert | Desenvolvedor Full Stack",
    description,
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
