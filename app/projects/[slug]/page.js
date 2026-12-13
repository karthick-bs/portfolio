import Link from "next/link";
const data = {
  "vsm-empathy-one": ["VSM Empathy One","AI training · React Native","A cross-platform workplace simulation experience using LLM APIs for avatar-driven scenarios, branching workflows, competency tracking and offline synchronisation.",["React Native","LLM APIs","Offline sync","State management"]],
  "kannada-devanga": ["Kannada Devanga Matrimony","Web · Mobile · Platform","A matchmaking platform supported by Node.js services, Prisma, MySQL, Kafka event streams, scheduled jobs and Redis caching.",["Node.js","Prisma","MySQL","Kafka","Redis"]],
  "punabrayog": ["Punabrayog","Web · Mobile · Sustainability","A circular-economy platform designed to streamline waste collection, recycling and reuse workflows across web and mobile.",["React.js","React Native","Node.js"]],
  "unhu-insurance": ["UNHU Insurance Claims","Web application","An insurance claim submission, verification and tracking portal secured with JWT authentication and role-based access control.",["Express.js","MongoDB","JWT","RBAC"]],
  "ecommerce-cms": ["E-Commerce & CMS Builder","Web · Analytics","An SEO-focused Next.js storefront with seller analytics dashboards, live order tracking and instant notifications.",["Next.js","Socket.io","Chart.js"]],
};
export function generateStaticParams(){ return Object.keys(data).map(slug=>({slug})); }
export default async function ProjectDetail({params}) {
  const {slug}=await params; const project=data[slug];
  if(!project) return <section className="container page-shell"><h1>Project not found</h1><Link className="text-link" href="/projects">Back to projects</Link></section>;
  return <section className="container page-shell detail-page"><Link className="back-link" href="/projects">← All projects</Link><p className="eyebrow">{project[1]}</p><h1>{project[0]}<em>.</em></h1><div className="detail-visual"><div className="detail-orbit">PRODUCT<br/>CASE STUDY</div></div><div className="detail-copy"><div><p className="eyebrow">OVERVIEW</p></div><div><p>{project[2]}</p><p className="eyebrow detail-stack-label">TECHNOLOGIES</p><div className="tag-row">{project[3].map(x=><span className="tag" key={x}>{x}</span>)}</div></div></div><p className="small-note">Project descriptions reflect the available portfolio information. Add verified screenshots, metrics and links before publishing a detailed case study.</p></section>;
}
