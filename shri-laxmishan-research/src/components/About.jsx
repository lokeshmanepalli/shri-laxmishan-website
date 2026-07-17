import { useInView } from '../hooks/useInView';

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <div className="about-grid">

          {/* Left — Director card + lab photo */}
          <div className={`reveal${inView ? ' visible' : ''}`}>
            <div className="director-card">
              <div className="director-card-top">
                <div className="director-avatar">S</div>
                <div>
                  <div className="director-name">Dr. Shanmugan Sengottaiyan</div>
                  <div className="director-title-tag">Founder & Director</div>
                </div>
              </div>
              <div className="director-card-body">
                <p className="director-bio">
                  A distinguished scientist recognized among the top 2% of scientists globally,
                  Dr. Shanmugan Sengottaiyan brings decades of expertise in scientific research,
                  academic mentorship, and interdisciplinary inquiry. His leadership drives the
                  institute's mission to produce world-class, impactful research.
                </p>
                <div className="director-meta">
                  <div className="director-meta-row">
                    <span className="director-meta-icon">📍</span>
                    Coimbatore, Tamil Nadu, India
                  </div>
                  <div className="director-meta-row">
                    <span className="director-meta-icon">✉</span>
                    s.shanmugam1982@gmail.com
                  </div>
                  <div className="director-meta-row">
                    <span className="director-meta-icon">📞</span>
                    +91 98652 58522
                  </div>
                  <div className="director-meta-row">
                    <span className="director-meta-icon">🏛</span>
                    UDYAM-TN-07-0145149
                  </div>
                </div>
              </div>
            </div>

            {/* Lab photo */}
            <div className="lab-photo-block">
              <img src="/images/lab-photo.jpg" alt="Shri Laxmishan Research Lab — Researchers at work" />
              <div className="lab-photo-caption">
                <span>Inside the Lab</span>
                Researchers actively working at Shri Laxmishan Research Infotech
              </div>
            </div>
          </div>

          {/* Right — About content */}
          <div className={`about-content reveal reveal-delay-2${inView ? ' visible' : ''}`}>
            <div className="section-eyebrow">About the Institute</div>
            <h2 className="section-title">
              Where Rigorous Research Meets Meaningful Impact
            </h2>
            <p className="about-para">
              Shri Laxmishan Research Infotech is a Government of India registered research
              institution based in Coimbatore, Tamil Nadu. Established in 2026 and recognized
              under the MSME Udyam Registration framework, the institute is dedicated to
              advancing knowledge across social sciences, humanities, and interdisciplinary
              research domains.
            </p>
            <p className="about-para">
              Under the leadership of Dr. Shanmugan Sengottaiyan — a globally recognized
              top 2% scientist — the institute provides a rigorous intellectual environment
              for scholars, researchers, and PhD candidates, supporting them from foundational
              research conception all the way through to international publication.
            </p>
            <p className="about-para">
              The institute's name reflects its founding philosophy: <em>Laxmishan</em> — a
              blend of Goddess Lakshmi (knowledge and prosperity) and the founder's own name —
              symbolizing an institution rooted in heritage yet forward-looking in science and technology.
            </p>

            <div className="vm-grid">
              <div className="vm-card">
                <div className="vm-icon">🔭</div>
                <div className="vm-title">Our Vision</div>
                <p className="vm-text">
                  To be a nationally recognized centre of excellence for scientific and
                  humanistic research, fostering innovation that addresses real-world challenges.
                </p>
              </div>
              <div className="vm-card">
                <div className="vm-icon">🎯</div>
                <div className="vm-title">Our Mission</div>
                <p className="vm-text">
                  To deliver rigorous, original research and provide world-class guidance to
                  scholars at every stage of their academic journey.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
