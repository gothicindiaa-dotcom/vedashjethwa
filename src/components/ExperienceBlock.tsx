import { aboutText, experienceJobs, skills, tools } from '@/data/experience';
import { capcutLogo, canvaLogo, filmoraLogo, photoshopLogo, vnLogo, alightMotionLogo } from '@/data/links';
import { ScrollEdge } from '@/components/SiteHeader';

const toolLogos: Record<string, string> = {
  CapCut: capcutLogo,
  VN: vnLogo,
  Filmora: filmoraLogo,
  Canva: canvaLogo,
  Photoshop: photoshopLogo,
  'Alight Motion': alightMotionLogo,
};

const toolFallbacks: Record<string, string> = {
  CapCut: 'CC',
  VN: 'VN',
  Filmora: 'F',
  Canva: 'C',
  Photoshop: 'Ps',
  'Alight Motion': 'A',
};

export function ExperienceBlock({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`experience-block ${standalone ? 'experience-block--standalone' : ''}`} id={standalone ? undefined : 'experience'}>
      <div className="experience-block-inner">
        <h1 className="experience-heading">EXPERIENCE</h1>

        <div className="experience-block-part">
          <div className="experience-block-label">ABOUT ME <span /></div>
          <p className="experience-about">{aboutText}</p>
        </div>

        <div className="experience-block-part">
          <div className="experience-block-label">SOFTWARE SKILLS <span /></div>
          <div className="tool-grid">
            {tools.map((tool) => {
              const logo = toolLogos[tool.name];
              return (
                <button className={`tool-item tool-item--${tool.name.toLowerCase().replace(/ /g, '-')}`} type="button" key={tool.name} data-tooltip={tool.name} aria-label={tool.name}>
                  <span className="tool-tile">{logo ? <img src={logo} alt="" /> : <span>{toolFallbacks[tool.name]}</span>}</span>
                  <span className="tool-name">{tool.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="experience-block-part experience-block-part--jobs">
          <div className="experience-block-label experience-block-label--split">EXPERIENCE <span className="experience-years">2 YEARS</span></div>
          <div className="experience-timeline">
            {experienceJobs.map((job) => (
              <article className="experience-job" key={job.id}>
                <span className="experience-job-line" />
                <div className="experience-job-top">
                  <span className="job-initials">{job.initials}</span>
                  <div className="job-details">
                    <div className="job-date-row"><span className="job-date">{job.dates}</span><span className="job-chip">{job.duration}</span>{job.tag && <span className={`job-chip job-chip--${job.tag.toLowerCase()}`}>{job.tag}</span>}</div>
                    <h2>{job.role}</h2>
                    <div className="job-company">{job.company}</div>
                    {job.description && <p>{job.description}</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="experience-block-part">
          <div className="experience-block-label">SKILLS <span /></div>
          <div className="skill-pills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </div>

        <div className="section-index">02 —— EXPERIENCE</div>
      </div>
      <ScrollEdge />
    </section>
  );
}
