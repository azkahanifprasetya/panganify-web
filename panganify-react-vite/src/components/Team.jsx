import { defaultContent } from '../contentDefaults.js';

const advisoryRoles = ['MENTOR', 'SUPERVISOR'];
const executiveRoles = ['CMO', 'CFO', 'CTO', 'COO'];

function RoleCard({ member, variant = 'executive' }) {
  if (!member) return null;
  return (
    <article className={`team-photo-card org-card org-card--${variant}`}>
      <div className="team-portrait org-portrait">
        <img
          src={member.photo}
          alt={`Foto ${member.name}, ${member.role}`}
          width="600"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="team-card-info org-card-info">
        <span className="team-role-label">{member.role}</span>
        <h4>{member.name}</h4>
        {variant !== 'advisor' && (
          <p className="team-role-title">{member.title}</p>
        )}
        <p className="team-role-description">{member.description}</p>
      </div>
    </article>
  );
}

export default function Team() {
  const { team } = defaultContent;
  const findRole = role => team.find(member => member.role === role);
  const advisors = advisoryRoles.map(findRole).filter(Boolean);
  const executives = executiveRoles.map(findRole).filter(Boolean);

  return (
    <section className="team" id="team" aria-labelledby="team-heading">
      <div className="wrap team-wrap">
        <div className="heading">
          <div className="eyebrow">Our leadership</div>
          <h2 id="team-heading">Struktur Organisasi Panganify</h2>
          <p>Pembinaan, pengawasan, dan lima peran kepemimpinan untuk masa depan pangan.</p>
        </div>
        <div className="org-chart">
          <div className="org-advisory" aria-labelledby="advisory-heading">
            <h3 id="advisory-heading" className="org-group-label">Pembinaan &amp; Pengawasan</h3>
            <div className="org-advisory-grid">
              {advisors.map(member => <RoleCard key={member.role} member={member} variant="advisor" />)}
            </div>
          </div>
          <div className="org-executive" aria-labelledby="executive-heading">
            <h3 id="executive-heading" className="org-group-label">Executive Leadership</h3>
            <div className="org-ceo-wrap">
              <RoleCard member={findRole('CEO')} variant="ceo" />
            </div>
            <p className="org-mobile-label">Tim eksekutif di bawah CEO</p>
            <div className="org-report-grid" aria-label="Tim eksekutif di bawah CEO">
              {executives.map(member => <RoleCard key={member.role} member={member} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
