import { defaultContent } from '../contentDefaults.js';

export default function CallToAction() {
  const { cta, appUrl } = defaultContent;
  return (
    <section className="cta">
      <div className="wrap">
      <div className="cta-panel">
      <div>
      <div className="eyebrow" style={{"color": "#d9f485"}}>Let’s grow together</div>
      <h2>{cta.title}</h2>
      <p>{cta.description}</p>
      </div>
      <a className="btn" href={appUrl} target="_blank" rel="noopener">Buka Panganify ↗</a>
      </div>
      </div>
      </section>
  );
}
