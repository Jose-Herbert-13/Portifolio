import { FaJava } from "react-icons/fa";
import {
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Java", Icon: FaJava },
  { name: "Python", Icon: SiPython },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "CSS", Icon: SiCss3 },
  { name: "HTML", Icon: SiHtml5 },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-titulo">
      <div className="shell">
        <p className="eyebrow"><span className="pixel-mark" aria-hidden="true" /> Ferramentas de desenvolvimento</p>
        <h2 id="skills-titulo" data-reveal>Tecnologias<span>.</span></h2>
        <ul className="skill-grid">
          {skills.map(({ name, Icon }) => (
            <li key={name} data-reveal><Icon aria-hidden="true" /> {name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
