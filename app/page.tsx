import {
  awards,
  conferencePublications,
  news,
  projects,
  selectedPublications,
  service,
} from "./data";

const focusAreas = [
  "High-performance control of multiphase motor drives",
  "Fault-tolerant operation under asymmetric constraints",
  "Hybrid SiC/Si propulsion inverters",
  "Medium-voltage DC electric propulsion architectures",
];

function MediaFrame({ path, label, className = "" }: { path: string; label: string; className?: string }) {
  return (
    <div
      className={`media-frame ${className}`}
      style={{ backgroundImage: `url('${path}')` }}
      role="img"
      aria-label={`${label}. Replaceable image path: ${path}`}
    >
      <span>{path.replace(/^\//, "")}</span>
    </div>
  );
}

function SectionHeading({ kicker, title, note }: { kicker: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {note ? <p className="section-note">{note}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Shusen Ni home">SHUSEN NI</a>
        <nav aria-label="Main navigation">
          <a href="#biography">Biography</a>
          <a href="#news">News</a>
          <a href="#publications">Publications</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#awards">Awards</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <aside className="profile-card">
          <div
            className="portrait-placeholder"
            style={{ backgroundImage: "url('/assets/profile/profile.jpg')" }}
            role="img"
            aria-label="Portrait of Shusen Ni. Replace public/assets/profile/profile.jpg."
          >
            <span>SN</span>
          </div>
          <h1>Shusen Ni</h1>
          <p className="role">Ph.D. Candidate in Electrical Engineering</p>
          <p className="affiliation">Tsinghua University</p>
          <div className="profile-meta">
            <span>Advisor: Prof. Zedong Zheng</span>
            <span>Beijing, China</span>
          </div>
          <div className="contact-row">
            <a href="mailto:nss22@mails.tsinghua.edu.cn">Email</a>
            <a href="/assets/cv/Shusen_Ni_Academic_CV.pdf">CV</a>
          </div>
        </aside>

        <div className="hero-copy" id="biography">
          <p className="eyebrow">Biography</p>
          <h2>Building reliable, efficient electric drives for demanding mobility systems.</h2>
          <p>
            I am a Ph.D. candidate in Electrical Engineering at Tsinghua University,
            advised by Prof. Zedong Zheng. I received my B.Eng. degree in Electrical
            Engineering and Automation from Shandong University, where I ranked first
            among 241 students for three consecutive years.
          </p>
          <p>
            My research centers on high-performance and fault-tolerant control of
            multiphase motor drives. I develop control methods, converter topologies,
            and system architectures for marine electric propulsion, medium-voltage DC
            systems, and in-wheel motor applications, connecting theoretical analysis
            with prototype, bench, and vehicle-level validation.
          </p>
          <p>
            My work has appeared in IEEE Transactions on Power Electronics and IEEE
            Transactions on Industrial Electronics, and has received paper and
            presentation awards at ICEMS, PEAS, and other international venues.
          </p>
          <div className="focus-grid" aria-label="Research focus areas">
            {focusAreas.map((area, index) => (
              <div className="focus-item" key={area}>
                <span>0{index + 1}</span>
                <p>{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream" id="news">
        <SectionHeading
          kicker="News"
          title="Recent milestones"
          note="A compact chronology in the style of the reference site, using only CV-verified events."
        />
        <div className="news-list">
          {news.map((group) => (
            <div className="news-year" key={group.year}>
              <h3>{group.year}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-light" id="publications">
        <SectionHeading
          kicker="Selected publications"
          title="Control, conversion, and resilient operation"
          note="Selected journal work is shown with replaceable figures; the complete conference list follows below."
        />
        <div className="publication-list">
          {selectedPublications.map((paper) => (
            <article className="publication-card" key={paper.id}>
              <MediaFrame path={paper.image} label={paper.title} />
              <div className="publication-copy">
                <p className="paper-meta">{paper.id} · {paper.venue} · {paper.year}</p>
                <h3>{paper.title}</h3>
                <p className="authors">{paper.authors}</p>
                <p className="paper-summary">{paper.summary}</p>
                <a className="text-link" href={paper.href} target="_blank" rel="noreferrer">DOI ↗</a>
              </div>
            </article>
          ))}
        </div>

        <div className="manuscript-callout">
          <p className="paper-meta">Manuscript under review</p>
          <h3>Stability Analysis and Controller Design of Novel Asymmetrical Six-Phase OEW-Motor Drive for MVDC Applications</h3>
          <p>Shusen Ni et al. · Submitted to IEEE Transactions on Power Electronics · Second round</p>
        </div>

        <details className="conference-list">
          <summary>View all seven conference papers</summary>
          <div>
            {conferencePublications.map((paper) => (
              <article className="conference-item" key={paper.id}>
                <p>{paper.id}</p>
                <div>
                  <p className="paper-meta">{paper.venue} · {paper.year}</p>
                  <h3>{paper.title}</h3>
                  <p className="authors">{paper.authors}</p>
                  {paper.award ? <strong>{paper.award}</strong> : null}
                </div>
                <a href={paper.href} target="_blank" rel="noreferrer" aria-label={`Open DOI for ${paper.id}`}>↗</a>
              </article>
            ))}
          </div>
        </details>
      </section>

      <section className="section section-dark" id="projects">
        <SectionHeading
          kicker="Research projects"
          title="From control theory to propulsion systems"
          note="Role across all four projects: Core Student Researcher."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <MediaFrame path={project.image} label={project.short} className="project-media" />
              <div className="project-copy">
                <p className="paper-meta">0{index + 1} · {project.period}</p>
                <h3>{project.title}</h3>
                <p className="project-program">{project.program}</p>
                <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-cream" id="experience">
        <SectionHeading
          kicker="Experience"
          title="Education, teaching, and engineering practice"
        />
        <div className="experience-columns">
          <article className="experience-block">
            <p className="block-label">Education</p>
            <h3>Ph.D., Electrical Engineering</h3>
            <p>Tsinghua University · 2022 - 2027</p>
            <p className="muted">GPA: 3.9/4.0 · Advisor: Prof. Zedong Zheng</p>
            <hr />
            <h3>B.Eng., Electrical Engineering and Automation</h3>
            <p>Shandong University · 2018 - 2022</p>
            <p className="muted">GPA: 94.2/100 · Rank: 1/241 for three consecutive years</p>
          </article>
          <article className="experience-block">
            <p className="block-label">Teaching</p>
            <h3>Electric Machinery</h3>
            <p>Tsinghua University · Teaching Assistant · 2023 - 2026</p>
            <p className="muted">Supported lectures, homework, experiments, and hands-on transformer design.</p>
            <hr />
            <h3>Electric Machine Design, Analysis, and Control</h3>
            <p>Tsinghua University · Teaching Assistant · 2023 - 2025</p>
            <p className="muted">Mentored students from conceptual design to hardware prototyping and troubleshooting.</p>
          </article>
          <article className="experience-block accent-block">
            <p className="block-label">Industry</p>
            <h3>Dongfeng Motor Corporation R&D General Institute</h3>
            <p>New Energy Vehicle Electric Drive Department · Jul.-Sep. 2024</p>
            <p className="muted">Diagnosed high-speed motor temperature-estimation bias and validated corrections that improved observation accuracy by more than 50%.</p>
          </article>
        </div>

        <div className="mentoring">
          <p className="block-label">Mentoring</p>
          <p className="mentoring-intro">Assisted my advisor in mentoring three students across machine design, intelligent control, and inverter control.</p>
          <div className="mentoring-grid">
            <article><span>2024</span><h3>Xiaohan Sun</h3><p>Fractional-slot nine-phase and three-phase motor comparison; work resulted in one CIEEC 2026 conference paper.</p></article>
            <article><span>2023 - 2025</span><h3>Yongbo Li</h3><p>High-performance multiphase motor control using deep reinforcement learning.</p></article>
            <article><span>2022 - 2023</span><h3>Huiping Li</h3><p>High-performance multiphase inverter control.</p></article>
          </div>
        </div>
      </section>

      <section className="section section-light" id="awards">
        <SectionHeading
          kicker="Awards"
          title="Recognition across research and education"
        />
        <div className="awards-grid">
          {awards.map(([year, title, source]) => (
            <article className="award-item" key={`${year}-${title}`}>
              <span>{year}</span>
              <h3>{title}</h3>
              <p>{source}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section service-section" id="service">
        <SectionHeading kicker="Academic service" title="Contributing to the research community" />
        <div className="service-list">
          {service.map(([period, role, venue]) => (
            <article key={`${period}-${venue}`}>
              <span>{period}</span><strong>{role}</strong><p>{venue}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s discuss multiphase drives, electric propulsion, and fault-tolerant control.</h2>
        <div className="contact-details">
          <a href="mailto:nss22@mails.tsinghua.edu.cn">nss22@mails.tsinghua.edu.cn ↗</a>
          <p>+86 156 6267 8696</p>
          <p>Department of Electrical Engineering, Tsinghua University</p>
        </div>
      </section>

      <footer>
        <p>© 2026 Shusen Ni</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
