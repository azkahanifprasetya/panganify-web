import { useState } from 'react';
import { defaultContent } from '../contentDefaults.js';
import FeatureIcon from './FeatureIcon.jsx';

const labels = ['Rencanakan', 'Telusuri', 'Periksa', 'Manfaatkan', 'Bantu', 'Pelajari'];

export default function Hero() {
  const { appUrl, features, hero, logo } = defaultContent;
  const [selected, setSelected] = useState(0);
  const feature = features[selected];
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy reveal">
          <div className="eyebrow"><i className="dot" /> FOOD TECHNOLOGY / SOCIAL IMPACT</div>
          <h1>{hero.line1}<br/><em>{hero.line2}</em><br/>{hero.line3}<span className="hero-period">.</span></h1>
          <p>{hero.description}</p>
          <div className="actions">
            <a className="btn" href={appUrl} target="_blank" rel="noopener noreferrer">Jelajahi Panganify <span>↗</span></a>
            <a className="btn alt" href="#features">Kenali ekosistem <span>↓</span></a>
          </div>
          <div className="hero-proof"><span className="proof-icon" aria-hidden="true">✳</span><div><strong>Innovation for people & planet</strong><small>Inovasi mahasiswa · Berorientasi pada dampak sosial</small></div></div>
        </div>
        <div className="hero-product reveal">
          <div className="product-top"><div className="product-brand"><img src={logo} alt=""/> Panganify <span>/ Ecosystem</span></div><span className="live-label"><i/> Concept preview</span></div>
          <div className="product-body">
            <div className="product-sidebar" aria-label="Pilih modul ekosistem">
              <span className="product-label">EXPLORE MODULES</span>
              {features.map((f, i) => <button type="button" key={f.icon} className={i === selected ? 'module active' : 'module'} aria-pressed={i === selected} aria-label={f.title} onClick={() => setSelected(i)}><FeatureIcon name={f.icon}/><span>{labels[i]}</span></button>)}
            </div>
            <div className="product-main" aria-live="polite">
              <div className="product-minihead"><span>MODULE / 0{selected + 1}</span><span>✳</span></div>
              <div className="product-illustration" key={feature.icon} aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><span className="orbit-dot one"/><span className="orbit-dot two"/><span className="orbit-dot three"/><div className="product-core"><FeatureIcon name={feature.icon}/></div></div>
              <span className="product-label">{feature.category}</span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
              <div className="module-progress" aria-hidden="true">{features.map((f,i)=><span key={f.icon} className={selected === i ? 'current' : ''}/>)}</div>
            </div>
          </div>
          <div className="product-bottom"><div><span className="product-label">ONE CONNECTED ECOSYSTEM</span><strong>6 solusi · 1 tujuan</strong></div><a href="#features" aria-label="Lihat semua fitur">↘</a></div>
        </div>
      </div>
    </section>
  );
}
