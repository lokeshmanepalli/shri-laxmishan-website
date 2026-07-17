import { useInView } from '../hooks/useInView';

const RECOGNITIONS = [
  { seal: '🏛', body: 'Ministry of MSME · Govt. of India', title: 'Udyam Registration',       num: 'UDYAM-TN-07-0145149',              desc: 'Officially registered as a Micro Enterprise under the Ministry of Micro, Small and Medium Enterprises, Government of India.' },
  { seal: '📋', body: 'GST · Govt. of India',              title: 'GST Registration',          num: '33ETLPS8351C1ZG',                  desc: 'Goods and Services Tax registered institution — fully compliant with Government of India taxation and regulatory frameworks.' },
  { seal: '🔬', body: 'NIC Code 72200 · Services',         title: 'Scientific R&D Institution', num: 'NIC 72 — Social Sciences & Humanities', desc: 'Classified under National Industry Classification for Research and Experimental Development on Social Sciences and Humanities.' },
];

export default function Recognitions() {
  const [ref, inView] = useInView();

  return (
    <section id="recognitions" className="recognitions">
      <div className="recognitions-bg" />
      <div className="container">
        <div className="recognitions-header">
          <div>
            <div className="section-eyebrow">Credentials</div>
            <h2 className="section-title">Officially Recognized &<br />Government Certified</h2>
          </div>
          <p className="section-lead">
            Shri Laxmishan Research Infotech operates under full compliance with
            Government of India registrations, establishing institutional credibility and trust.
          </p>
        </div>
        <div className="recognitions-grid" ref={ref}>
          {RECOGNITIONS.map(({ seal, body, title, num, desc }, i) => (
            <div key={title} className={`recognition-card reveal reveal-delay-${i + 1}${inView ? ' visible' : ''}`}>
              <div className="recognition-seal">{seal}</div>
              <div className="recognition-body">{body}</div>
              <h3 className="recognition-title">{title}</h3>
              <div className="recognition-num">{num}</div>
              <p className="recognition-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
