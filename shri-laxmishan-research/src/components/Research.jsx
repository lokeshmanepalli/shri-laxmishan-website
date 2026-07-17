import { useInView } from '../hooks/useInView';

const AREAS = [
  { icon: '🧑‍🤝‍🧑', title: 'Social Sciences Research',      text: 'Rigorous empirical and theoretical investigation into social structures, human behaviour, institutions, and societal dynamics across contemporary and historical contexts.' },
  { icon: '📚', title: 'Humanities & Cultural Studies',   text: 'In-depth scholarly exploration of language, literature, philosophy, history, and cultural phenomena, contributing to the global humanities knowledge base.' },
  { icon: '🔬', title: 'Applied Research Methodology',    text: 'Development and refinement of research frameworks, quantitative-qualitative methods, and mixed-method approaches suited for complex interdisciplinary questions.' },
  { icon: '📊', title: 'Data-Driven Research',            text: 'Integration of computational and analytical tools with traditional research paradigms to unlock deeper insights from large-scale social and behavioural datasets.' },
  { icon: '🤝', title: 'Interdisciplinary Studies',       text: 'Bridging disciplinary boundaries to tackle complex problems that require simultaneous insights from science, humanities, technology, and policy domains.' },
  { icon: '🏆', title: 'Research Training & Education',   text: 'Structured mentorship programmes guiding scholars through PhD pathways, journal publication pipelines, and academic writing excellence.' },
];

export default function Research() {
  const [ref, inView] = useInView();

  return (
    <section id="research" className="research">
      <div className="container">
        <div className="research-header">
          <div>
            <div className="section-eyebrow">Research Focus</div>
            <h2 className="section-title">Our Areas of<br />Scientific Inquiry</h2>
          </div>
          <p className="section-lead" style={{ paddingTop: 6 }}>
            Our research spans the breadth of social sciences and humanities, combining
            classical scholarship with modern analytical rigour to produce findings that
            matter — locally and globally.
          </p>
        </div>
        <div className="research-grid" ref={ref}>
          {AREAS.map(({ icon, title, text }, i) => (
            <div key={title} className={`research-card reveal reveal-delay-${(i % 3) + 1}${inView ? ' visible' : ''}`}>
              <div className="research-card-icon">{icon}</div>
              <div className="research-card-num">0{i + 1}</div>
              <h3 className="research-card-title">{title}</h3>
              <p className="research-card-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
