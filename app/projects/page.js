import SectionIntro from "@/components/SectionIntro";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  { number:"01", title:"VSM Empathy One", type:"AI training · Mobile", description:"Cross-platform workplace simulation with LLM-powered avatars, branching scenarios and offline synchronisation.", stack:["React Native","LLM APIs","Offline sync"], slug:"vsm-empathy-one", theme:"violet" },
  { number:"02", title:"Kannada Devanga Matrimony", type:"Web · Mobile · Platform", description:"Matchmaking platform built with event-driven services, caching and relational data workflows.", stack:["Node.js","Kafka","MySQL"], slug:"kannada-devanga", theme:"orange" },
  { number:"03", title:"Punabrayog", type:"Web · Mobile · Sustainability", description:"Circular-economy workflows for waste collection, recycling and reuse.", stack:["React","React Native","Node.js"], slug:"punabrayog", theme:"green" },
  { number:"04", title:"UNHU Insurance Claims", type:"Web application", description:"Claims submission and tracking portal with JWT authentication and role-based access control.", stack:["Express.js","MongoDB","JWT"], slug:"unhu-insurance", theme:"blue" },
  { number:"05", title:"E-Commerce & CMS Builder", type:"Web · Analytics", description:"SEO-focused storefront with seller analytics, order tracking and real-time notifications.", stack:["Next.js","Socket.io","Chart.js"], slug:"ecommerce-cms", theme:"pink" },
];
export default function ProjectsPage() {
  return <section className="container page-shell"><SectionIntro eyebrow="SELECTED WORK / 2023—2026" title={<>Products built<br/>with <em>intent.</em></>} description="A selection of web, mobile and AI-enabled products, platforms and engineering work."/><div className="project-list">{projects.map(p=><ProjectCard key={p.number} {...p}/>)}</div></section>;
}
