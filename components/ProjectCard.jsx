import Link from "next/link";

export default function ProjectCard({ number, title, type, description, stack, slug, theme = "blue" }) {
  return (
    <article className={`project-card project-${theme}`}>
      <div className="project-visual">
        <div className="visual-top"><span>{number} / SELECTED WORK</span><span>↗</span></div>
        <div className="visual-window">
          <div className="window-bar"><i /><i /><i /><span>{type}</span></div>
          <div className="window-content">
            <div className="visual-kicker">PRODUCT / EXPERIENCE</div>
            <div className="visual-title">{title}</div>
            <div className="visual-lines"><i /><i /><i /></div>
            <div className="visual-chip">{stack[0]}</div>
          </div>
        </div>
      </div>
      <div className="project-copy">
        <div className="project-meta"><span>{type}</span><span>{number}</span></div>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="tag-row">{stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        <Link className="text-link" href={slug ? `/projects/${slug}` : "/projects"}>Explore project <span>↗</span></Link>
      </div>
    </article>
  );
}
