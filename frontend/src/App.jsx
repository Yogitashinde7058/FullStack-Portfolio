import {useState} from "react";
const projects=[
{
n:"01",
name:"AI Sidekick",
type:"AI-POWERED PERSONAL ASSISTANT",
desc:"An AI-powered personal assistant designed to provide conversational experiences and intelligent assistance using Generative AI and API integration.",
tech:["Python","FastAPI","Generative AI","Gemini API","React.js","REST APIs"],
demo:"https://ai-sidekick-2.onrender.com/docs",
demoText:"API Docs",
git:"https://github.com/Yogitashinde7058"
},
{
n:"02",
name:"SkillBridge",
type:"JAVA FULL STACK APPLICATION",
desc:"A full-stack career development and skill exchange platform featuring JWT authentication, mentor session booking, real-time chat, credit wallet, resume builder, career roadmap, job tracker and admin dashboard.",
tech:["Java 21","Spring Boot","React.js","PostgreSQL","Spring Security","REST APIs","JWT","WebSocket","Docker"],
demo:"https://skillbridge-frontend-iwqg.onrender.com",
demoText:"Live Demo",
git:"https://github.com/Yogitashinde7058/SkillBridge"
},
{
n:"03",
name:"ShopSphere",
type:"E-COMMERCE WEB APPLICATION",
desc:"A responsive e-commerce web application featuring product listings, search and shopping cart functionality.",
tech:["React.js","JavaScript","Vite","HTML","CSS"],
demo:"https://my-react-project-uklm.vercel.app/",
demoText:"Live Demo",
git:"https://github.com/Yogitashinde7058/ShopSphere"
}
];
export default function App(){
const [form,setForm]=useState({name:"",email:"",message:""}),[status,setStatus]=useState(""),[busy,setBusy]=useState(false);
const change=e=>setForm({...form,[e.target.name]:e.target.value});
async function send(e){e.preventDefault();setBusy(true);setStatus("");try{let r=await fetch(`${import.meta.env.VITE_API_URL||"http://localhost:5000"}/api/contact`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});let d=await r.json();if(!r.ok)throw Error(d.message);setStatus(d.message);setForm({name:"",email:"",message:""});}catch(err){setStatus(err.message||"Could not send. Please email me directly.");}finally{setBusy(false)}}
return <><header><a className="logo" href="#home">YS<span>.</span></a><nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav><a className="navbtn" href="#contact">Let's talk ↗</a></header>
<main><section className="hero" id="home"><div><p className="eyebrow">● AVAILABLE FOR OPPORTUNITIES</p><p className="hello">Hello, I'm</p><h1>Yogita<br/><em>Shinde.</em></h1><h2>Full Stack AI Developer</h2><p className="summary">B.Tech Computer Science graduate (2025) passionate about building full-stack and AI-powered web applications. Skilled in Java, Spring Boot, React.js, Python, Node.js, PostgreSQL and Generative AI, with hands-on project experience.</p><div className="actions"><a className="primary" href="#projects">Explore my work ↗</a><a className="secondary" href="#contact">Get in touch</a></div><div className="social"><a href="https://github.com/Yogitashinde7058" target="_blank">GitHub ↗</a><a href="https://www.linkedin.com/" target="_blank">LinkedIn ↗</a></div></div><div className="visual">
<div className="glow"></div>
<div className="profile-card">
<img src="/profile.jpeg" alt="Yogita Shinde" className="profile-photo" />
<h3>Yogita Shinde</h3>
<p>Full Stack AI Developer | Fresher</p>
<span className="available">OPEN TO WORK</span>
</div>
</div>
</section>
<section id="about" className="section"><p className="kicker">01 / ABOUT ME</p><div className="two"><h2>Curious mind.<br/><em>Practical builder.</em></h2><div><p className="lead">I am a Computer Science graduate and aspiring Full Stack Developer passionate about building responsive, scalable and user-friendly web applications.</p><p className="muted">I enjoy working with Java, Spring Boot, React.js, Python, Node.js, databases and Generative AI. I believe in continuous learning, problem-solving and building practical software solutions.</p></div></div></section>
<section id="skills" className="section"><p className="kicker">02 / MY TOOLKIT</p><h2>Skills & <em>technologies.</em></h2><div className="skills">{[["Frontend","HTML5","CSS3","JavaScript","React.js","Responsive Design"],["Backend & APIs","Core Java","OOP","Spring Boot","Spring Security","Hibernate","REST APIs","Python","Node.js","Express.js"],["Database & Tools","SQL","PostgreSQL","MySQL","JWT","WebSocket","Maven","Docker","Git","GitHub","Generative AI","VS Code"]].map(a=><article><h3>{a[0]}</h3><div className="tags">{a.slice(1).map(x=><span>{x}</span>)}</div></article>)}</div></section>
<section id="projects" className="section"><p className="kicker">03 / SELECTED WORK</p><h2>Things I've <em>built.</em></h2><div className="projects">{projects.map(p=><article className="project"><span className="num">{p.n}</span><div><p className="kicker">{p.type}</p><h3>{p.name}</h3><p className="muted">{p.desc}</p><div className="tags">{p.tech.map(t=><span>{t}</span>)}</div></div><div className="links"><a href={p.demo} target="_blank" rel="noreferrer">{p.demoText} ↗</a><a href={p.git} target="_blank" rel="noreferrer">GitHub ↗</a></div></article>)}</div></section>
<section id="contact" className="section"><p className="kicker">04 / GET IN TOUCH</p><div className="two"><div><h2>Let's create<br/><em>something useful.</em></h2><p className="muted">Open to entry-level opportunities, collaboration and conversations about technology.</p><a className="email" href="mailto:your-email@example.com">your-email@example.com ↗</a></div><form onSubmit={send}><label>Name<input name="name" value={form.name} onChange={change} required minLength="2" placeholder="Your name"/></label><label>Email<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Message<textarea name="message" value={form.message} onChange={change} required minLength="10" placeholder="Your message"/></label><button disabled={busy}>{busy?"Sending...":"Send message ↗"}</button>{status&&<p className="status">{status}</p>}</form></div></section></main><footer><a className="logo" href="#home">YS<span>.</span></a><p>Designed & built by Yogita Shinde · © {new Date().getFullYear()}</p><a href="#home">Back to top ↑</a></footer></>}
