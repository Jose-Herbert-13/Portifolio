import type { Metadata } from "next";
import Link from "next/link";
import { LuDownload, LuGithub, LuGlobe, LuLinkedin, LuMail, LuPhone } from "react-icons/lu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pdfHref, readResume } from "./pdf";
import styles from "./curriculo.module.css";

export const metadata: Metadata = {
  title: "Currículo | José Herbert Andrade Silva",
  description: "Formação, experiência profissional e acadêmica e habilidades técnicas de José Herbert Andrade Silva.",
};

export const dynamic = "force-dynamic";

const contactIcons = {
  email: LuMail,
  phone: LuPhone,
  linkedin: LuLinkedin,
  github: LuGithub,
  site: LuGlobe,
};

type ResumeSection = Awaited<ReturnType<typeof readResume>>["sections"][number];

function ResumeSections({ sections }: { sections: ResumeSection[] }) {
  return (
    <div className={styles.stack}>
      {sections.map(({ heading, paragraphs }, index) => (
        <section className={styles.panel} key={index}>
          <h2>{heading}</h2>
          {paragraphs.map((text, paragraphIndex) => {
            const label = text.match(/^([^.!?:]{2,60}:)\s+/)?.[0];
            return (
              <p key={paragraphIndex}>
                {label ? <><strong>{label}</strong>{text.slice(label.length)}</> : text}
              </p>
            );
          })}
        </section>
      ))}
    </div>
  );
}

export default async function Curriculo() {
  const resume = await readResume().catch((error: unknown) => {
    console.error("Falha ao extrair o currículo em PDF:", error);
    return null;
  });
  const mainSections = resume?.sections.filter(({ sidebar }) => !sidebar) ?? [];
  const sideSections = resume?.sections.filter(({ sidebar }) => sidebar) ?? [];
  const hasText = resume?.sections.some(({ paragraphs }) => paragraphs.length > 0);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header homeHref="/" />
      <main id="conteudo" className={styles.page}>
        <div className="shell">
          <Link className="text-link" href="/#home">Voltar ao portfólio</Link>
          <header className={styles.header}>
            <div>
              <h1 className={styles.title}>Currículo</h1>
              {resume?.name && <p className={styles.name}>{resume.name}</p>}
              {resume?.role && <p className={styles.role}>{resume.role}</p>}
            </div>
            <a className="button primary" href={pdfHref} download="Currículo José Herbert Andrade Silva.pdf">
              <LuDownload aria-hidden="true" /> Baixar PDF
            </a>
          </header>
          {!!resume?.contacts.length && (
            <address className={styles.contacts}>
              {resume.contacts.map(({ label, href, kind }) => {
                const Icon = contactIcons[kind];
                return (
                  <a key={href} className="text-link" href={href}>
                    <Icon aria-hidden="true" /> {label}
                  </a>
                );
              })}
            </address>
          )}
          {hasText ? (
            <div className={styles.columns} data-single-column={!(mainSections.length && sideSections.length)}>
              {!!mainSections.length && <ResumeSections sections={mainSections} />}
              {!!sideSections.length && <ResumeSections sections={sideSections} />}
            </div>
          ) : (
            <section className={`${styles.panel} ${styles.fallback}`} aria-labelledby="cv-pdf">
              <h2 id="cv-pdf">Currículo em PDF</h2>
              <p>A leitura em texto está indisponível para este arquivo.</p>
              <a className="text-link" href={pdfHref}>Abrir PDF</a>
              <iframe className={styles.pdf} title="Currículo em PDF" src={pdfHref} />
            </section>
          )}
        </div>
      </main>
      <Footer homeHref="/" />
    </>
  );
}
