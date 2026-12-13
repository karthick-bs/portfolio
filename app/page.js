import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  { number: "01", title: "VSM Empathy One", type: "AI training · Mobile", description: "A cross-platform workplace simulation experience using LLM-powered avatars, branching scenarios and offline synchronisation.", stack: ["React Native", "LLM APIs", "Offline sync"], slug: "vsm-empathy-one", theme: "violet" },
  { number: "02", title: "Kannada Devanga Matrimony", type: "Web · Mobile · Platform", description: "A matchmaking platform supported by event-driven services, caching and a relational data layer.", stack: ["Node.js", "Kafka", "MySQL"], slug: "kannada-devanga", theme: "orange" },
  { number: "03", title: "Punabrayog", type: "Web · Mobile · Sustainability", description: "A circular-economy platform connecting collection, recycling and reuse workflows across web and mobile.", stack: ["React", "React Native", "Node.js"], slug: "punabrayog", theme: "green" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero container">
        <div className="hero-topline"><span>INDEPENDENTLY THINKING. INTENTIONALLY BUILDING.</span><span className="availability"><i /> SOFTWARE ENGINEER · MADURAI, INDIA</span></div>
        <div className="hero-grid">
          <div className="hero-main">
            <p className="eyebrow">FULL-STACK & GENERATIVE AI ENGINEER</p>
            <h1>I turn complex ideas into <em>useful digital products.</em></h1>
            <p className="hero-description">I&apos;m Karthick — a software engineer building web applications, mobile experiences and AI-powered workflows with JavaScript, React, React Native and Node.js.</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/projects">Explore my work <span>↗</span></Link>
              <Link className="button button-quiet" href="/contact">Get in touch</Link>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="orbit-card">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="orbit-core">KB<span>.</span></div>
              <span className="orbit-label label-one">WEB</span><span className="orbit-label label-two">MOBILE</span><span className="orbit-label label-three">AI</span>
            </div>
            <div className="aside-note"><span className="note-index">01 / APPROACH</span><p>Thoughtful engineering, clear interfaces and systems designed to solve real problems.</p></div>
          </aside>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE <b>↓</b></span>
          <div className="hero-stats"><div><strong>3+</strong><span>Years building software</span></div><div><strong>Web + App</strong><span>Product development</span></div><div><strong>GenAI</strong><span>Applied AI workflows</span></div></div>
        </div>
      </section>

      <section className="ticker" aria-label="Technologies"><div className="ticker-track"><span>REACT.JS</span><b>✳</b><span>REACT NATIVE</span><b>✳</b><span>NODE.JS</span><b>✳</b><span>NEXT.JS</span><b>✳</b><span>LLM INTEGRATION</span><b>✳</b><span>REDIS</span><b>✳</b><span>APACHE KAFKA</span><b>✳</b><span>REACT.JS</span><b>✳</b><span>REACT NATIVE</span><b>✳</b><span>NODE.JS</span><b>✳</b><span>NEXT.JS</span><b>✳</b><span>LLM INTEGRATION</span><b>✳</b><span>REDIS</span><b>✳</b><span>APACHE KAFKA</span></div></section>

      <section className="container section-block">
        <div className="section-heading-row"><div><p className="eyebrow">A FEW THINGS I&apos;VE WORKED ON</p><h2 className="display-heading">Selected <em>work.</em></h2></div><Link className="text-link" href="/projects">View all projects <span>↗</span></Link></div>
        <div className="project-list">{projects.map(p => <ProjectCard key={p.number} {...p} />)}</div>
      </section>

      <section className="statement-section"><div className="container statement-grid"><p className="eyebrow light">WHAT I BRING</p><h2>From the first interface to the systems behind it — <em>I care about the whole product.</em></h2><Link className="button button-light" href="/expertise">Explore my expertise <span>↗</span></Link></div></section>

      <section className="container section-block home-bottom-grid">
        <div><p className="eyebrow">THE JOURNEY SO FAR</p><h2 className="display-heading">Experience with<br /><em>purpose.</em></h2><p className="body-copy">Building production applications across web, mobile, real-time systems and AI-enabled product experiences.</p><Link className="text-link" href="/experience">View experience <span>↗</span></Link></div>
        <div className="education-note"><span className="note-index">CURRENT LEARNING</span><h3>Master of Computer Applications</h3><p>Generative AI specialization · SRM Institute of Science and Technology</p><span className="note-year">2026 — PRESENT</span></div>
      </section>
    </>
  );
}
