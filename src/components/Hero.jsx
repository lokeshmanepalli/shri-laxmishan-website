const STATS = [
  { number: '2026',  label: 'Year Established' },
  { number: 'MSME',  label: 'Udyam Registered' },
  { number: 'GST',   label: 'Govt. Certified' },
  { number: 'Micro', label: 'Enterprise Type' },
];

const CREDS = [
  { icon: '🏛', label: 'Udyam Registration', value: 'Govt. of India · MSME', num: 'UDYAM-TN-07-0145149' },
  { icon: '📋', label: 'GST Registration',   value: 'Goods & Services Tax',  num: '33ETLPS8351C1ZG' },
  { icon: '📍', label: 'Location',            value: 'Erode, Tamil Nadu', num: 'PIN 638504' },
  { icon: '🔬', label: 'Research Activity',   value: 'Social Sciences & Humanities', num: 'NIC Code: 72200' },
];

export default function Hero() {
  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-bg-gradient" />
        <div className="container">
          <div className="hero-inner">
            {/* Left */}
            <div>
              <div className="hero-badge-row">
                <span className="hero-badge"><span className="hero-badge-dot" />UDYAM Registered</span>
                <span className="hero-badge">GST Certified</span>
                <span className="hero-badge">Est. 2026</span>
              </div>
              <h1 className="hero-title">
                Shri <span className="hero-title-gold">Laxmishan</span><br />
                Research Infotech
              </h1>
              <p className="hero-subtitle">
                A Government of India registered research institution dedicated to advancing
                knowledge in social sciences, humanities, and interdisciplinary research —
                based in Coimbatore, Tamil Nadu.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => scrollTo('#research')}>Explore Research</button>
                <button className="btn-outline" onClick={() => scrollTo('#contact')}>Get Consultation</button>
              </div>
            </div>

            {/* Right — Credential panel */}
            <div className="hero-cred-panel">
              <div className="hero-cred-title">Institute Credentials</div>
              {CREDS.map(({ icon, label, value, num }) => (
                <div className="hero-cred-item" key={label}>
                  <div className="hero-cred-icon">{icon}</div>
                  <div>
                    <div className="hero-cred-label">{label}</div>
                    <div className="hero-cred-value">{value}</div>
                    <div className="hero-cred-num">{num}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="hero-stats">
        <div className="container">
          <div className="hero-stats-grid">
            {STATS.map(({ number, label }) => (
              <div className="hero-stat" key={label}>
                <div className="hero-stat-number">{number}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
