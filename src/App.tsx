// ╔══════════════════════════════════════════════════════╗
// ║  Giridharan S — Personal Portfolio Dashboard         ║
// ║  React + Tailwind CSS (no framer-motion dep)         ║
// ╚══════════════════════════════════════════════════════╝

import { useState, useEffect, useRef, ReactNode } from "react";
import {
  Mail, ExternalLink, Terminal,
  Code2, Database, Brain, Cloud, Cpu, Globe,
  MapPin, GraduationCap, Briefcase, ChevronRight,
  Activity, Star,
} from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./icons";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #030712; color: #e2e8f0; }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: #030712; }
    ::-webkit-scrollbar-thumb { background: rgba(34,211,238,0.35); border-radius: 2px; }

    .f-syne  { font-family: 'Syne', sans-serif; }
    .f-mono  { font-family: 'JetBrains Mono', monospace; }

    @keyframes fadeUp   { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:none; } }
    @keyframes fadeLeft { from { opacity:0; transform:translateX(-22px);} to { opacity:1; transform:none; } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes blink    { 0%,100%{opacity:1;} 50%{opacity:0;} }
    @keyframes float    { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-7px);} }
    @keyframes glowLine { 0%,100%{opacity:.25;} 50%{opacity:.65;} }

    .anim-fu   { animation: fadeUp   .7s ease both; }
    .anim-fl   { animation: fadeLeft .7s ease both; }
    .anim-fi   { animation: fadeIn   .7s ease both; }
    .anim-float{ animation: float   3s ease-in-out infinite; }
    .cursor-blink { animation: blink 1s step-end infinite; }

    .d1 { animation-delay:.10s; } .d2 { animation-delay:.20s; }
    .d3 { animation-delay:.30s; } .d4 { animation-delay:.40s; }
    .d5 { animation-delay:.50s; } .d6 { animation-delay:.60s; }
    .d7 { animation-delay:.70s; } .d8 { animation-delay:.80s; }

    .dot-grid {
      background-image: radial-gradient(rgba(34,211,238,.035) 1px, transparent 1px);
      background-size: 36px 36px;
    }

    .gradient-text {
      background: linear-gradient(135deg, #22d3ee 0%, #818cf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-lnk {
      position: relative; font-family:'JetBrains Mono',monospace;
      font-size:13px; color:#64748b; text-decoration:none;
      padding-bottom:4px; transition: color .2s;
    }
    .nav-lnk::after {
      content:''; position:absolute; bottom:0; left:0;
      height:1px; width:0; background:#22d3ee; transition:width .3s;
    }
    .nav-lnk:hover, .nav-lnk.act { color:#22d3ee; }
    .nav-lnk:hover::after, .nav-lnk.act::after { width:100%; }

    .card {
      background: rgba(15,23,42,.85);
      border: 1px solid rgba(255,255,255,.055);
      border-radius: 14px;
      transition: border-color .3s, box-shadow .3s, transform .3s;
    }
    .card:hover {
      border-color: rgba(34,211,238,.28);
      box-shadow: 0 0 0 1px rgba(34,211,238,.08), 0 24px 48px rgba(0,0,0,.45);
      transform: translateY(-5px);
    }

    .badge {
      font-family:'JetBrains Mono',monospace; font-size:12px;
      padding:5px 12px; border-radius:6px; color:#94a3b8;
      background:rgba(255,255,255,.03);
      border:1px solid rgba(255,255,255,.07);
      transition: all .2s; display:inline-block;
    }
    .badge:hover {
      background:rgba(34,211,238,.08);
      border-color:rgba(34,211,238,.4);
      color:#22d3ee;
      transform:translateY(-2px) scale(1.04);
      box-shadow:0 0 14px rgba(34,211,238,.15);
    }

    .c-link {
      display:flex; align-items:center; gap:16px;
      background:rgba(15,23,42,.85);
      border:1px solid rgba(34,211,238,.08);
      border-radius:12px; padding:18px 24px;
      text-decoration:none; transition:all .25s;
    }
    .c-link:hover {
      border-color:rgba(34,211,238,.3);
      background:rgba(34,211,238,.04);
      transform:translateX(5px);
    }

    .btn-primary {
      display:inline-flex; align-items:center; gap:8px;
      background:#22d3ee; color:#030712;
      padding:12px 26px; border-radius:8px;
      font-family:'JetBrains Mono',monospace; font-weight:700; font-size:13px;
      text-decoration:none; border:none; cursor:pointer; transition:all .2s;
      box-shadow:0 0 24px rgba(34,211,238,.25);
    }
    .btn-primary:hover { background:#06b6d4; box-shadow:0 0 36px rgba(34,211,238,.4); }

    .btn-outline {
      display:inline-flex; align-items:center; gap:8px;
      background:transparent;
      border:1px solid rgba(34,211,238,.35); color:#22d3ee;
      padding:12px 26px; border-radius:8px;
      font-family:'JetBrains Mono',monospace; font-weight:600; font-size:13px;
      text-decoration:none; cursor:pointer; transition:all .2s;
    }
    .btn-outline:hover { background:rgba(34,211,238,.08); border-color:#22d3ee; }

    .sec-label {
      font-family:'JetBrains Mono',monospace;
      font-size:11px; letter-spacing:.14em;
      text-transform:uppercase; color:#22d3ee;
    }

    .tl-line {
      position:absolute; left:19px; top:0; bottom:0; width:1px;
      background:linear-gradient(to bottom,#22d3ee,#818cf8,transparent);
      animation:glowLine 4s ease-in-out infinite;
    }

    .proj-card {
      background:rgba(15,23,42,.9);
      border:1px solid rgba(255,255,255,.055);
      border-radius:16px; padding:30px;
      transition:all .35s cubic-bezier(.4,0,.2,1);
    }
    .proj-card:hover {
      border-color:rgba(34,211,238,.22);
      box-shadow:0 0 0 1px rgba(34,211,238,.08), 0 28px 56px rgba(0,0,0,.5);
      transform:translateY(-7px);
    }

    @media (max-width: 768px) {
      .nav-links-desktop { display: none !important; }
      .mobile-menu-btn { display: flex !important; }
    }
    @media (min-width: 769px) {
      .mobile-menu-btn { display: none !important; }
    }
  `}</style>
);

// ─── INTERSECTION-OBSERVER HOOK ───────────────────────────────────────────────
const useInView = (threshold = 0.12) => {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis] as const;
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
interface SkillGroup {
  group: string;
  icon: ReactNode;
  color: { bg: string; border: string; text: string };
  items: string[];
}

const SKILLS_DATA: SkillGroup[] = [
  {
    group: "Languages",
    icon: <Code2 size={15} />,
    color: { bg:"rgba(34,211,238,.08)", border:"rgba(34,211,238,.22)", text:"#22d3ee" },
    items: ["Java","Python","C","C++","PHP","JavaScript"],
  },
  {
    group: "Web & Backend",
    icon: <Globe size={15} />,
    color: { bg:"rgba(129,140,248,.08)", border:"rgba(129,140,248,.22)", text:"#818cf8" },
    items: ["Flask","REST APIs","HTML","CSS","Spring","Hibernate","Agile Scrum"],
  },
  {
    group: "Databases",
    icon: <Database size={15} />,
    color: { bg:"rgba(52,211,153,.08)", border:"rgba(52,211,153,.22)", text:"#34d399" },
    items: ["MySQL","PostgreSQL","SQLite","JDBC"],
  },
  {
    group: "ML / AI",
    icon: <Brain size={15} />,
    color: { bg:"rgba(244,114,182,.08)", border:"rgba(244,114,182,.22)", text:"#f472b6" },
    items: ["Scikit-learn","OpenCV","CNN","NumPy","Pandas","Matplotlib","FAISS","Pinecone"],
  },
  {
    group: "Cloud & DevOps",
    icon: <Cloud size={15} />,
    color: { bg:"rgba(56,189,248,.08)", border:"rgba(56,189,248,.22)", text:"#38bdf8" },
    items: ["AWS Lambda","Amazon S3","API Gateway","Linux","Git","GitHub"],
  },
  {
    group: "Embedded & Sim",
    icon: <Cpu size={15} />,
    color: { bg:"rgba(251,191,36,.08)", border:"rgba(251,191,36,.22)", text:"#fbbf24" },
    items: ["ESP32","Arduino","IoT Systems","Unity","Blender","Cisco Packet Tracer"],
  },
];

interface Project {
  emoji: string;
  title: string;
  subtitle: string;
  desc: string;
  tech: string[];
  highlights: string[];
  accent: string;
}

const PROJECTS_DATA: Project[] = [
  {
    emoji: "⚖️",
    title: "LexCloud: AI-Powered Legal Advisor",
    subtitle: "for Indian Law",
    desc: "Serverless AI document-analysis platform leveraging Retrieval-Augmented Generation on AWS cloud with multilingual and voice support.",
    tech: ["AWS Lambda","S3","API Gateway","RAG","FAISS","Pinecone","Groq AI","Whisper","AWS Polly","TailwindCSS"],
    highlights: [
      "Vector search pipelines with FAISS/Pinecone for semantic retrieval",
      "Whisper STT + AWS Polly TTS for real-time conversational workflows",
      "Serverless architecture enabling massive scale without infra overhead",
    ],
    accent: "#818cf8",
  },
  {
    emoji: "🌊",
    title: "RGB-Based Water Body",
    subtitle: "Health Classification",
    desc: "Remote-sensing ML pipeline using satellite imagery and spectral indices for environmental monitoring and early algal-bloom detection.",
    tech: ["Python","OpenCV","CNN","Random Forest","KNN","SVM","Google Earth Engine","Scikit-learn"],
    highlights: [
      "84.18% cross-validation accuracy across 5 competing ML models",
      "Engineered NDVI, NDWI, NDMI, MSAVI & VHI index extraction pipeline",
      "Edge-aware segmentation for nitrogen stress & algal bloom detection",
    ],
    accent: "#22d3ee",
  },
  {
    emoji: "🏦",
    title: "Smart Money Banking System",
    subtitle: "Embedded IoT Prototype",
    desc: "ESP32-powered IoT banking prototype integrating firmware, Flask backend, RFID authentication and real-time hardware telemetry.",
    tech: ["ESP32","Flask","SQLite","OpenCV","RFID","IR Sensor","REST API","WiFi"],
    highlights: [
      "RFID authentication with IR-based sensing pipeline",
      "Low-latency WiFi polling mechanisms for device state updates",
      "Hardware-software communication bridges via RESTful APIs",
    ],
    accent: "#34d399",
  },
  {
    emoji: "🚲",
    title: "Full-Stack Bike Rental System",
    subtitle: "Web Platform",
    desc: "Modular web platform with authentication, booking workflows, and live availability tracking backed by an API-driven architecture.",
    tech: ["PHP","MySQL","PostgreSQL","HTML","CSS","JavaScript"],
    highlights: [
      "Secure session handling with scalable backend logic",
      "Live slot availability tracking with optimized DB queries",
      "API-driven design separating business logic from presentation",
    ],
    accent: "#f59e0b",
  },
];

interface TimelineItem {
  kind: "exp" | "edu";
  icon: ReactNode;
  title: string;
  org: string;
  location: string;
  period: string;
  points: string[];
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    kind: "exp",
    icon: <Briefcase size={13} />,
    title: "Java Developer Intern",
    org: "Widescreen Digital Solutions",
    location: "Chennai, India",
    period: "Apr 2025 – Present",
    points: [
      "Developing OOP Java applications with emphasis on modular architecture and performance-aware coding",
      "Utilizing Collections, JDBC, and Multithreading within real-world production workflows",
      "Collaborating via Git; working with Spring, Hibernate & Agile Scrum methodologies",
    ],
  },
  {
    kind: "edu",
    icon: <GraduationCap size={13} />,
    title: "Integrated M.Tech — Software Engineering",
    org: "Vellore Institute of Technology (VIT)",
    location: "Chennai, Tamil Nadu",
    period: "2022 – 2027",
    points: [
      "CGPA: 8.36 / 10.0",
      "Coursework: Data Structures, Operating Systems, Computer Networks, Machine Learning",
    ],
  },
  {
    kind: "edu",
    icon: <GraduationCap size={13} />,
    title: "Higher Secondary Education",
    org: "Kingston Matric Higher Secondary School",
    location: "Vandavasi, Tamil Nadu",
    period: "2022",
    points: ["Percentage: 90.16%"],
  },
];

interface Cert {
  icon: ReactNode;
  title: string;
  issuer: string;
  sub: string;
  desc: string;
  color: string;
}

const CERTS_DATA: Cert[] = [
  {
    icon: <Terminal size={19} />,
    title: "Linux Mastery: LPIC-1",
    issuer: "Udemy",
    sub: "101-500 & 102-500 Ultimate Prep",
    desc: "Linux Administration, System Management & Command-Line Operations",
    color: "#22d3ee",
  },
  {
    icon: <Activity size={19} />,
    title: "Agile Scrum in Practice",
    issuer: "Infosys Springboard",
    sub: "Professional Certification",
    desc: "Agile Methodology, Scrum Framework & Iterative Development",
    color: "#818cf8",
  },
];

// ─── NAV ──────────────────────────────────────────────────────────────────────
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id:"hero",     label:"Home"     },
    { id:"skills",   label:"Skills"   },
    { id:"projects", label:"Projects" },
    { id:"timeline", label:"Timeline" },
    { id:"contact",  label:"Contact"  },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.getBoundingClientRect().top <= 130) {
          setActive(links[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      padding:"14px 40px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background: scrolled ? "rgba(3,7,18,.9)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(34,211,238,.07)" : "none",
      transition:"all .3s ease",
    }}>
      <div className="f-mono" style={{ color:"#22d3ee", fontWeight:700, fontSize:14 }}>
        <span style={{ color:"#818cf8" }}>~/</span>giridharan
        <span className="cursor-blink" style={{ color:"#22d3ee" }}>_</span>
      </div>
      <div className="nav-links-desktop" style={{ display:"flex", gap:28 }}>
        {links.map(l => (
          <a key={l.id} href={`#${l.id}`} className={`nav-lnk ${active===l.id?"act":""}`}>
            {l.label}
          </a>
        ))}
      </div>
      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          display:"none", flexDirection:"column", gap:4,
          background:"none", border:"none", cursor:"pointer", padding:4,
        }}
        aria-label="Toggle menu"
      >
        <span style={{ display:"block", width:22, height:2, background:"#22d3ee", borderRadius:1 }}/>
        <span style={{ display:"block", width:22, height:2, background:"#22d3ee", borderRadius:1 }}/>
        <span style={{ display:"block", width:22, height:2, background:"#22d3ee", borderRadius:1 }}/>
      </button>
      {/* Mobile dropdown */}
      {mobileOpen && (
        <div style={{
          position:"absolute", top:"100%", right:0, left:0,
          background:"rgba(3,7,18,.96)", backdropFilter:"blur(18px)",
          borderBottom:"1px solid rgba(34,211,238,.07)",
          padding:"20px 40px", display:"flex", flexDirection:"column", gap:16,
        }}>
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`}
               className={`nav-lnk ${active===l.id?"act":""}`}
               onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [typed, setTyped] = useState("");
  const full = "Software Engineer & ML Enthusiast";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(full.slice(0, i));
      i++;
      if (i > full.length) clearInterval(t);
    }, 52);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { v:"8.36", l:"CGPA"      },
    { v:"4+",   l:"Projects"  },
    { v:"30+",  l:"Skills"    },
    { v:"1+",   l:"Years Exp" },
  ];

  return (
    <section id="hero" className="dot-grid" style={{
      minHeight:"100vh", display:"flex", alignItems:"center",
      padding:"0 40px", paddingTop:80,
      position:"relative", overflow:"hidden",
    }}>
      {/* Ambient glows */}
      {[
        { top:"15%", left:"62%", c:"rgba(34,211,238,.055)", s:440 },
        { top:"55%", left:"5%",  c:"rgba(129,140,248,.04)", s:320 },
        { top:"78%", left:"75%", c:"rgba(34,211,238,.03)",  s:240 },
      ].map((g,i) => (
        <div key={i} style={{
          position:"absolute", top:g.top, left:g.left,
          width:g.s, height:g.s, borderRadius:"50%",
          background:`radial-gradient(circle, ${g.c} 0%, transparent 70%)`,
          pointerEvents:"none",
        }}/>
      ))}

      <div style={{ maxWidth:940, margin:"0 auto", width:"100%" }}>

        {/* Terminal bar */}
        <div className="anim-fi" style={{ marginBottom:28 }}>
          <div style={{
            display:"inline-flex", alignItems:"center", gap:7,
            background:"rgba(34,211,238,.05)",
            border:"1px solid rgba(34,211,238,.14)",
            borderRadius:6, padding:"6px 14px",
          }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c => (
              <span key={c} style={{ width:8,height:8,borderRadius:"50%",background:c,display:"inline-block" }}/>
            ))}
            <span className="f-mono" style={{ fontSize:11, color:"#475569", marginLeft:8 }}>
              portfolio.sh — bash
            </span>
          </div>
        </div>

        {/* Prompt line */}
        <div className="anim-fu d1 f-mono" style={{ color:"#22d3ee", fontSize:15, marginBottom:10 }}>
          $ whoami
        </div>

        {/* Name */}
        <h1 className="anim-fu d2 f-syne" style={{
          fontSize:"clamp(46px,8vw,84px)", fontWeight:800,
          lineHeight:1.05, color:"#f8fafc", marginBottom:18,
        }}>
          Giridharan<br />
          <span className="gradient-text">Sivakumar</span>
        </h1>

        {/* Typing role */}
        <div className="anim-fu d3 f-mono" style={{ fontSize:18, color:"#94a3b8", marginBottom:20 }}>
          {">"}&nbsp;
          <span style={{ color:"#e2e8f0" }}>{typed}</span>
          <span className="cursor-blink" style={{ color:"#22d3ee", marginLeft:2 }}>|</span>
        </div>

        {/* Tagline */}
        <p className="anim-fu d4 f-syne" style={{
          fontSize:17, color:"#64748b", maxWidth:560, lineHeight:1.8, marginBottom:44,
        }}>
          Building intelligent systems at the intersection of{" "}
          <span style={{ color:"#22d3ee" }}>code</span> and{" "}
          <span style={{ color:"#818cf8" }}>data</span>.
          Currently a Java Developer Intern at{" "}
          <span style={{ color:"#e2e8f0" }}>Widescreen Digital Solutions</span>, Chennai.
        </p>

        {/* Stats */}
        <div className="anim-fu d5" style={{ display:"flex", gap:36, marginBottom:48, flexWrap:"wrap" }}>
          {stats.map(s => (
            <div key={s.l}>
              <div className="f-syne" style={{ fontSize:30, fontWeight:800, color:"#22d3ee" }}>{s.v}</div>
              <div className="f-mono" style={{
                fontSize:10, color:"#475569",
                letterSpacing:".12em", textTransform:"uppercase",
              }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="anim-fu d6" style={{ display:"flex", gap:14, flexWrap:"wrap", alignItems:"center" }}>
          <a href="mailto:giridharansivakumar92@gmail.com" className="btn-primary">
            <Mail size={15}/> Get in Touch
          </a>
          <a href="https://github.com/Giridharan" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github size={15}/> GitHub
          </a>
          <a
            href="https://linkedin.com/in/Giridharan"
            target="_blank" rel="noopener noreferrer"
            style={{
              display:"inline-flex", alignItems:"center", gap:7,
              color:"#64748b", textDecoration:"none",
              fontFamily:"'JetBrains Mono',monospace", fontSize:13, transition:"color .2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color="#22d3ee")}
            onMouseLeave={e => (e.currentTarget.style.color="#64748b")}
          >
            <Linkedin size={15}/> LinkedIn
          </a>
        </div>

        {/* Scroll hint */}
        <div className="anim-fu d8 f-mono" style={{
          marginTop:72, fontSize:11, color:"#1e293b", letterSpacing:".1em",
        }}>
          ↓ scroll to explore
        </div>
      </div>
    </section>
  );
};

// ─── ABOUT ────────────────────────────────────────────────────────────────────
const About = () => {
  const [ref, vis] = useInView();

  const facts = [
    { icon:<MapPin size={17}/>,        l:"Location", v:"Chennai, Tamil Nadu, India"               },
    { icon:<GraduationCap size={17}/>, l:"Degree",   v:"Integrated M.Tech – Software Engineering" },
    { icon:<Briefcase size={17}/>,     l:"Status",   v:"Java Developer Intern @ Widescreen"       },
    { icon:<Star size={17}/>,          l:"CGPA",     v:"8.36 / 10.0"                              },
  ];

  const trn = (i: number) => ({
    opacity: vis ? 1 : 0,
    transform: vis ? "none" : "translateY(18px)",
    transition: `all .6s ease ${i*0.1}s`,
  });

  return (
    <section id="about" ref={ref} style={{ padding:"100px 40px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={trn(0)}>
          <p className="sec-label">// profile</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 14px" }}>
            About Me
          </h2>
          <p className="f-syne" style={{ color:"#64748b", maxWidth:620, lineHeight:1.85, marginBottom:44, fontSize:16 }}>
            A detail-oriented software engineer with a strong foundation in Java, Python and ML.
            Passionate about crafting real-world solutions that blend{" "}
            <span style={{ color:"#22d3ee" }}>intelligent algorithms</span> with{" "}
            <span style={{ color:"#818cf8" }}>scalable architecture</span>.
            I thrive in cross-disciplinary work — from embedded IoT to cloud-native AI.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:16 }}>
          {facts.map((f,i) => (
            <div key={i} className="card" style={{ padding:24, ...trn(i+1) }}>
              <div style={{ color:"#22d3ee", marginBottom:12 }}>{f.icon}</div>
              <div className="f-mono" style={{
                fontSize:10, color:"#475569",
                letterSpacing:".12em", textTransform:"uppercase", marginBottom:5,
              }}>{f.l}</div>
              <div className="f-syne" style={{ color:"#e2e8f0", fontWeight:600, fontSize:14 }}>{f.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SKILLS ───────────────────────────────────────────────────────────────────
const Skills = () => {
  const [ref, vis] = useInView();

  return (
    <section id="skills" ref={ref} style={{ padding:"100px 40px", background:"rgba(15,23,42,.28)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{
          opacity:vis?1:0, transform:vis?"none":"translateY(20px)", transition:"all .7s ease",
        }}>
          <p className="sec-label">// expertise</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 14px" }}>
            Skills Dashboard
          </h2>
          <p className="f-syne" style={{ color:"#64748b", marginBottom:48, lineHeight:1.8, fontSize:16 }}>
            Technologies grouped by domain — hover any badge to highlight.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {SKILLS_DATA.map(({ group, icon, color, items }, gi) => (
            <div key={group} className="card" style={{
              padding:24,
              opacity:vis?1:0, transform:vis?"none":"translateY(20px)",
              transition:`all .6s ease ${gi*.1}s`,
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
                <div style={{
                  background:color.bg, border:`1px solid ${color.border}`,
                  borderRadius:8, padding:8, color:color.text,
                  display:"flex", alignItems:"center",
                }}>{icon}</div>
                <span className="f-syne" style={{ fontWeight:700, color:"#e2e8f0", fontSize:14 }}>
                  {group}
                </span>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {items.map(s => <span key={s} className="badge">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const Projects = () => {
  const [ref, vis] = useInView();

  return (
    <section id="projects" ref={ref} style={{ padding:"100px 40px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{
          opacity:vis?1:0, transform:vis?"none":"translateY(22px)", transition:"all .7s ease",
        }}>
          <p className="sec-label">// work</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 14px" }}>
            Featured Projects
          </h2>
          <p className="f-syne" style={{ color:"#64748b", marginBottom:52, lineHeight:1.8, fontSize:16 }}>
            A selection of things I've built — from AI platforms to IoT systems.
          </p>
        </div>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(min(460px,100%),1fr))",
          gap:24,
        }}>
          {PROJECTS_DATA.map((p, i) => (
            <div key={i} className="proj-card" style={{
              opacity:vis?1:0, transform:vis?"none":"translateY(24px)",
              transition:`all .65s ease ${i*.15}s`,
            }}>
              {/* Accent top bar */}
              <div style={{
                height:2, borderRadius:2, marginBottom:24,
                background:`linear-gradient(90deg, ${p.accent}, transparent)`,
              }}/>

              {/* Header */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <div>
                  <div style={{ fontSize:30, marginBottom:6 }}>{p.emoji}</div>
                  <h3 className="f-syne" style={{ fontSize:17, fontWeight:700, color:"#f1f5f9", lineHeight:1.3 }}>
                    {p.title}
                  </h3>
                  <span className="f-mono" style={{ fontSize:11, color:"#475569" }}>{p.subtitle}</span>
                </div>
                <div style={{
                  width:10, height:10, borderRadius:"50%",
                  background:p.accent, boxShadow:`0 0 14px ${p.accent}`,
                  marginTop:4, flexShrink:0,
                }}/>
              </div>

              <p className="f-syne" style={{ color:"#64748b", fontSize:14, lineHeight:1.75, marginBottom:20 }}>
                {p.desc}
              </p>

              {/* Highlights */}
              <div style={{ marginBottom:22 }}>
                {p.highlights.map((h,hi) => (
                  <div key={hi} style={{ display:"flex", gap:8, marginBottom:7, alignItems:"flex-start" }}>
                    <ChevronRight size={13} style={{ color:p.accent, marginTop:3, flexShrink:0 }}/>
                    <span className="f-mono" style={{ fontSize:12, color:"#94a3b8", lineHeight:1.65 }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech tags */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {p.tech.map(t => (
                  <span key={t} className="f-mono" style={{
                    fontSize:11, padding:"3px 10px", borderRadius:5,
                    background:"rgba(255,255,255,.03)",
                    border:"1px solid rgba(255,255,255,.07)",
                    color:"#475569",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TIMELINE ─────────────────────────────────────────────────────────────────
const Timeline = () => {
  const [ref, vis] = useInView();

  return (
    <section id="timeline" ref={ref} style={{ padding:"100px 40px", background:"rgba(15,23,42,.28)" }}>
      <div style={{ maxWidth:820, margin:"0 auto" }}>
        <div style={{
          opacity:vis?1:0, transform:vis?"none":"translateY(22px)", transition:"all .7s ease",
        }}>
          <p className="sec-label">// journey</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 14px" }}>
            Experience & Education
          </h2>
          <p className="f-syne" style={{ color:"#64748b", marginBottom:56, lineHeight:1.8, fontSize:16 }}>
            My professional path and academic background.
          </p>
        </div>

        <div style={{ position:"relative" }}>
          <div className="tl-line"/>

          {TIMELINE_DATA.map((item, i) => {
            const ac = item.kind === "exp" ? "#22d3ee" : "#818cf8";
            return (
              <div key={i} style={{
                display:"flex", gap:28, marginBottom:44,
                opacity:vis?1:0, transform:vis?"none":"translateX(-22px)",
                transition:`all .65s ease ${i*.18}s`,
              }}>
                {/* Dot */}
                <div style={{ flexShrink:0, position:"relative", zIndex:1 }}>
                  <div style={{
                    width:40, height:40, borderRadius:"50%",
                    background:`${ac}12`,
                    border:`1.5px solid ${ac}`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:ac,
                  }}>
                    {item.icon}
                  </div>
                </div>

                {/* Card */}
                <div className="card" style={{ flex:1, padding:22 }}>
                  <div style={{
                    display:"flex", justifyContent:"space-between",
                    flexWrap:"wrap", gap:6, marginBottom:5,
                  }}>
                    <h3 className="f-syne" style={{ color:"#f1f5f9", fontWeight:700, fontSize:15 }}>
                      {item.title}
                    </h3>
                    <span className="f-mono" style={{ fontSize:11, color:"#475569" }}>{item.period}</span>
                  </div>

                  <div style={{ marginBottom:14 }}>
                    <span className="f-mono" style={{ fontSize:13, color:ac }}>{item.org}</span>
                    <span className="f-mono" style={{ fontSize:11, color:"#475569", marginLeft:8 }}>
                      · {item.location}
                    </span>
                  </div>

                  {item.points.map((pt,pi) => (
                    <div key={pi} style={{ display:"flex", gap:8, marginBottom:6, alignItems:"flex-start" }}>
                      <ChevronRight size={12} style={{ color:"#334155", marginTop:3, flexShrink:0 }}/>
                      <span className="f-syne" style={{ fontSize:13, color:"#94a3b8", lineHeight:1.65 }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────
const Certifications = () => {
  const [ref, vis] = useInView();

  return (
    <section id="certs" ref={ref} style={{ padding:"80px 40px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{
          opacity:vis?1:0, transform:vis?"none":"translateY(22px)", transition:"all .7s ease",
        }}>
          <p className="sec-label">// credentials</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 40px" }}>
            Certifications
          </h2>
        </div>

        <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
          {CERTS_DATA.map((c,i) => (
            <div key={i} className="card" style={{
              flex:"1 1 300px", padding:28,
              opacity:vis?1:0, transform:vis?"none":"translateY(16px)",
              transition:`all .6s ease ${i*.15}s`,
            }}>
              <div style={{ display:"flex", gap:18, alignItems:"flex-start" }}>
                <div style={{
                  background:`${c.color}14`, border:`1px solid ${c.color}30`,
                  borderRadius:10, padding:12, color:c.color, flexShrink:0,
                }}>
                  {c.icon}
                </div>
                <div>
                  <div className="f-mono" style={{
                    fontSize:10, color:"#475569",
                    letterSpacing:".12em", textTransform:"uppercase", marginBottom:4,
                  }}>{c.issuer}</div>
                  <h3 className="f-syne" style={{ color:"#f1f5f9", fontWeight:700, fontSize:15, marginBottom:4 }}>
                    {c.title}
                  </h3>
                  <div className="f-mono" style={{ fontSize:11, color:"#475569", marginBottom:8 }}>{c.sub}</div>
                  <p className="f-syne" style={{ fontSize:13, color:"#64748b", lineHeight:1.7 }}>{c.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT ──────────────────────────────────────────────────────────────────
const Contact = () => {
  const [ref, vis] = useInView();

  const links = [
    {
      icon:<Mail size={20}/>, label:"Email",
      val:"giridharansivakumar92@gmail.com",
      href:"mailto:giridharansivakumar92@gmail.com",
    },
    {
      icon:<Github size={20}/>, label:"GitHub",
      val:"github.com/Giridharan",
      href:"https://github.com/Giridharan",
    },
    {
      icon:<Linkedin size={20}/>, label:"LinkedIn",
      val:"linkedin.com/in/Giridharan",
      href:"https://linkedin.com/in/Giridharan",
    },
  ];

  return (
    <section id="contact" ref={ref} style={{
      padding:"100px 40px 80px",
      background:"linear-gradient(to bottom, rgba(15,23,42,.25), #030712)",
    }}>
      <div style={{ maxWidth:660, margin:"0 auto", textAlign:"center" }}>
        <div style={{
          opacity:vis?1:0, transform:vis?"none":"translateY(22px)", transition:"all .7s ease",
        }}>
          <p className="sec-label">// reach out</p>
          <h2 className="f-syne" style={{ fontSize:34, fontWeight:800, color:"#f8fafc", margin:"8px 0 16px" }}>
            Let's Connect
          </h2>
          <p className="f-syne" style={{
            color:"#64748b", lineHeight:1.85, marginBottom:52, fontSize:16,
          }}>
            Open to interesting opportunities, collaborations, or just a great conversation
            about code, AI, or anything in between.
          </p>

          <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:56 }}>
            {links.map((l,i) => (
              <a key={i} href={l.href} target="_blank" rel="noopener noreferrer"
                 className="c-link"
                 style={{
                   opacity:vis?1:0,
                   transform:vis?"none":"translateX(-16px)",
                   transition:`all .6s ease ${i*.12+.3}s`,
                 }}
              >
                <span style={{ color:"#22d3ee", flexShrink:0 }}>{l.icon}</span>
                <div style={{ textAlign:"left" }}>
                  <div className="f-mono" style={{
                    fontSize:10, color:"#475569",
                    textTransform:"uppercase", letterSpacing:".12em",
                  }}>{l.label}</div>
                  <div className="f-mono" style={{ fontSize:13, color:"#94a3b8" }}>{l.val}</div>
                </div>
                <ExternalLink size={14} style={{ color:"#334155", marginLeft:"auto", flexShrink:0 }}/>
              </a>
            ))}
          </div>

          <div className="f-mono" style={{ fontSize:12, color:"#1e293b" }}>
            Designed & built by Giridharan S · 2025
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ background:"#030712", minHeight:"100vh", color:"#e2e8f0", fontFamily:"'Syne', sans-serif" }}>
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
