import { portfolio, sectionAvailable, type PortfolioContent, type SectionId } from "../../data/portfolio";

function Pending({ children }: { children: React.ReactNode }) {
  return <p className="content-pending">{children}</p>;
}
function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in new tab)</span></a>;
}
function Tags({ values }: { values: string[] }) {
  return values.length ? <ul className="content-tags" aria-label="Technologies">{values.map(value => <li key={value}>{value}</li>)}</ul> : null;
}
function Picture({ image }: { image: { src: string; alt: string } }) {
  return <img src={image.src} alt={image.alt} loading="lazy" className="content-image" />;
}
export default function PortfolioSection({ id, content = portfolio }: { id: SectionId; content?: PortfolioContent }) {
  if (!sectionAvailable(id, content)) return null;
  const { profile, skills, projects, experience, achievements, contact } = content;
  switch (id) {
    case "about": return <div className="portfolio-content"><h3>{profile.name}</h3><p className="content-headline">{profile.headline}</p>{profile.avatar && <Picture image={profile.avatar} />}{profile.biography ? <p>{profile.biography}</p> : <Pending>Biography pending verified owner content.</Pending>}{profile.location && <p>Location: {profile.location}</p>}{!!profile.interests?.length && <><h4>Interests</h4><ul>{profile.interests.map(value => <li key={value}>{value}</li>)}</ul></>}{profile.philosophy && <><h4>Working philosophy</h4><p>{profile.philosophy}</p></>}{!!profile.education?.length && <><h4>Education</h4><ul>{profile.education.map(entry => <li key={`${entry.institution}-${entry.startDate}`}><strong>{entry.degree}</strong><br />{entry.institution}<br /><span className="content-meta">{entry.startDate} — {entry.endDate ?? "End date pending verification"}{entry.gpa ? ` · GPA ${entry.gpa}` : ""}</span></li>)}</ul></>}</div>;
    case "skills": return <div className="portfolio-content">{skills.length ? <ul className="content-list">{skills.map(skill => <li key={skill.id}><h3>{skill.name}</h3><p className="content-meta">{skill.category}</p>{skill.description && <p>{skill.description}</p>}{!!skill.relatedProjects?.length && <p>Related projects: {skill.relatedProjects.map(id => projects.find(p => p.id === id)?.title).join(", ")}</p>}</li>)}</ul> : <Pending>Skills pending verification. No proficiency ratings or inferred expertise are shown.</Pending>}</div>;
    case "projects": return <div className="portfolio-content">{projects.length ? <ul className="content-list">{projects.map(project => <li key={project.id}><h3>{project.title}</h3><p>{project.description}</p>{project.thumbnail && <Picture image={project.thumbnail} />}<p className="content-meta">{project.category} · {project.status}</p><Tags values={project.technologies} /><details><summary>Project details — {project.title}</summary><h4>Role</h4><p>{project.role}</p><h4>Contributions</h4><ul>{project.contributions.map(value => <li key={value}>{value}</li>)}</ul>{project.gallery?.map(image => <Picture key={image.src} image={image} />)}<div className="content-links">{project.demoUrl && <ExternalLink href={project.demoUrl}>Live demo</ExternalLink>}{project.repositoryUrl && <ExternalLink href={project.repositoryUrl}>Repository</ExternalLink>}</div></details></li>)}</ul> : <Pending>Projects pending verified descriptions, roles, contributions and approved links.</Pending>}</div>;
    case "experience": return <div className="portfolio-content">{experience.length ? <ol className="content-list experience-timeline">{experience.map(entry => <li key={entry.id}><h3>{entry.position}</h3><p>{entry.company}</p><p className="content-meta"><time dateTime={entry.startDate}>{entry.startDate}</time> — {entry.endDate ? <time dateTime={entry.endDate}>{entry.endDate}</time> : entry.ongoing ? "Present" : "End date pending verification"}</p><h4>Responsibilities</h4><ul>{entry.responsibilities.map(value => <li key={value}>{value}</li>)}</ul>{!!entry.contributions?.length && <><h4>Contributions</h4><ul>{entry.contributions.map(value => <li key={value}>{value}</li>)}</ul></>}<Tags values={entry.technologies} />{!!entry.relatedProjects?.length && <p>Related projects: {entry.relatedProjects.map(id => projects.find(p => p.id === id)?.title).join(", ")}</p>}</li>)}</ol> : <Pending>Professional experience pending verified employers, roles and dates.</Pending>}</div>;
    case "achievements": return <div className="portfolio-content"><ul className="content-list">{achievements.map(entry => <li key={entry.id}><h3>{entry.title}</h3>{entry.date && <time dateTime={entry.date}>{entry.date}</time>}{entry.description && <p>{entry.description}</p>}{entry.verificationUrl && <ExternalLink href={entry.verificationUrl}>Verification</ExternalLink>}</li>)}</ul></div>;
    case "contact": {
      const links = [["LinkedIn", contact.linkedIn], ["GitHub", contact.github], ["WhatsApp", contact.whatsapp]] as const;
      const hasContact = contact.email || links.some(([, url]) => url) || contact.socialLinks?.length;
      return <div className="portfolio-content"><p>Interested in collaborating? Contact using one of these channels.</p>{hasContact ? <ul className="content-list">{contact.email && <li><a href={`mailto:${contact.email}`}>Email: {contact.email}</a></li>}{links.map(([label, url]) => url && <li key={label}><ExternalLink href={url}>{label}</ExternalLink></li>)}{contact.socialLinks?.map(link => <li key={link.id}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>)}</ul> : <Pending>Contact channels pending verification. No guessed addresses or placeholder links.</Pending>}</div>;
    }
  }
}
