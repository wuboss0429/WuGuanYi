import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  Mail,
  Menu,
  MessageSquareText,
  MoveUpRight,
  Sparkles,
  Trophy,
  X,
  Globe2,
  Plane,
  BookOpen,
  Cloud,
} from "lucide-react";
import {
  contactEmail,
  projects,
  skillGroups,
  type Project,
} from "@/data/profile";
import {
  languageNames,
  localizedProjects,
  ui,
  type Lang,
} from "@/data/locales";
import ProjectDialog from "@/components/portfolio/ProjectDialog";

const sectionIds = ["about", "graduate", "work", "experience", "contact"];
const graduateMilestones = [
  { id: "exchange" },
  { id: "korea" },
  { id: "itam", proof: "itam-31-2025.jpg" },
  { id: "twsc2" },
  { id: "icim", proof: "icim-2025.jpg" },
  { id: "cloudSkills", proof: "cloud-computing-north-division-2025.jpg" },
  { id: "mobile" },
  { id: "awsAndEmi" },
] as const;
const credentials = [
  {
    title: "AWS Cloud Practitioner",
    subtitle: "CLOUD FOUNDATIONS",
    year: 2024,
    icon: Cloud,
    proof: "aws-cloud-practitioner.png",
  },
  {
    title: "Oracle Java SE 8",
    subtitle: "PROGRAMMER I (1Z0-808)",
    year: 2023,
    icon: FileText,
    proof: "oracle-java-se-8.png",
  },
  {
    title: "ERP Planner",
    subtitle: "ENTERPRISE RESOURCE PLANNING",
    year: 2023,
    icon: Database,
    proof: "erp-planner.jpg",
  },
];
const gmailComposeUrl = contactEmail
  ? `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: contactEmail })}`
  : null;
const filtersByLang: Record<Lang, string[]> = {
  zh: ["全部作品", "網站與系統", "互動應用", "作業系統"],
  en: ["All work", "Web & Systems", "Interactive", "Operating Systems"],
  ko: ["전체", "웹·시스템", "인터랙티브", "운영체제"],
};
const categoryMap: Record<Lang, Record<string, string>> = {
  zh: {
    全部作品: "全部作品",
    網站與系統: "網站與系統",
    互動應用: "互動應用",
    作業系統: "作業系統",
  },
  en: {
    "All work": "All work",
    "Web & Systems": "Web & Systems",
    Interactive: "Interactive",
    "Operating Systems": "Operating Systems",
  },
  ko: {
    전체: "전체",
    "웹·시스템": "웹·시스템",
    인터랙티브: "인터랙티브",
    운영체제: "운영체제",
  },
};

function SectionIndex({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-index">
      <span>{number}</span>
      <span>{label}</span>
    </div>
  );
}
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("|").map((line, i) => (
        <span key={i}>
          {line}
          {i < text.split("|").length - 1 && <br />}
        </span>
      ))}
    </>
  );
}
export default function Home() {
  const [lang, setLang] = useState<Lang>(
    () =>
      (typeof window !== "undefined" &&
        (localStorage.getItem("portfolio-lang") as Lang)) ||
      "zh"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [filter, setFilter] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const t = ui[lang];
  const localized = useMemo(() => localizedProjects(projects, lang), [lang]);
  const filters = filtersByLang[lang];
  useEffect(() => {
    localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
  }, [lang]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(
          entry => entry.isIntersecting && setActive(entry.target.id)
        ),
      { rootMargin: "-15% 0px -65% 0px" }
    );
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  const copyEmail = async () => {
    if (!contactEmail) return;
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };
  const selectedCategory = ["", "網站與系統", "互動應用", "作業系統"][filter];
  const visibleProjects = localized.filter(
    project =>
      filter === 0 ||
      projects.find(source => source.id === project.id)?.category ===
        selectedCategory
  );
  const navItems = sectionIds.map((id, i) => ({ id, label: t.nav[i] }));
  const setLanguage = (next: Lang) => {
    setLang(next);
    setMenuOpen(false);
    setFilter(0);
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Guan-Yi Wu, home">
            <span className="brand-mark">
              Guan-Yi Wu<span>.</span>
            </span>
            <span className="brand-name">
              吳冠毅<span>PERSONAL PORTFOLIO</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map(item => (
              <a
                key={item.id}
                className={active === item.id ? "active" : ""}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="language-switcher" aria-label="Language selector">
            {(Object.keys(languageNames) as Lang[]).map(code => (
              <button
                key={code}
                className={lang === code ? "selected" : ""}
                onClick={() => setLanguage(code)}
                aria-pressed={lang === code}
              >
                {languageNames[code]}
              </button>
            ))}
          </div>
          <a
            className="resume-button"
            href="/CV.pdf"
            download="Guan-Yi-Wu-CV.pdf"
          >
            <ArrowDownToLine size={16} />
            <span>{t.download}</span>
            <small>PDF</small>
          </a>
          <button
            className="menu-toggle icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav
            className="mobile-nav"
            id="mobile-menu"
            aria-label="Mobile navigation"
          >
            {navItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight size={18} />
              </a>
            ))}
            <div className="mobile-languages">
              {(Object.keys(languageNames) as Lang[]).map(code => (
                <button
                  key={code}
                  className={lang === code ? "selected" : ""}
                  onClick={() => setLanguage(code)}
                >
                  {languageNames[code]}
                </button>
              ))}
            </div>
            <a
              href="/CV.pdf"
              download="Guan-Yi-Wu-CV.pdf"
              onClick={() => setMenuOpen(false)}
            >
              {t.download}
              <ArrowDownToLine size={18} />
            </a>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              {t.availability}
              <span className="availability-rule" />
            </div>
            <p className="hero-greeting">
              {t.greeting}
              <span className="greeting-dot">.</span>
            </p>
            <h1 id="hero-title">
              <Lines text={t.heroTitle} />
            </h1>
            <p className="hero-description">
              <Lines text={t.heroDescription} />
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                {t.explore}
                <ArrowUpRight size={19} />
              </a>
              <a className="quiet-link" href="#experience">
                {t.knowMore}
                <ArrowRight size={17} />
              </a>
              {gmailComposeUrl && (
                <a
                  className="hero-email"
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail size={16} />
                  {t.send}
                </a>
              )}
            </div>
            <div className="hero-proof" aria-label="Career highlights">
              <div>
                <strong>WISTRON</strong>
                <span>
                  {lang === "zh"
                    ? "IT／系統分析實習"
                    : lang === "en"
                      ? "IT / systems internship"
                      : "IT·시스템 분석 인턴"}
                </span>
              </div>
              <div>
                <strong>TOP 10</strong>
                <span>
                  {lang === "zh"
                    ? "全國雲端運算競賽"
                    : lang === "en"
                      ? "National cloud competition"
                      : "전국 클라우드 대회"}
                </span>
              </div>
              <div>
                <strong>AWS</strong>
                <span>Cloud Practitioner</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-label">
              A LITTLE ABOUT ME <span>↙</span>
            </div>
            <div className="portrait-frame">
              <div className="portrait-corner corner-top" />
              <img
                className="portrait"
                src="/images/portrait.jpg"
                alt={
                  lang === "zh" ? "吳冠毅的個人照片" : "Portrait of Guan-Yi Wu"
                }
                width="366"
                height="505"
                fetchPriority="high"
              />
              <div className="portrait-corner corner-bottom" />
              <span className="portrait-caption">
                CURIOUS MIND. GLOBAL OUTLOOK.
              </span>
            </div>
            <div className="portrait-sticker">
              <Sparkles size={16} />
              <span>
                {lang === "zh"
                  ? "用好奇心探索"
                  : lang === "en"
                    ? "LEARN WITH CURIOSITY"
                    : "호기심으로 배우고"}
                <br />
                <strong>
                  {lang === "zh"
                    ? "用行動累積可能"
                    : lang === "en"
                      ? "BUILD WITH PURPOSE"
                      : "책임감 있게 만듭니다"}
                </strong>
              </span>
            </div>
            <div className="portrait-side">INFORMATION MANAGEMENT / TAIWAN</div>
          </div>
          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} /> SCROLL TO DISCOVER
          </a>
        </section>

        <div className="stats-wrap">
          <div className="stats page-width">
            <div className="stat">
              <span className="stat-value">
                2023
              </span>
              <div>
                {lang === "zh"
                  ? "緯創 IT 實習"
                  : lang === "en"
                    ? "Wistron IT internship"
                    : "Wistron IT 인턴십"}
                <span>
                  {lang === "zh"
                    ? "企業系統與 SQL Server"
                    : lang === "en"
                      ? "Enterprise systems & SQL Server"
                      : "기업 시스템·SQL Server"}
                </span>
              </div>
            </div>
            <div className="stat">
              <span className="stat-value">Top 10</span>
              <div>
                {lang === "zh"
                  ? "雲端運算競賽"
                  : lang === "en"
                    ? "Cloud competition"
                    : "클라우드 대회"}
                <span>
                  {lang === "zh"
                    ? "北區第 5 名・全國前 10"
                    : lang === "en"
                      ? "5th North Division · national top 10"
                      : "북부 5위·전국 Top 10"}
                </span>
              </div>
            </div>
            <div className="stat">
              <span className="stat-value">
                04
              </span>
              <div>
                {lang === "zh"
                  ? "代表作品"
                  : lang === "en"
                    ? "Featured projects"
                    : "주요 프로젝트"}
                <span>
                  {lang === "zh"
                    ? "系統、網站、AR 與 Linux"
                    : lang === "en"
                      ? "Systems, web, AR & Linux"
                      : "시스템·웹·AR·Linux"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <section id="about" className="about-section page-width section-space">
          <SectionIndex number="01" label={t.section[0]} />
          <div className="about-heading">
            <h2>
              <Lines text={t.aboutTitle} />
            </h2>
            <div className="about-text">
              {t.aboutText.map(text => (
                <p key={text}>{text}</p>
              ))}
              <div>
                <div className="education-line">
                  <span className="education-dot" aria-hidden="true" />
                  <span>{t.school}</span>
                  <small>
                    {lang === "zh"
                      ? "碩二"
                      : lang === "en"
                        ? "M.S. Year 2"
                        : "석사 2년차"}
                  </small>
                </div>
                <a
                  className="proof-link education-proof"
                  href="/documents/graduate-transcript.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.graduateTranscript}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <div>
                <div className="education-line">
                  <span className="education-dot" aria-hidden="true" />
                  <span>{t.undergrad}</span>
                  <small>{t.undergradStatus}</small>
                </div>
                <a
                  className="proof-link education-proof"
                  href="/documents/undergraduate-transcript.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.undergradTranscript}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => {
              const Icon = [Code2, Database, MessageSquareText][index];
              return (
                <div className="skill-group" key={group.title}>
                  <div className="skill-title">
                    <Icon size={22} strokeWidth={1.5} />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>
                    {lang === "zh"
                      ? group.title
                      : index === 0
                        ? lang === "en"
                          ? "Software development"
                          : "소프트웨어 개발"
                        : index === 1
                          ? lang === "en"
                            ? "Data & systems"
                            : "데이터·시스템"
                          : lang === "en"
                            ? "Tools & workflow"
                            : "도구·워크플로"}
                  </h3>
                  <p>{group.english}</p>
                  <div className="tags">
                    {group.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="graduate" className="graduate-section section-space">
          <div className="page-width">
            <SectionIndex number="02" label={t.section[1]} />
            <div className="section-heading graduate-heading">
              <div>
                <h2>
                  <Lines text={t.graduateTitle} />
                </h2>
                <p>{t.graduateDesc}</p>
              </div>
              <span className="graduate-badge">
                <Globe2 size={18} /> {t.current}
              </span>
            </div>
            <div className="graduate-layout">
              <div className="graduate-profile">
                <span className="eyebrow">{t.current}</span>
                <h3>{t.master}</h3>
                <a
                  className="proof-link"
                  href="/documents/graduate-transcript.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.graduateTranscript}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <div className="graduate-research">
                  <FileText size={24} aria-hidden="true" />
                  <div>
                    <strong>{t.research}</strong>
                    <h4>{t.researchTitle}</h4>
                    <p>{t.researchText}</p>
                    <p>{t.researchKeywords}</p>
                  </div>
                </div>
              </div>
              <div className="exchange-cards">
                <article className="exchange-card">
                  <span className="exchange-icon">
                    <BookOpen size={21} />
                  </span>
                  <div>
                    <span className="eyebrow">01 / {t.current}</span>
                    <h3>{t.exchange}</h3>
                    <p>
                      {lang === "zh"
                        ? "2026 年 9 月 1 日至 12 月 18 日，於韓國大邱慶北大學進行交換學生學習，持續累積跨文化學習與校園交流經驗。"
                        : lang === "en"
                          ? "From September 1 to December 18, 2026, I am studying as an exchange student at Kyungpook National University in Daegu, continuing to build cross-cultural learning and campus exchange experience."
                          : "2026년 9월 1일부터 12월 18일까지 대구 경북대학교에서 교환학생으로 공부하며 다문화 학습과 캠퍼스 교류 경험을 쌓고 있습니다."}
                    </p>
                    <div className="project-tags">
                      <span>Daegu</span>
                      <span>Kyungpook National University</span>
                      <span>{t.current}</span>
                    </div>
                  </div>
                </article>
                <article className="exchange-card">
                  <span className="exchange-icon">
                    <Globe2 size={21} />
                  </span>
                  <div>
                    <span className="eyebrow">02 / {t.international}</span>
                    <h3>{t.korea}</h3>
                    <p>{t.koreaText}</p>
                    <div className="project-tags">
                      <span>South Korea</span>
                      <span>Busan</span>
                      <span>Pusan National University</span>
                    </div>
                  </div>
                </article>
                <article className="exchange-card">
                  <span className="exchange-icon">
                    <Plane size={21} />
                  </span>
                  <div>
                    <span className="eyebrow">03 / {t.international}</span>
                    <h3>{t.japan}</h3>
                    <p>{t.japanText}</p>
                    <div className="project-tags">
                      <span>Japan</span>
                      <span>Rakuten</span>
                      <span>Cross-cultural</span>
                    </div>
                  </div>
                </article>
                <article className="exchange-card">
                  <span className="exchange-icon">
                    <Cloud size={21} />
                  </span>
                  <div>
                    <span className="eyebrow">04 / EMI</span>
                    <h3>{t.emi}</h3>
                    <p>{t.emiText}</p>
                    <div className="project-tags">
                      <span>English-medium</span>
                      <span>Teamwork</span>
                      <span>Software</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="milestones">
              <div>
                <span className="eyebrow">{t.milestones}</span>
                <p>
                  {lang === "zh"
                    ? "以研究、競賽與雲端能力，持續拓展專業邊界。"
                    : lang === "en"
                      ? "Extending my professional edge through research, competitions, and cloud skills."
                      : "연구, 대회, 클라우드 역량으로 전문성의 경계를 넓혀가고 있습니다."}
                </p>
              </div>
              <ol>
                {graduateMilestones.map((milestone, index) => (
                  <li key={milestone.id}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      {t.milestoneItems[milestone.id]}
                      {"proof" in milestone && (
                        <div>
                          <a
                            className="proof-link"
                            href={`/documents/${milestone.proof}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {t.proofLabels[milestone.id]}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="work" className="work-section section-space">
          <div className="page-width">
            <SectionIndex number="03" label={t.section[2]} />
            <div className="section-heading">
              <div>
                <h2>{t.work}</h2>
                <p>{t.workDesc}</p>
              </div>
              <span className="work-count">
                SELECTED PROJECTS <span>01 — 04</span>
              </span>
            </div>
            <div className="work-toolbar">
              <div className="filters" role="group" aria-label="Project filter">
                {filters.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => setFilter(index)}
                    aria-pressed={filter === index}
                    className={filter === index ? "selected" : ""}
                  >
                    {item}
                    {index === 0 && <span>04</span>}
                  </button>
                ))}
              </div>
              <span className="filter-hint" aria-live="polite">
                {String(visibleProjects.length).padStart(2, "0")}{" "}
                {t.projectCount}
              </span>
            </div>
            <div className="project-grid">
              {visibleProjects.map(project => (
                <article className="project-card" key={project.id}>
                  <button
                    className="project-open"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${project.title} details`}
                  >
                    <div className={`project-visual visual-${project.id}`}>
                      <span className="visual-number">
                        {project.number} / {project.year}
                      </span>
                      {project.id === "ar-education" ? (
                        <div className="ar-display">
                          <img
                            className="ar-poster"
                            src={project.images[1].src}
                            alt={project.images[1].alt}
                            loading="lazy"
                          />
                          <div className="phone-frame">
                            <div className="phone-speaker" />
                            <img
                              src={project.images[0].src}
                              alt={project.images[0].alt}
                              loading="lazy"
                            />
                          </div>
                        </div>
                      ) : project.id === "lucao" ? (
                        <div className="browser-frame">
                          <div className="browser-bar">
                            <span />
                            <span />
                            <span />
                            <small>LOCAL CULTURE / WEB</small>
                          </div>
                          <img
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            loading="lazy"
                          />
                        </div>
                      ) : project.id === "pos" ? (
                        <div className="pos-display">
                          <img
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            loading="lazy"
                          />
                          <div className="pos-side-note">
                            <span>
                              REAL NEEDS.
                              <br />
                              REAL SOLUTIONS.
                            </span>
                            <Database size={39} strokeWidth={1} />
                            <span>ORDER × STOCK × DATA</span>
                          </div>
                        </div>
                      ) : (
                        <div className="terminal-frame">
                          <div className="terminal-bar">
                            <span />
                            <span />
                            <span />
                            <small>Linux — shell</small>
                          </div>
                          <img
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            loading="lazy"
                          />
                          <div className="terminal-foot">
                            10.08 <small>MB KERNEL</small>
                            <span>COMPACT. COMPLETE.</span>
                          </div>
                        </div>
                      )}
                      <span className="project-hover-arrow">
                        <ArrowUpRight size={23} />
                      </span>
                    </div>
                    <div className="project-meta">
                      <span>
                        {project.category} / {project.year}
                      </span>
                      <ArrowUpRight size={23} />
                    </div>
                    <h3>
                      {project.title}
                      <span>{project.subtitle}</span>
                    </h3>
                  </button>
                  <p className="project-description">{project.description}</p>
                  <p className="project-contribution">
                    <strong>
                      {lang === "zh"
                        ? "我的貢獻"
                        : lang === "en"
                          ? "My contribution"
                          : "나의 기여"}
                    </strong>
                    {project.contribution}
                  </p>
                  <div className="project-bottom">
                    <div className="project-tags">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="project-award">
                      <Trophy size={13} />
                      {project.award}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="experience-section page-width section-space"
        >
          <SectionIndex number="04" label={t.section[3]} />
          <div className="experience-layout">
            <div className="experience-intro">
              <h2>
                <Lines text={t.experience} />
              </h2>
              <p>
                <Lines text={t.experienceDesc} />
              </p>
              <div className="experience-quote">
                <span>“</span>
                <p>
                  {lang === "zh"
                    ? "一群人的力量，\n遠比一個人來得堅強。"
                    : lang === "en"
                      ? "A team is stronger\nthan any one person."
                      : "한 사람보다\n팀의 힘이 강합니다."}
                </p>
              </div>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-date">
                  2023 <span>SUMMER INTERNSHIP</span>
                </div>
                <h3>
                  {lang === "zh"
                    ? "IT／系統分析實習"
                    : lang === "en"
                      ? "IT / Systems Analyst Intern"
                      : "IT / 시스템 분석 인턴"}
                </h3>
                <div className="timeline-company">
                  Wistron <span>緯創資通</span>
                </div>
                <p>
                  {lang === "zh"
                    ? "參與全球客戶訂購與退換貨相關系統服務，在輔導員與團隊帶領下，累積企業資料庫開發及需求溝通的實務經驗。"
                    : lang === "en"
                      ? "Supported ordering and return services for global customers, building practical experience in enterprise databases and requirements communication."
                      : "글로벌 고객의 주문·반품 시스템 서비스를 지원하며 기업 데이터베이스와 요구사항 소통 경험을 쌓았습니다."}
                </p>
                <ul>
                  <li>SQL Server</li>
                  <li>
                    {lang === "zh"
                      ? "需求溝通與系統服務"
                      : lang === "en"
                        ? "Requirements & system services"
                        : "요구사항·시스템 서비스"}
                  </li>
                </ul>
                <div className="project-tags">
                  <span>SQL Server</span>
                  <span>Systems</span>
                  <span>Communication</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">
                  2022 <span>SUMMER INTERNSHIP</span>
                </div>
                <h3>
                  {lang === "zh"
                    ? "SMT 製程與維護實習"
                    : lang === "en"
                      ? "SMT Process & Maintenance Intern"
                      : "SMT 공정·유지보수 인턴"}
                </h3>
                <div className="timeline-company">
                  Wistron <span>緯創資通</span>
                </div>
                <p>
                  {lang === "zh"
                    ? "參與 PCB 板製程與維護，從產線現場認識電腦零件背後的製造流程，在緊密分工中培養責任感與合作默契。"
                    : lang === "en"
                      ? "Worked with PCB manufacturing and maintenance, learning the production process and the discipline of close team collaboration."
                      : "PCB 제조와 유지보수에 참여하며 생산 공정과 긴밀한 팀 협업을 배웠습니다."}
                </p>
                <div className="project-tags">
                  <span>PCB</span>
                  <span>Manufacturing</span>
                  <span>Teamwork</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">
                  2021 <span>LEADERSHIP</span>
                </div>
                <h3>
                  {lang === "zh"
                    ? "教學長／耶誕舞會總召"
                    : lang === "en"
                      ? "Dance mentor / Event lead"
                      : "댄스 멘토 / 행사 총괄"}
                </h3>
                <div className="timeline-company">
                  National Chiayi University・Dance Society
                </div>
                <p>
                  {lang === "zh"
                    ? "統籌 300 人以上耶誕表演活動，從時程安排、人員分工到贊助商與器材廠商聯繫，與夥伴把計畫帶到舞台上。"
                    : lang === "en"
                      ? "Led a 300+ person Christmas performance, coordinating schedules, teams, sponsors, and vendors."
                      : "300명 이상 규모의 크리스마스 공연을 총괄하며 일정, 팀, 후원사와 업체를 조율했습니다."}
                </p>
                <div className="project-tags">
                  <span>Leadership</span>
                  <span>Planning</span>
                  <span>Coordination</span>
                </div>
              </article>
            </div>
          </div>
          <div className="credentials">
            <div>
              <span className="eyebrow">PROFESSIONAL CREDENTIALS</span>
              <h3>{t.credentials}</h3>
            </div>
            {credentials.map(({ title, subtitle, icon: Icon, year, proof }) => (
              <a
                className="credential-item"
                key={proof}
                href={`/documents/${proof}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="credential-icon">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h4>{title}</h4>
                  <p>{subtitle}</p>
                  <span className="proof-link">
                    {t.proofLabels.credential}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
                <span className="credential-year">{year}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="page-width">
            <SectionIndex number="05" label={t.section[4]} />
            <div className="contact-layout">
              <div>
                <p className="contact-kicker">{t.contactKicker}</p>
                <h2>
                  <Lines text={t.contactTitle} />
                  <MoveUpRight className="contact-arrow" strokeWidth={1} />
                </h2>
                <p className="contact-description">{t.contactDesc}</p>
              </div>
              <div className="contact-card">
                <Mail size={27} strokeWidth={1.3} />
                <h3>{t.keep}</h3>
                {contactEmail && gmailComposeUrl && (
                  <>
                    <a className="email-link" href={`mailto:${contactEmail}`}>
                      {contactEmail}
                      <ArrowUpRight size={19} />
                    </a>
                    <div className="contact-actions">
                      <a
                        className="button button-dark"
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.send}
                        <ArrowUpRight size={17} />
                      </a>
                      <button
                        className="icon-button copy-email"
                        onClick={copyEmail}
                        aria-label={t.copy}
                      >
                        {copied ? <Check size={19} /> : <Copy size={19} />}
                      </button>
                    </div>
                    <p className="contact-note" role="status">
                      {copyError
                        ? "Please select the email address manually."
                        : copied
                          ? t.copied
                          : t.contactNote}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <div className="footer-top">
          <a className="brand-mark" href="#" aria-label="Home">
            Guan-Yi Wu<span>.</span>
          </a>
          <span>{t.footer}</span>
          <a className="back-top" href="#">
            {t.back} <ArrowUp size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} 吳冠毅 · Personal Portfolio</span>
          <p>{t.graduateSources}</p>
          <span>BUILT WITH CURIOSITY.</span>
        </div>
      </footer>
      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          lang={lang}
        />
      )}
    </>
  );
}
