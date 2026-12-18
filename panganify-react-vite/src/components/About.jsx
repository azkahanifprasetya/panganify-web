import { defaultContent } from '../contentDefaults.js';

export default function About() {
  const { about } = defaultContent;
  return (
    <section className="about" id="about">
      <div className="wrap split">
      <div>
      <div className="eyebrow">01 / Tentang kami</div>
      <h2>{about.title}</h2>
      <p>{about.description}</p>
      <div className="award"><strong>🏅 Bronze Medal · Indonesia Inventors Day 2026</strong>
      <p>Prestasi inovasi Panganify oleh tim mahasiswa UMS. <a href="https://pti.ums.ac.id/inovasi-panganify-bawa-mahasiswa-pti-ums-raih-bronze-medal-di-ajang-the-13th-indonesia-inventors-day-iid-2026/" target="_blank" rel="noopener">Baca publikasi UMS ↗</a>
      </p>
      </div>
      </div>
      <div className="panel">
      <div className="point">
      <span>01</span>
      <div>
      <h3>Visi</h3>
      <p>{about.vision}</p>
      </div>
      </div>
      <div className="point">
      <span>02</span>
      <div>
      <h3>Misi</h3>
      <p>{about.mission}</p>
      </div>
      </div>
      <div className="point">
      <span>03</span>
      <div>
      <h3>Dampak yang dituju</h3>
      <p>{about.impact}</p>
      </div>
      </div>
      </div>
      </div>
      </section>
  );
}
