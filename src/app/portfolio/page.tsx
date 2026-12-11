import { portfolio, sectionAvailable, type SectionId } from "../../data/portfolio";
import PortfolioSection from "../../components/portfolio/PortfolioSection";
import { DESTINATIONS } from "../../components/world/portfolio-world";

const sections: { id: SectionId; title: string; building: string }[] = DESTINATIONS
  .filter(destination => destination.active && sectionAvailable(destination.id))
  .map(destination => ({ id: destination.id, title: destination.label, building: destination.building }));

export default function Classic() {
  return <main className="portfolio classic">
    <header className="classic-header">
      <div><p className="eyebrow">A SMALL WORLD OF IDEAS</p><h1>{portfolio.profile.name}<span className="title-dot">.</span></h1><p className="portfolio-headline">{portfolio.profile.headline}</p></div>
      <nav className="mode-links" aria-label="Portfolio modes"><a href="/explore">Play Farm Island</a><a href="/">Home</a></nav>
    </header>
    <nav className="classic-nav" aria-label="Portfolio sections">{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav>
    <div className="classic-sections">{sections.map(section => <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}><p className="tiny-label">{section.building}</p><h2 id={`${section.id}-title`}>{section.title}</h2><PortfolioSection id={section.id} /></section>)}</div>
    <footer className="portfolio-footer"><span>BUILT AS A WORLD, NOT A WALL OF TEXT.</span><span>Explore and Classic share one verified content source.</span></footer>
  </main>;
}
