import SectionIntro from "@/components/SectionIntro";
const groups=[
["01","FRONTEND & MOBILE",["JavaScript (ES6+)","React.js","Next.js","React Native","HTML & CSS","Tailwind CSS"]],
["02","BACKEND & APIs",["Node.js","Express.js","REST APIs","Socket.io","Authentication & RBAC"]],
["03","DATA & MESSAGING",["MongoDB","MySQL","Prisma ORM","Redis","Apache Kafka"]],
["04","AI & INTELLIGENT WORKFLOWS",["LLM API integration","Prompt workflows","RAG fundamentals","Embeddings"]],
["05","CLOUD & DELIVERY",["DigitalOcean","Nginx","PM2","Git","GitHub Actions"]]
];
export default function ExpertisePage(){return <section className="container page-shell"><SectionIntro eyebrow="TOOLS / METHODS / SYSTEMS" title={<>An adaptable<br/><em>engineering toolkit.</em></>} description="Technologies and capabilities used across product development. The focus is on applying the right tool to the problem."/><div className="expertise-list">{groups.map(g=><article className="expertise-row" key={g[0]}><span className="timeline-number">{g[0]}</span><h2>{g[1]}</h2><div className="tag-row">{g[2].map(t=><span className="tag" key={t}>{t}</span>)}</div></article>)}</div></section>}
