import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Code2,
  Database,
  Github,
  Linkedin,
  Menu,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/portfolio-project-visual";
import { projects } from "@/lib/portfolio-projects";
import portrait from "@/assets/sahil-hero-transparent.png";
import tataCertificate from "@/assets/TataCertificate.jpeg.asset.json";
import deloitteCertificate from "@/assets/DeloiteCertificate.jpeg.asset.json";
import aiCertificate from "@/assets/AICertificate.jpeg.asset.json";
import genCertificate from "@/assets/GenCertificate.jpeg.asset.json";
import powerBICertificate from "@/assets/PowerBICertificate.jpeg.asset.json";
import adverkCertificate from "@/assets/AdverkCertificate.jpeg.asset.json";
import kaggleDeepLearningCertificate from "@/assets/KaggleDeepLearningCertificate.jpeg.asset.json";
import ciscoCybersecurityCertificate from "@/assets/CiscoCybersecurityCertificate.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahil Kumar | Data Scientist & Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Sahil Kumar, a Data Scientist and Software Engineer building intelligent data products and modern applications.",
      },
      { property: "og:title", content: "Sahil Kumar | Data Scientist & Software Engineer" },
      {
        property: "og:description",
        content: "Explore Sahil Kumar's work in data science, machine learning, and software engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const navItems = ["Home", "About", "Expertise", "Skills", "Projects", "Experience", "Certificates", "Contact"];

const certificates: Array<{
  number: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  skills: string[];
  image: string;
  code?: string;
}> = [
  {
    number: "01",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "06 December 2026",
    description: "Successfully completed Cisco Networking Academy's Introduction to Cybersecurity course.",
    skills: ["Cybersecurity"],
    image: ciscoCybersecurityCertificate.url,
    code: "4bc43a7a-5937-4863-8171-4f9b542669d8",
  },
  {
    number: "02",
    title: "Intro to Deep Learning",
    issuer: "Kaggle",
    year: "14 November 2026",
    description: "Successfully completed Kaggle's Intro to Deep Learning course.",
    skills: ["Deep Learning"],
    image: kaggleDeepLearningCertificate.url,
  },
  {
    number: "03",
    title: "Data Science Course Completion",
    issuer: "Adverk",
    year: "03 January 2026",
    description: "Completed the Adverk Data Science course, covering end-to-end data science practice from analysis to applied modelling.",
    skills: ["Data Science", "Course Completion"],
    image: adverkCertificate.url,
  },
  {
    number: "04",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata (via Forage)",
    year: "June 2026",
    description: "Exploratory data analysis and risk profiling, predicting delinquency with AI, data storytelling for a collections strategy, and implementing an AI-driven collections strategy.",
    skills: ["Generative AI", "Risk Profiling", "Data Storytelling"],
    image: tataCertificate.url,
    code: "6a3bc704281f57aab1cf59be",
  },
  {
    number: "05",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    year: "July 2026",
    description: "Practical tasks in data analysis and forensic technology, working through real client-style analytics scenarios.",
    skills: ["Data Analysis", "Forensic Technology"],
    image: deloitteCertificate.url,
    code: "6a3bc704281f57aab1cf59be",
  },
  {
    number: "06",
    title: "Artificial Intelligence Beginners Guide",
    issuer: "Simplilearn SkillUp",
    year: "14 October 2025",
    description: "Core artificial intelligence concepts, terminology, and the practical landscape of modern AI systems.",
    skills: ["Artificial Intelligence", "ML Foundations"],
    image: aiCertificate.url,
    code: "9169063",
  },
  {
    number: "07",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud · Simplilearn SkillUp",
    year: "12 October 2025",
    description: "Fundamentals of generative AI, how large models are built and applied, and where they fit into real products.",
    skills: ["Generative AI", "Google Cloud"],
    image: genCertificate.url,
    code: "9150583",
  },
  {
    number: "08",
    title: "Power BI for Beginners",
    issuer: "Microsoft · Simplilearn SkillUp",
    year: "11 October 2025",
    description: "Building interactive dashboards and reports, modelling data, and turning raw tables into clear business insight.",
    skills: ["Power BI", "Dashboards", "Reporting"],
    image: powerBICertificate.url,
    code: "9145087",
  },
];


const expertise = [
  { number: "01", title: "Data Science", icon: Database, copy: "Turning complex data into clear, useful decisions." },
  { number: "02", title: "Machine Learning", icon: Sparkles, copy: "Building predictive systems that learn from real patterns." },
  { number: "03", title: "Software Engineering", icon: Code2, copy: "Engineering dependable software with thoughtful structure." },
  { number: "04", title: "Full-Stack Development", icon: Braces, copy: "Creating polished digital products from interface to API." },
];

const stack = [
  { group: "Data Science", items: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"] },
  { group: "Programming", items: ["Java", "Python", "C++", "JavaScript"] },
  { group: "Web", items: ["HTML", "CSS", "JavaScript", "React.js"] },
  { group: "Backend", items: ["Java", "Spring Boot", "REST APIs"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
];

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [audioUnsupported, setAudioUnsupported] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<typeof certificates[number] | null>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const introRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (portraitRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        portraitRef.current.style.setProperty("--portrait-shift", `${Math.min(window.scrollY * 0.08, 34)}px`);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Warm up the voice list: browsers load speech voices asynchronously.
    window.speechSynthesis?.getVoices();
    const warm = () => window.speechSynthesis?.getVoices();
    window.speechSynthesis?.addEventListener?.("voiceschanged", warm);
    return () => window.speechSynthesis?.removeEventListener?.("voiceschanged", warm);
  }, []);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const goTo = (label: string) => {
    setMenuOpen(false);
    document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleVoiceIntro = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setAudioUnsupported(true);
      return;
    }

    if (audioReady) {
      window.speechSynthesis.cancel();
      introRef.current = null;
      setAudioReady(false);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    const introduction = new SpeechSynthesisUtterance(
      "Hi, I'm Sahil Kumar. I'm a B.Tech Computer Science Engineering student passionate about data science, machine learning, and software engineering. I build data-driven solutions, machine learning models, and modern software applications. Explore my projects and get in touch.",
    );
    introduction.lang = "en-GB";
    introduction.rate = 1.15;
    introduction.pitch = 0.95;
    const englishVoice =
      voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-gb" && /male|daniel|arthur|oliver|george|ryan|thomas/i.test(v.name))
      ?? voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-gb" && !/female|kate|serena|sonia|libby|hazel|emma|ava/i.test(v.name))
      ?? voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-gb")
      ?? voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-us" && /male|david|alex|guy|christopher/i.test(v.name))
      ?? voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-us");
    if (englishVoice) {
      introduction.voice = englishVoice;
    } else {
      introduction.pitch = 0.85;
    }
    const finishIntroduction = () => {
      if (introRef.current === introduction) {
        introRef.current = null;
        setAudioReady(false);
      }
    };
    introduction.onend = finishIntroduction;
    introduction.onerror = finishIntroduction;
    introRef.current = introduction;
    setAudioUnsupported(false);
    setAudioReady(true);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(introduction);
  };

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section id="home" className="hero relative min-h-[760px] overflow-hidden bg-primary text-primary-foreground lg:min-h-screen">
        <div className="hero-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "nav-scrolled" : ""}`}>
          <div className="mx-auto grid h-20 max-w-[1480px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:px-12">
            <button className="flex items-center gap-3" onClick={() => goTo("Home")} aria-label="Go to home"><img src="/favicon.svg" alt="SK crowned logo" className="h-11 w-11 rounded-lg object-contain" /><span className="font-display text-xl font-black tracking-normal">Sahil<span className="text-hero-ink">.</span></span></button>
            <nav className="hidden items-center justify-center gap-7 lg:flex" aria-label="Primary navigation">
              {navItems.map((item) => (
                <button key={item} onClick={() => goTo(item)} className="nav-link text-xs font-semibold uppercase tracking-[0.16em]">{item}</button>
              ))}
              <a href="projects/" className="nav-link text-xs font-semibold uppercase tracking-[0.16em]">Gallery</a>
            </nav>
            <Button asChild className="hidden h-11 rounded-full border border-primary-foreground/35 bg-primary-foreground px-5 text-primary hover:bg-primary-foreground/90 lg:inline-flex">
              <a href="#contact">Let's Talk <ArrowUpRight /></a>
            </Button>
            <Button size="icon" variant="ghost" onClick={() => setMenuOpen((value) => !value)} className="rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground lg:hidden" aria-label="Toggle navigation">
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
          {menuOpen && (
            <nav className="mx-4 grid gap-1 rounded-md border border-primary-foreground/20 bg-primary px-4 py-4 shadow-2xl lg:hidden">
              {navItems.map((item) => (
                <button key={item} onClick={() => goTo(item)} className="border-b border-primary-foreground/15 py-3 text-left text-sm font-semibold uppercase">{item}</button>
              ))}
              <a href="projects/" onClick={() => setMenuOpen(false)} className="border-b border-primary-foreground/15 py-3 text-left text-sm font-semibold uppercase">Project Gallery</a>
            </nav>
          )}
        </header>

        <div className="hero-layout relative mx-auto grid min-h-[760px] max-w-[1480px] items-center px-5 pb-24 pt-28 sm:px-8 lg:min-h-screen lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:pb-12 lg:pt-24">
          <div className="relative z-20 max-w-4xl pt-5 lg:pt-0">
            <p className="hero-reveal mb-5 text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/75 sm:text-sm">Data Science × Software Engineering</p>
            <h1 className="font-display hero-reveal text-[clamp(3.2rem,6.5vw,7.6rem)] font-black leading-[0.88] tracking-normal">
              Hi, I’m<br />Sahil Kumar.<br /><span className="font-serif font-normal italic">I build with</span><br />data &amp; code.
            </h1>
            <p className="hero-reveal mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              I build data-driven solutions, machine learning models and modern software applications.
            </p>
            <div className="hero-reveal mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-13 rounded-full bg-primary-foreground px-6 text-primary shadow-none hover:-translate-y-1 hover:bg-primary-foreground/90">
                <a href="#projects">View My Work <ArrowRight /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-primary-foreground/45 bg-transparent px-6 text-primary-foreground shadow-none hover:-translate-y-1 hover:bg-primary-foreground hover:text-primary">
                <a href="#contact">Contact Me <ArrowUpRight /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-primary-foreground/45 bg-transparent px-6 text-primary-foreground shadow-none hover:-translate-y-1 hover:bg-primary-foreground hover:text-primary">
                <a href="/Sahil_Kumar_Resume.docx" download="Sahil_Kumar_Resume.docx">Download Resume <ArrowDown className="animate-bounce" /></a>
              </Button>
            </div>
          </div>

          <div className="hero-portrait-stage relative z-10 mt-16 min-h-[650px] lg:mt-0 lg:h-[calc(100vh-5rem)] lg:min-h-[700px]">
            <div className="portrait-orbit absolute left-1/2 top-[45%] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-foreground/25 sm:h-[580px] sm:w-[580px] lg:h-[min(42vw,650px)] lg:w-[min(42vw,650px)]" aria-hidden="true" />
            <div className="portrait-halo absolute left-1/2 top-[43%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground/10 sm:h-[470px] sm:w-[470px]" aria-hidden="true" />
            <img ref={portraitRef} src={portrait} alt="Sahil Kumar in a navy suit" className="portrait-image absolute bottom-[-2px] left-1/2 z-10 h-[610px] max-w-none -translate-x-1/2 object-contain sm:h-[720px] lg:left-[54%] lg:h-[min(80vh,900px)]" />

            <button onClick={toggleVoiceIntro} className="voice-pill absolute left-0 top-8 z-30 flex items-center gap-3 rounded-full border border-primary-foreground/30 bg-primary/70 p-2 pr-5 text-left backdrop-blur-md sm:left-8 lg:left-[-3%] lg:top-[22%]" aria-label={audioUnsupported ? "Speech playback unavailable" : audioReady ? "Stop introduction" : "Listen to my introduction"}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-foreground text-primary">{audioReady ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}</span>
              <span><span className="block text-[10px] uppercase tracking-[0.18em] text-primary-foreground/60">Browser voice</span><span className="text-sm font-semibold">{audioUnsupported ? "Speech unavailable" : audioReady ? "Stop introduction" : "Listen to my intro"}</span></span>
            </button>

            <aside className="intro-card absolute bottom-5 left-1/2 z-30 w-[min(92vw,390px)] -translate-x-1/2 rounded-md bg-card p-5 text-card-foreground shadow-2xl sm:bottom-8 sm:left-auto sm:right-0 sm:translate-x-0 lg:bottom-[9%] lg:right-[-1%]">
              <span className="speech-pointer absolute -top-3 right-14 h-7 w-7 rotate-45 bg-card" aria-hidden="true" />
              <p className="font-display text-2xl font-black">Hi, I’m Sahil Kumar</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">I’m a B.Tech Computer Science Engineering student passionate about Data Science, Machine Learning and Software Engineering.</p>
              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4">
                <div><dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-primary">Education</dt><dd className="mt-1 text-xs font-semibold">B.Tech CSE</dd></div>
                <div><dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-primary">Focus</dt><dd className="mt-1 text-xs font-semibold">Data • ML • SE</dd></div>
                <div><dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-primary">Goal</dt><dd className="mt-1 text-xs font-semibold">Build real solutions</dd></div>
              </dl>
            </aside>

            <div className="rotating-badge absolute bottom-[22%] right-[-28px] z-20 hidden h-32 w-32 place-items-center rounded-full border border-primary-foreground/45 sm:grid lg:bottom-[4%] lg:left-0 lg:right-auto">
              <svg className="absolute inset-0 h-full w-full animate-spin-slow" viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="badgePath" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
                <text className="fill-current text-[8px] font-bold uppercase tracking-[0.22em]"><textPath href="#badgePath">Data Science • Software Engineering • </textPath></text>
              </svg>
              <Code2 className="h-7 w-7" />
            </div>
          </div>

          <a href="#about" className="absolute bottom-7 left-5 z-30 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] sm:left-8 lg:flex lg:left-12">Scroll down <ArrowDown className="animate-bounce-subtle h-4 w-4" /></a>
        </div>
      </section>

      <section id="about" className="section-pad bg-background">
        <div className="mx-auto max-w-[1360px]">
          <p data-reveal className="reveal section-label">About me</p>
          <div className="mt-8 grid gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
            <h2 data-reveal className="reveal font-display text-[clamp(3.4rem,7vw,8rem)] font-black leading-[0.9] tracking-normal">Turning data,<br />ideas &amp; code<br />into <span className="reality-mark font-serif font-normal italic">reality.</span></h2>
            <div data-reveal className="reveal lg:pt-16">
              <p className="text-xl leading-relaxed sm:text-2xl">I’m Sahil Kumar, a B.Tech Computer Science Engineering student passionate about data, technology and software development.</p>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">I enjoy solving real-world problems through data-driven insights, machine learning and clean software.</p>
              <dl className="mt-12 grid gap-6 border-t border-foreground/15 pt-7 sm:grid-cols-3">
                <Info label="Education" value="B.Tech CSE" />
                <Info label="Focus" value="Data Science, ML & Software Engineering" />
                <Info label="Goal" value="Build meaningful intelligent solutions" />
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="section-pad bg-soft">
        <div className="mx-auto max-w-[1360px]">
          <div data-reveal className="reveal flex items-end justify-between gap-6">
            <div><p className="section-label">Expertise</p><h2 className="mt-5 font-display text-6xl font-black tracking-normal sm:text-8xl">What I Do</h2></div>
            <p className="hidden max-w-xs text-right text-sm text-muted-foreground md:block">Four disciplines. One goal: useful, intelligent digital products.</p>
          </div>
          <div className="expertise-grid mt-16 grid gap-5 md:grid-cols-2">
            {expertise.map(({ number, title, icon: Icon, copy }, index) => (
              <article key={title} data-reveal className={`reveal expertise-card group relative min-h-72 overflow-hidden rounded-md border-2 border-primary bg-background p-7 sm:p-9 card-tilt-${index + 1}`}>
                <div className="flex items-start justify-between"><span className="font-mono text-sm text-primary">/{number}</span><Icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" /></div>
                <h3 className="mt-16 max-w-lg font-display text-4xl font-black uppercase leading-none tracking-normal sm:text-5xl">{title}</h3>
                <p className="mt-5 max-w-md text-sm text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-pad bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1360px]">
          <p data-reveal className="reveal section-label text-primary-bright">Technical stack</p>
          <h2 data-reveal className="reveal mt-5 max-w-4xl font-display text-[clamp(3.2rem,6vw,7rem)] font-black leading-[0.95] tracking-normal">Technologies<br />I Work With</h2>
          <div className="mt-16 border-t border-ink-foreground/20">
            {stack.map((category, index) => (
              <div key={category.group} data-reveal className="reveal grid gap-5 border-b border-ink-foreground/20 py-7 md:grid-cols-[80px_240px_1fr] md:items-center">
                <span className="font-mono text-xs text-primary-bright">0{index + 1}</span>
                <h3 className="font-display text-xl font-bold uppercase">{category.group}</h3>
                <div className="flex flex-wrap gap-x-7 gap-y-2 text-ink-foreground/65">{category.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-pad bg-background">
        <div className="mx-auto max-w-[1360px]">
          <p data-reveal className="reveal section-label">Selected work</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="reveal font-display text-[clamp(3.6rem,7vw,8rem)] font-black leading-none tracking-normal">Selected Projects</h2>
            <Button asChild variant="outline" className="rounded-full">
              <a href="projects/">Explore project gallery <ArrowUpRight /></a>
            </Button>
          </div>
          <div className="mt-16 grid gap-20">
            {projects.map((project, index) => (
              <article key={project.title} data-reveal className="reveal project-row group grid gap-8 border-t border-foreground/20 pt-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
                <ProjectVisual motif={project.motif} number={project.number} />
                <div className="flex flex-col justify-center lg:py-10">
                  <span className="font-mono text-sm text-primary">PROJECT / {project.number}</span>
                  <h3 className="mt-4 font-display text-4xl font-black leading-[1.02] tracking-normal sm:text-6xl">{project.title}</h3>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-foreground/20 px-3 py-1.5 text-xs font-medium">{tag}</span>)}</div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="outline" className="rounded-full hover:bg-primary-foreground/90 hover:text-primary">
                      <a href={project.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
                    </Button>
                    {project.demo ? (
                      <Button asChild className="rounded-full">
                        <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight /></a>
                      </Button>
                    ) : (
                      <span className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm text-muted-foreground">Demo not published</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section-pad bg-soft">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div data-reveal className="reveal"><p className="section-label">Experience / Journey</p><h2 className="mt-5 font-display text-6xl font-black leading-none tracking-normal sm:text-8xl">Always<br />learning.</h2></div>
          <div className="relative border-l border-primary/35 pl-8 sm:pl-12">
            <div data-reveal className="reveal relative pb-14"><span className="timeline-dot" /><p className="font-mono text-xs uppercase text-primary">Present focus</p><h3 className="mt-3 text-3xl font-bold">B.Tech Computer Science Engineering</h3><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Developing a strong foundation across computer science, software development, data science, and machine learning.</p></div>
            <div data-reveal className="reveal relative"><span className="timeline-dot" /><p className="font-mono text-xs uppercase text-primary">Building next</p><h3 className="mt-3 text-3xl font-bold">Intelligent real-world solutions</h3><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Applying data, models, and modern engineering practices to meaningful problems while continuously sharpening technical craft.</p></div>
          </div>
        </div>
      </section>

      <section id="certificates" className="section-pad bg-background">
        <div className="mx-auto max-w-[1360px]">
          <div data-reveal className="reveal flex items-end justify-between gap-6">
            <div>
              <p className="section-label">Credentials</p>
              <h2 className="mt-5 font-display text-[clamp(3.6rem,7vw,8rem)] font-black leading-none tracking-normal">Certificates</h2>
            </div>
            <p className="hidden max-w-xs text-right text-sm text-muted-foreground md:block">Verified learning that backs the skills behind every project.</p>
          </div>
          <div className="certificate-grid mt-16 grid gap-5 md:grid-cols-2">
            {certificates.map((certificate) => (
              <article
                key={certificate.title}
                data-reveal
                className="reveal certificate-card group relative overflow-hidden rounded-md border border-foreground/15 bg-soft cursor-pointer"
                onClick={() => setActiveCertificate(certificate)}
                role="button"
                tabIndex={0}
                aria-label={`Open ${certificate.title} certificate`}
                onKeyDown={(e) => e.key === "Enter" && setActiveCertificate(certificate)}
              >
                <div className="overflow-hidden border-b border-foreground/10 bg-background">
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                    loading="lazy"
                    className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-sm text-primary">/{certificate.number}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-background text-primary">
                      <Award className="h-5 w-5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
                    </span>
                  </div>
                  <h3 className="mt-6 max-w-md font-display text-2xl font-black leading-tight tracking-normal sm:text-3xl">{certificate.title}</h3>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{certificate.issuer}</span>
                    <span className="hidden h-1 w-1 rounded-full bg-muted-foreground sm:inline" />
                    <span className="font-mono text-xs">{certificate.year}</span>
                  </div>
                  <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">{certificate.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {certificate.skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-foreground/15 bg-background px-3 py-1.5 text-xs font-medium">{skill}</span>
                    ))}
                  </div>
                  {certificate.code && <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground">Verification code · {certificate.code}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-primary px-5 py-24 text-primary-foreground sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div data-reveal className="reveal relative mx-auto max-w-[1360px]">
          <p className="section-label text-primary-foreground/65">Start a conversation</p>
          <h2 className="mt-8 max-w-6xl font-display text-[clamp(4rem,9vw,10rem)] font-black leading-[0.86] tracking-normal">Let’s build<br /><span className="font-serif font-normal italic">something</span> meaningful.</h2>
          <p className="mt-10 max-w-xl text-lg text-primary-foreground/75">Have an idea, project or opportunity? I’d love to hear about it.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" className="h-13 rounded-full bg-primary-foreground px-7 text-primary hover:bg-primary-foreground/90" title="Contact details can be connected when provided">Let's Talk <ArrowUpRight /></Button>
            <Button size="lg" variant="outline" asChild className="h-13 rounded-full border-primary-foreground/40 bg-transparent px-7 text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="https://www.linkedin.com/in/sahilkumar121" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a></Button>
            <Button size="lg" variant="outline" asChild className="h-13 rounded-full border-primary-foreground/40 bg-transparent px-7 text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="https://github.com/sahilkumar727" target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a></Button>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-10 text-ink-foreground sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1360px] gap-8 border-t border-ink-foreground/20 pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div><div className="flex items-center gap-3"><img src="/favicon.svg" alt="SK crowned logo" className="h-14 w-14 rounded-lg object-contain" /><p className="font-display text-4xl font-black">Sahil<span className="text-primary-bright">.</span></p></div><p className="mt-2 text-sm text-ink-foreground/55">Data Scientist × Software Engineer</p></div>
          <div className="flex flex-wrap gap-5 text-sm text-ink-foreground/70">
            <a href="https://github.com/sahilkumar727" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary-foreground">GitHub</a>
            <a href="https://www.linkedin.com/in/sahilkumar121" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary-foreground">LinkedIn</a>
            <span>Email</span>
          </div>
        </div>
      </footer>

      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">{label}</dt><dd className="mt-2 text-sm font-semibold leading-snug">{value}</dd></div>;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

function CertificateModal({
  certificate,
  onClose,
}: {
  certificate: typeof certificates[number];
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragStart = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 });
  const transformRef = useRef({ scale: 1, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    transformRef.current = { scale, offsetX: offset.x, offsetY: offset.y };
  }, [scale, offset]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const clampOffset = (nextScale: number, ox: number, oy: number) => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return { x: ox, y: oy };
    const rect = container.getBoundingClientRect();
    const imgRect = image.getBoundingClientRect();
    const scaledWidth = imgRect.width * nextScale;
    const scaledHeight = imgRect.height * nextScale;
    const maxX = Math.max(0, (scaledWidth - rect.width) / 2);
    const maxY = Math.max(0, (scaledHeight - rect.height) / 2);
    return { x: Math.max(-maxX, Math.min(maxX, ox)), y: Math.max(-maxY, Math.min(maxY, oy)) };
  };

  const updateZoom = (nextScale: number, anchorX?: number, anchorY?: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const px = anchorX ?? rect.width / 2;
    const py = anchorY ?? rect.height / 2;
    const { scale: currentScale, offsetX, offsetY } = transformRef.current;
    const k = nextScale / currentScale;
    const nextX = px - (px - offsetX) * k;
    const nextY = py - (py - offsetY) * k;
    const clamped = clampOffset(nextScale, nextX, nextY);
    setScale(nextScale);
    setOffset(clamped);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, transformRef.current.scale * Math.exp(-dy * 0.0015)));
    const rect = containerRef.current?.getBoundingClientRect();
    updateZoom(next, rect ? e.clientX - rect.left : undefined, rect ? e.clientY - rect.top : undefined);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (scale <= 1) return;
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, offsetX: offset.x, offsetY: offset.y };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    const clamped = clampOffset(scale, dragStart.current.offsetX + dx, dragStart.current.offsetY + dy);
    setOffset(clamped);
  };

  const handlePointerUp = () => setDragging(false);

  const zoomIn = () => updateZoom(Math.min(MAX_ZOOM, scale * 1.25));
  const zoomOut = () => updateZoom(Math.max(MIN_ZOOM, scale / 1.25));
  const resetZoom = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-md bg-background shadow-2xl lg:grid-cols-[1.2fr_.8fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-ink-foreground transition-colors hover:bg-ink"
          aria-label="Close certificate"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          ref={containerRef}
          className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-soft touch-none"
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "default" }}
        >
          <img
            ref={imageRef}
            src={certificate.image}
            alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
            className="max-h-[70vh] w-auto max-w-full select-none object-contain transition-transform will-change-transform"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
            draggable={false}
          />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-foreground/10 bg-background/90 p-1.5 shadow-lg backdrop-blur">
            <button onClick={zoomOut} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" aria-label="Zoom out"><ZoomOut className="h-4 w-4" /></button>
            <span className="min-w-[3.5rem] text-center text-xs font-mono font-semibold">{Math.round(scale * 100)}%</span>
            <button onClick={zoomIn} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" aria-label="Zoom in"><ZoomIn className="h-4 w-4" /></button>
            <button onClick={resetZoom} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" aria-label="Reset zoom"><RotateCcw className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="max-h-[40vh] overflow-y-auto p-6 sm:p-8 lg:max-h-[90vh]">
          <span className="font-mono text-sm text-primary">/{certificate.number}</span>
          <h3 id="certificate-modal-title" className="mt-3 font-display text-2xl font-black leading-tight tracking-normal sm:text-3xl">{certificate.title}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{certificate.issuer}</span>
            <span className="hidden h-1 w-1 rounded-full bg-muted-foreground sm:inline" />
            <span className="font-mono text-xs">{certificate.year}</span>
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">{certificate.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-foreground/15 bg-soft px-3 py-1.5 text-xs font-medium">{skill}</span>
            ))}
          </div>
          {certificate.code && (
            <div className="mt-8 border-t border-border pt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Verification code</p>
              <p className="mt-2 font-mono text-sm">{certificate.code}</p>
            </div>
          )}
          <p className="mt-6 text-xs text-muted-foreground">Tip: scroll or pinch to zoom, drag to pan.</p>
        </div>
      </div>
    </div>
  );
}