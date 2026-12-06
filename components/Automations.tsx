import profile from "../data/profile.json";

type Automation = {
  title: string;
  stack: string;
  problem: string;
  solution: string;
  status: string;
  link?: string;
};

export function Automations({ soft = false }: { soft?: boolean }) {
  const automations = profile.automations as Automation[];
  return (
    <section
      className={soft ? "section section-soft" : "section"}
      aria-labelledby="automacoes"
    >
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Automação na prática</p>
          <h2 id="automacoes">Ferramentas criadas a partir da rotina.</h2>
          <p className="section-intro">
            Cada uma nasceu de um problema recorrente no Service Desk. O código
            das ferramentas usadas em ambiente corporativo é privado; aqui estão
            o problema, a solução e o estágio real de cada uma.
          </p>
        </div>
        <div className="automation-grid">
          {automations.map((item, index) => (
            <article className="automation-card" key={item.title}>
              <span className="section-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{item.title}</h3>
              <p className="automation-stack">{item.stack}</p>
              <dl>
                <div>
                  <dt>Problema</dt>
                  <dd>{item.problem}</dd>
                </div>
                <div>
                  <dt>Solução</dt>
                  <dd>{item.solution}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{item.status}</dd>
                </div>
              </dl>
              {item.link ? (
                <a
                  className="text-link"
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver no GitHub <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section className="highlights" aria-label="Números da trajetória">
      <dl className="container highlights-grid">
        {profile.highlights.map((item) => (
          <div key={item.value}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
