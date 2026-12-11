import Image from "next/image";
import { LuCodeXml, LuGithub, LuServer } from "react-icons/lu";
import { perfil } from "./perfil";

export default function Sobre() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-titulo">
      <div className="shell about">
        <div className="portrait" data-reveal>
          <Image
            src="/imgs/minha_foto.png"
            alt="Retrato de José Herbert"
            width={150}
            height={150}
            className="portrait-image"
          />
          <div>
            <strong>José Herbert</strong>
            <span>Sergipe, Brasil</span>
          </div>
          <a className="text-link" href={perfil.github}>
            <LuGithub aria-hidden="true" /> Perfil no GitHub
          </a>
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow"><span className="pixel-mark" aria-hidden="true" /> Sobre mim</p>
          <h2 id="sobre-titulo">Perfil profissional<span>.</span></h2>
          <p>
            Comecei a estudar programação em 2022, ainda no ensino médio. Em outubro de 2024,
            ingressei no Bacharelado em Sistemas de Informação do IFS, no Campus Lagarto,
            onde sigo estudando e aprimorando minhas habilidades em diferentes linguagens.
          </p>
          <p>
            Atuo como desenvolvedor freelancer desde o início da graduação. Em 2025, entrei no
            Laboratório MOREA, onde hoje trabalho como desenvolvedor e pesquisador.
          </p>
          <p>
            No laboratório, comecei a desenvolver o MERO, meu principal projeto, que ajuda
            estudantes a localizar espaços no campus. Em 2026, apresentei o projeto na ERBASE,
            em Maragogi, e na Semana Nacional de Ciência e Tecnologia, em Aracaju.
          </p>
          <div className="about-focus">
            <div>
              <h3><LuCodeXml aria-hidden="true" /> Front-end</h3>
              <p>Desenvolvimento de interfaces web com React, Next.js e TypeScript.</p>
            </div>
            <div>
              <h3><LuServer aria-hidden="true" /> Back-end e implantação</h3>
              <p>Desenvolvimento de serviços com Java, JavaScript e Python e atuação em DevOps.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
