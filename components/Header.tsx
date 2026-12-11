import Image from "next/image";
import { LuGithub } from "react-icons/lu";
import { perfil } from "./perfil";

const links = [
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#skills", label: "Tecnologias" },
  { href: "#contato", label: "Contato" },
];

export default function Header({ homeHref = "" }: { homeHref?: string }) {
  return (
    <header className="site-header">
      <div className="shell header-content">
        <a className="brand" href={`${homeHref}#home`}>
          <Image className="brand-mark" src="/imgs/herbert-marca.svg" alt="" width={36} height={36} />
          <span>herbert<span className="brand-dot">.</span>dev</span>
        </a>
        <nav aria-label="Navegação principal">
          {links.map(({ href, label }) => (
            <a href={`${homeHref}${href}`} key={href}>{label}</a>
          ))}
        </nav>
        <a className="header-github" href={perfil.github} aria-label="GitHub de José Herbert">
          <LuGithub aria-hidden="true" /><span>GitHub</span>
        </a>
      </div>
    </header>
  );
}
