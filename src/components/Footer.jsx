const YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-logo-row">
              <img src="/images/logo.png" alt="Logo" className="footer-logo-img" />
              <div>
                <div className="footer-brand-name">Shri Laxmishan Research Infotech</div>
                <div className="footer-brand-sub">Research · Innovation</div>
              </div>
            </div>
            <p className="footer-brand-desc">
              A Government of India registered research institution dedicated to advancing
              knowledge across social sciences, humanities, and interdisciplinary domains.
              Coimbatore, Tamil Nadu.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {[['#home','Home'],['#about','About the Institute'],['#research','Research Areas'],['#services','Services'],['#recognitions','Recognitions'],['#contact','Contact Us']].map(([href, label]) => (
                <li key={href}>
                  <a href={href} onClick={e => { e.preventDefault(); scrollTo(href); }}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-contact-item"><span className="footer-contact-icon">📍</span>Erode, Tamil Nadu — 638504</div>
            <div className="footer-contact-item"><span className="footer-contact-icon">✉</span><a href="mailto:s.shanmugam1982@gmail.com" style={{ color: 'inherit' }}>s.shanmugam1982@gmail.com</a></div>
            <div className="footer-contact-item"><span className="footer-contact-icon">📞</span><a href="tel:+919865258522" style={{ color: 'inherit' }}>+91 98652 58522</a></div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {YEAR} Shri Laxmishan Research Infotech. All rights reserved.</p>
          <p className="footer-reg">UDYAM · <span>UDYAM-TN-07-0145149</span> &nbsp;|&nbsp; GST · <span>33ETLPS8351C1ZG</span></p>
        </div>
      </div>
    </footer>
  );
}
