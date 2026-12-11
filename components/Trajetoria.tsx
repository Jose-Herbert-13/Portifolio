const marcos = [
  {
    data: "2026-12",
    periodo: "Dezembro de 2026",
    titulo: "Apresentação do MERO na SNCT",
    local: "Aracaju, SE",
    descricao: "Apresentei o MERO na 23ª Semana Nacional de Ciência e Tecnologia, no IFS Campus Aracaju.",
  },
  {
    data: "2026-09",
    periodo: "Setembro de 2026",
    titulo: "Apresentação do MERO na ERBASE",
    local: "Maragogi, AL",
    descricao: "Apresentei o mapa interativo do Campus Lagarto na Escola Regional de Computação Bahia, Alagoas e Sergipe.",
  },
  {
    data: "2025",
    periodo: "2025",
    titulo: "Ingresso no Laboratório MOREA",
    local: "IFS Campus Lagarto",
    descricao: "Entrei no laboratório e comecei a desenvolver o MERO. Hoje atuo no MOREA como desenvolvedor e pesquisador.",
  },
  {
    data: "2024-10",
    periodo: "Outubro de 2024",
    titulo: "Graduação em Sistemas de Informação",
    local: "IFS Campus Lagarto",
    descricao: "Iniciei o bacharelado, que sigo cursando, e passei a atuar como desenvolvedor freelancer.",
  },
  {
    data: "2022",
    periodo: "2022",
    titulo: "Primeiros estudos em programação",
    local: "Ensino médio",
  },
];

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="section trajectory" aria-labelledby="trajetoria-titulo">
      <div className="shell">
        <h2 id="trajetoria-titulo" data-reveal>Trajetória<span>.</span></h2>
        <ol className="trajectory-list" role="list">
          {marcos.map(({ data, periodo, titulo, local, descricao }) => (
            <li className="trajectory-item" data-reveal key={data}>
              <time dateTime={data}>{periodo}</time>
              <article className="trajectory-card">
                <p className="trajectory-location">{local}</p>
                <h3>{titulo}</h3>
                {descricao && <p>{descricao}</p>}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
