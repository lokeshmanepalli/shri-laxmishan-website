import { useInView } from '../hooks/useInView';

const SERVICES = [
  { title: 'PhD Research Guidance',        text: 'End-to-end mentorship through the PhD journey — from topic selection and proposal writing to thesis completion and viva preparation under expert scholarly supervision.' },
  { title: 'Research Paper Writing',       text: 'Professional support in drafting, structuring, and polishing high-quality research papers aligned with international journal standards and discipline-specific conventions.' },
  { title: 'Thesis & Synopsis Writing',    text: 'Comprehensive assistance with thesis structure, chapter planning, abstract writing, and producing a compelling synopsis that meets university-specific requirements.' },
  { title: 'Journal Publication Support',  text: 'Strategic guidance on journal selection, manuscript preparation, cover letter writing, and navigating reviewer feedback to achieve successful publication in reputed journals.' },
  { title: 'Research Methodology Design',  text: 'Expert consultation on selecting and applying the most appropriate qualitative, quantitative, or mixed-method research frameworks for your specific research problem.' },
  { title: 'Data Analysis & Interpretation', text: 'Hands-on support with data collection design, statistical analysis, interpretation of results, and translating findings into publication-ready outputs.' },
];

export default function Services() {
  const [ref, inView] = useInView();

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <div className="section-eyebrow">What We Offer</div>
          <h2 className="section-title">Research Support<br />at Every Stage</h2>
          <p className="section-lead">
            From the first research question to the final publication — we provide structured,
            personalized support that accelerates scholarly success.
          </p>
        </div>
        <div className="services-grid" ref={ref}>
          {SERVICES.map(({ title, text }, i) => (
            <div key={title} className={`service-card reveal reveal-delay-${(i % 3) + 1}${inView ? ' visible' : ''}`}>
              <div className="service-num">0{i + 1}</div>
              <h3 className="service-title">{title}</h3>
              <p className="service-text">{text}</p>
              <span className="service-link">Learn More →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
