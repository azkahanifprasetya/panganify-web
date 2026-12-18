import { useState } from 'react';
import { defaultContent } from '../contentDefaults.js';
import FeatureIcon from './FeatureIcon.jsx';
const filters = [{label:'Semua fitur', keys: []}, {label:'Perencanaan & keamanan', keys:['planning','scanner']}, {label:'Transparansi & lingkungan', keys:['blockchain','recycle']}, {label:'Sosial & edukasi', keys:['emergency','education']}];
export default function Features() {
  const { features, appUrl } = defaultContent;
  const [filter, setFilter] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const visible = features.filter(f => !filter || filters[filter].keys.includes(f.icon));
  return <section id="features" className="features-section"><div className="wrap">
    <div className="section-head"><div><div className="eyebrow">02 / Ekosistem digital</div><h2>Enam solusi.<br/>Satu ekosistem.</h2></div><p>Kenali cara Panganify menghubungkan berbagai kebutuhan pangan dalam satu pendekatan digital yang terpadu.</p></div>
    <div className="filter-row" role="group" aria-label="Filter fitur">{filters.map((f,i)=><button key={f.label} type="button" aria-pressed={filter===i} className={filter===i?'filter selected':'filter'} onClick={()=>{setFilter(i);setExpanded(null);}}>{f.label}</button>)}</div>
    <div className="cards">{visible.map(f => { const i=features.indexOf(f);const open=expanded===f.icon;return <article className={`feature feature-${f.icon}`} key={f.icon}><div className="feature-top"><div className="symbol"><FeatureIcon name={f.icon}/></div><span className="feature-number">/ 0{i+1}</span></div><div className="tag">{f.category}</div><h3>{f.title}</h3><p>{f.description}</p><button className="feature-action" type="button" aria-expanded={open} aria-controls={`detail-${f.icon}`} onClick={()=>setExpanded(open?null:f.icon)}>{open?'Tutup informasi':'Jelajahi fitur'} <span>{open?'−':'↗'}</span></button><div id={`detail-${f.icon}`} hidden={!open} className="feature-detail"><p>Modul ini merupakan bagian dari konsep ekosistem Panganify. Lihat ketersediaan fitur pada aplikasi asli.</p><a href={appUrl} target="_blank" rel="noopener noreferrer">Buka aplikasi Panganify ↗</a></div></article>;})}</div>
  </div></section>;
}
