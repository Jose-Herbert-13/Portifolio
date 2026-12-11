import Image from "next/image";
import { LuExternalLink, LuGithub } from "react-icons/lu";
import { perfil } from "./perfil";

const projetos = [
  {
    title: "MERO",
    category: "Mapa interativo",
    description: "Mapa interativo que ajuda estudantes a se orientar e localizar espaços no IFS Campus Lagarto.",
    image: "/imgs/projeto_mero.png",
    href: "https://mero.morea-ifs.org/",
    tags: ["Next.js", "Leaflet"],
  },
  {
    title: "Trancadura",
    category: "Internet das Coisas",
    description: "Sistema de controle de acesso que utiliza IoT para registrar entradas e simplificar a gestão de permissões.",
    image: "/imgs/projeto_trancadura.png",
    href: "https://trancadura.morea-ifs.org/",
    tags: ["IoT", "Controle de acesso"],
  },
  {
    title: "Estudos Fundamental",
    category: "Educação",
    description: "Aplicação educacional com exercícios interativos de língua portuguesa e matemática para estudantes do ensino fundamental.",
    image: "/imgs/projeto_estudos_fundamental.png",
    href: "https://estudos-fundamental.vercel.app/",
    source: `${perfil.github}/estudos-fundamental`,
    tags: ["TypeScript", "Educação"],
  },
];

export default function Projetos() {
  return (
    <section id="projetos" className="section projects" aria-labelledby="projetos-titulo">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow"><span className="pixel-mark" aria-hidden="true" /> Portfólio</p>
            <h2 id="projetos-titulo">Projetos em destaque<span>.</span></h2>
          </div>
          <a className="text-link" href={perfil.github}><LuGithub aria-hidden="true" /> Outros projetos no GitHub</a>
        </div>
        <div className="project-grid">
          {projetos.map((projeto) => (
            <article className="project-card" data-reveal key={projeto.title}>
              <div className="project-image">
                <Image src={projeto.image} alt="" fill sizes="(max-width: 580px) 92vw, (max-width: 960px) 45vw, 360px" />
              </div>
              <div className="project-content">
                <p className="project-category">{projeto.category}</p>
                <h3>{projeto.title}</h3>
                <p className="project-description">{projeto.description}</p>
                <ul className="tags" aria-label="Tecnologias e temas">
                  {projeto.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="project-links">
                  <a className="text-link" href={projeto.href} aria-label={`Visitar o projeto ${projeto.title}`}>
                    <LuExternalLink aria-hidden="true" /> Visitar projeto
                  </a>
                  {projeto.source && (
                    <a className="text-link" href={projeto.source} aria-label={`Código de ${projeto.title} no GitHub`}>
                      <LuGithub aria-hidden="true" /> Código
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
