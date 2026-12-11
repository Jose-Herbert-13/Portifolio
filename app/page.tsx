import ScrollReveal from "@/components/ScrollReveal";
import NightSky from "@/components/NightSky";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sobre from "@/components/Sobre";
import Trajetoria from "@/components/Trajetoria";
import Projetos from "@/components/Projetos";
import Skills from "@/components/Skills";
import Contato from "@/components/Contato";
import { LuFileText, LuGithub, LuMapPin } from "react-icons/lu";
import { perfil } from "@/components/perfil";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <section id="home" className="hero">
          <NightSky />
          <div className="shell hero-content">
            <div className="hero-copy">
              <p className="eyebrow"><span className="pixel-mark" aria-hidden="true" /> Desenvolvedor full stack · DevOps</p>
              <h1>José <span>Herbert.</span></h1>
              <p className="hero-intro">
                Desenvolvo aplicações web, da construção de interfaces e serviços à implantação.
              </p>
              <div className="actions">
                <a className="button primary" href="#projetos">Ver projetos</a>
                <Link className="button secondary" href="/curriculo">
                  <LuFileText aria-hidden="true" /> Currículo
                </Link>
                <a className="button secondary" href={perfil.github}>
                  <LuGithub aria-hidden="true" /> GitHub
                </a>
              </div>
              <p className="hero-location"><LuMapPin aria-hidden="true" /> Sergipe, Brasil</p>
            </div>
          </div>
        </section>
        <Projetos />
        <Sobre />
        <Trajetoria />
        <Skills />
        <Contato />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
import Link from "next/link";
