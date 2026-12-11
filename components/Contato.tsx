import { FaWhatsapp } from "react-icons/fa";
import { LuLinkedin, LuMail } from "react-icons/lu";
import { perfil } from "./perfil";

export default function Contato() {
  return (
    <section id="contato" className="section" aria-labelledby="contato-titulo">
      <div className="shell">
        <div className="contact" data-reveal>
          <div>
            <p className="eyebrow"><span className="pixel-mark" aria-hidden="true" /> Contato</p>
            <h2 id="contato-titulo">Projetos e colaborações<span>.</span></h2>
            <p>Entre em contato para discutir um projeto ou uma oportunidade profissional.</p>
          </div>
          <div className="actions">
            <a className="button primary" href={perfil.whatsapp}><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
            <a className="button secondary" href={perfil.email}><LuMail aria-hidden="true" /> E-mail</a>
            <a className="button secondary" href={perfil.linkedin}><LuLinkedin aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
