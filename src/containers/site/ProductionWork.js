import React from "react";
import {Fade} from "react-reveal";
import {productionWork, openSourceWork} from "../../portfolio";

function WorkSection({id, content}) {
  return (
    <section className="site-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        {content.title}
      </h2>
      <p className="section-sub">{content.subtitle}</p>
      <div className="work-grid">
        {content.projects.map((p, i) => (
          <Fade
            bottom
            distance="24px"
            duration={600}
            delay={i * 120}
            key={p.name}
          >
            <article className="card work-card">
              <div className="card-head">
                {p.image ? (
                  <img src={p.image} alt="" className="tile-56" />
                ) : (
                  <span className="tile-56 tile-icon" aria-hidden="true">
                    <i className={p.icon}></i>
                  </span>
                )}
                <h3>{p.name}</h3>
              </div>
              <h4 className="card-label">Problem</h4>
              <p>{p.problem}</p>
              <h4 className="card-label">What I built</h4>
              <ul className="bullets">
                {p.built.map(b => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <h4 className="card-label">{p.resultLabel || "Result"}</h4>
              <ul className="results">
                {p.results.map(r => (
                  <li key={r}>
                    <i className="fas fa-check" aria-hidden="true"></i>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <ul className="chips" aria-label={`${p.name} tech stack`}>
                {p.stack.map(s => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {p.link && (
                <a
                  className="text-link card-link"
                  href={p.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.link.text}
                </a>
              )}
            </article>
          </Fade>
        ))}
      </div>
    </section>
  );
}

export default function ProductionWork() {
  return <WorkSection id="work" content={productionWork} />;
}

export function OpenSourceWork() {
  return <WorkSection id="open-source" content={openSourceWork} />;
}
