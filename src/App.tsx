const navigation = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Selected work' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const caseStudies = [
  {
    number: '01',
    category: 'DATA ARCHITECTURE · STATE FLEET',
    title: 'A dependable view of a changing fleet',
    description:
      'Government restructures changed vehicle ownership across source systems. I built a Databricks medallion platform and hybrid SCD model to preserve identity, history and trust across the fleet lifecycle.',
    outcome: '100% historical data integrity',
    technologies: ['Databricks', 'Delta Live Tables', 'SCD 1 & 2', 'Power BI'],
  },
  {
    number: '02',
    category: 'PERFORMANCE · PROCUREMENT',
    title: 'From overnight bottleneck to business-ready',
    description:
      'Replaced a deeply nested ADF pipeline ingesting a SOAP catalogue with parallel Spark processing, secure Key Vault access and curated dimensional data for the Glasses Guide dashboard.',
    outcome: '16 hours → under 30 minutes',
    technologies: ['PySpark', 'Azure Databricks', 'Key Vault', 'ADF'],
  },
  {
    number: '03',
    category: 'MODERNISATION · REPORTING',
    title: 'Retiring legacy reporting with confidence',
    description:
      'Moved Establishments BAU and Capital Works reporting from Oracle Ascender and Cognos into governed Databricks datasets, validating schemas, business rules and outputs with the teams who rely on them.',
    outcome: 'Two legacy reporting paths modernised',
    technologies: ['Databricks SQL', 'Data profiling', 'Unity Catalog', 'CI/CD'],
  },
  {
    number: '04',
    category: 'INTEGRATION · STATE FLEET',
    title: 'Disposal events, delivered in near real time',
    description:
      'Partnered with internal teams and Pickles to define a secure event-driven integration, align the payload contract and connect vehicle disposal events to the department platform.',
    outcome: 'Resilient, low-latency event flow',
    technologies: ['API Management', 'Service Bus', 'Logic Apps', 'REST API'],
  },
]

const skillGroups = [
  {
    title: 'Data platforms',
    skills: ['Azure Databricks', 'Delta Lake', 'Delta Live Tables', 'ADLS Gen2', 'Azure Data Factory'],
  },
  {
    title: 'Engineering',
    skills: ['Python', 'PySpark', 'Spark SQL', 'SQL', 'Batch & streaming'],
  },
  {
    title: 'Integration & delivery',
    skills: ['REST · SOAP · Graph APIs', 'API Management', 'Service Bus', 'Key Vault', 'GitHub CI/CD'],
  },
  {
    title: 'Analytics',
    skills: ['Power BI', 'DAX', 'Dimensional modelling', 'Data quality', 'Data lineage'],
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function PipelineDiagram() {
  return (
    <div className="pipeline-visual" role="img" aria-label="Data flowing through a four-layer lakehouse architecture">
      <div className="visual-topline">
        <span className="status-dot" />
        <span>PLATFORM OVERVIEW</span>
        <span className="visual-index">01 / 04</span>
      </div>
      <div className="pipeline-source">
        <span className="source-icon">↗</span>
        <span>
          <strong>Enterprise sources</strong>
          <small>APIs · systems · events</small>
        </span>
        <span className="source-pulse" />
      </div>
      <div className="pipeline-line" aria-hidden="true">
        <span />
      </div>
      <div className="pipeline-layers">
        {[
          ['01', 'Raw', 'Land'],
          ['02', 'Staging', 'Validate'],
          ['03', 'Curated', 'Model'],
          ['04', 'Insight', 'Deliver'],
        ].map(([number, name, action]) => (
          <div className="pipeline-layer" key={name}>
            <span className="layer-number">{number}</span>
            <strong>{name}</strong>
            <small>{action}</small>
          </div>
        ))}
      </div>
      <div className="visual-footer">
        <span>SECURE BY DESIGN</span>
        <span>BUILT FOR TRUST <span className="footer-spark">✳</span></span>
      </div>
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
    </div>
  )
}

function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string
  eyebrow: string
  title: string
}) {
  return (
    <div className="section-heading">
      <p className="section-kicker"><span>{index}</span>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Rajesh Jyothi, home">
            <span className="brand-mark">RJ</span>
            <span className="brand-name">RAJESH JYOTHI<span className="brand-period">.</span></span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
          <a className="header-contact" href="mailto:rajesh.rj.0608@gmail.com">
            Get in touch <ArrowIcon />
          </a>
        </header>

        <main id="main">
          <section className="hero section-wrap" id="top">
            <div className="hero-content">
              <p className="eyebrow"><span className="eyebrow-line" /> DATA ENGINEER <span className="eyebrow-divider">/</span> PERTH, AUSTRALIA</p>
              <h1>Building data<br />you can <em>trust.</em></h1>
              <p className="hero-intro">
                I’m Rajesh Jyothi — a data engineer turning complex, fragmented data into
                secure platforms and clear decisions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
                <a className="text-link" href="mailto:rajesh.rj.0608@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-footnote">
                <span className="availability-dot" />
                <span>DATA ENGINEERING · CLOUD PLATFORMS · ANALYTICS</span>
              </div>
            </div>
            <PipelineDiagram />
            <div className="hero-scroll" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
          </section>

          <section className="about-section section-wrap" id="about">
            <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Good data work is invisible. Its impact isn’t." />
            <div className="about-grid">
              <div className="about-copy">
                <p className="lead-copy">
                  For more than five years, I’ve helped teams make better decisions by
                  making their data more reliable, accessible and useful.
                </p>
                <p>
                  My work spans the full data lifecycle: shaping ingestion patterns,
                  engineering lakehouse platforms, modernising reporting and helping
                  stakeholders trust what they see. I bring a data science foundation
                  to practical engineering, with a focus on quality, lineage and
                  thoughtful delivery.
                </p>
                <p>
                  Currently, I build enterprise data solutions for the Department of
                  Housing and Works in Western Australia.
                </p>
              </div>
              <div className="impact-grid" aria-label="Career highlights">
                <article className="impact-card">
                  <span className="impact-value">5<span>+</span></span>
                  <span className="impact-label">years building<br />data solutions</span>
                </article>
                <article className="impact-card">
                  <span className="impact-value">97<span>%</span></span>
                  <span className="impact-label">faster pipeline<br />execution</span>
                </article>
                <article className="impact-card impact-card-wide">
                  <span className="impact-value">100<span>%</span></span>
                  <span className="impact-label">historical data integrity across a changing fleet</span>
                </article>
              </div>
            </div>
          </section>

          <section className="work-section section-wrap" id="work">
            <SectionHeading index="02" eyebrow="SELECTED WORK" title="Engineering that moves the needle." />
            <p className="section-intro">
              A few examples of solving real operational problems with robust data
              architecture, considered integrations and measurable outcomes.
            </p>
            <div className="case-grid">
              {caseStudies.map((study) => (
                <article className="case-card" key={study.number}>
                  <div className="case-card-top">
                    <span className="case-number">{study.number}</span>
                    <span className="case-category">{study.category}</span>
                  </div>
                  <h3>{study.title}</h3>
                  <p className="case-description">{study.description}</p>
                  <p className="case-outcome"><span aria-hidden="true">↗</span>{study.outcome}</p>
                  <ul className="tag-list" aria-label="Technologies used">
                    {study.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="experience-section section-wrap" id="experience">
            <SectionHeading index="03" eyebrow="EXPERIENCE & EDUCATION" title="A foundation in data, built over time." />
            <div className="experience-grid">
              <div className="timeline">
                <article className="timeline-item">
                  <div className="timeline-marker" />
                  <div className="timeline-heading">
                    <div>
                      <p className="timeline-date">JUNE 2021 — PRESENT <span>· PERTH, WA</span></p>
                      <h3>Data Engineer</h3>
                      <p className="timeline-company">Department of Housing and Works</p>
                    </div>
                    <span className="current-role">CURRENT</span>
                  </div>
                  <p className="timeline-description">
                    Delivering secure Azure data platforms, lakehouse pipelines, API
                    integrations and trusted reporting for government services.
                  </p>
                  <ul className="timeline-points">
                    <li>Enterprise ingestion, transformation and dimensional modelling</li>
                    <li>Data quality, historical lineage and deployment automation</li>
                    <li>Stakeholder and vendor collaboration across delivery teams</li>
                  </ul>
                </article>
                <article className="timeline-item">
                  <div className="timeline-marker" />
                  <div className="timeline-heading">
                    <div>
                      <p className="timeline-date">MARCH 2016 — MAY 2018 <span>· HYDERABAD, INDIA</span></p>
                      <h3>Data Analyst</h3>
                      <p className="timeline-company">Tata Consultancy Services</p>
                    </div>
                  </div>
                  <p className="timeline-description">
                    Built data workflows, automated batch operations and delivered
                    analytical reporting for client teams.
                  </p>
                </article>
              </div>
              <aside className="education-card">
                <p className="education-kicker">EDUCATION</p>
                <article className="education-item">
                  <span className="education-year">2021</span>
                  <div>
                    <h3>Master of IT, Data Science</h3>
                    <p>Murdoch University <span>· Perth, Australia</span></p>
                  </div>
                </article>
                <article className="education-item">
                  <span className="education-year">2015</span>
                  <div>
                    <h3>Bachelor of Electronics &amp; Communications Engineering</h3>
                    <p>JNTUH <span>· Hyderabad, India</span></p>
                  </div>
                </article>
                <div className="education-note">
                  <span aria-hidden="true">✳</span>
                  Data science thinking, engineering discipline.
                </div>
              </aside>
            </div>
          </section>

          <section className="skills-section section-wrap" aria-labelledby="skills-title">
            <div className="skills-heading">
              <p className="section-kicker"><span>04</span> TOOLKIT</p>
              <h2 id="skills-title">The tools behind<br />the outcomes.</h2>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="contact-section section-wrap" id="contact">
            <p className="section-kicker"><span>05</span> NEXT STEPS</p>
            <div className="contact-content">
              <div>
                <p className="contact-overline">HAVE A DATA CHALLENGE?</p>
                <h2>Let’s make it<br /><em>make sense.</em></h2>
              </div>
              <div className="contact-details">
                <p>I’m always glad to connect about data engineering, platform modernisation and meaningful work.</p>
                <a className="contact-email" href="mailto:rajesh.rj.0608@gmail.com">
                  rajesh.rj.0608@gmail.com <ArrowIcon />
                </a>
                <a className="contact-phone" href="tel:+61468428425">+61 468 428 425</a>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="footer-brand" href="#top">RJ<span>.</span></a>
          <p>Thoughtful data engineering, from source to insight.</p>
          <span>© 2026 RAJESH JYOTHI</span>
        </footer>
      </div>
    </>
  )
}

export default App
