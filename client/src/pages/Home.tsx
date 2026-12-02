import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronRight,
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
} from "lucide-react";
import {
  contactEmail,
  createResumeText,
  projects,
  skillGroups,
  type Project,
} from "@/data/profile";
import ProjectDialog from "@/components/portfolio/ProjectDialog";

const navItems = [
  { id: "about", label: "關於我" },
  { id: "work", label: "精選作品" },
  { id: "experience", label: "實習經歷" },
  { id: "contact", label: "聯絡我" },
];
const filters = ["全部作品", "網站與系統", "互動應用", "作業系統"] as const;

function SectionIndex({
  number,
  english,
}: {
  number: string;
  english: string;
}) {
  return (
    <div className="section-index">
      <span>{number}</span>
      <span>{english}</span>
    </div>
  );
}

function downloadResume() {
  const blob = new Blob(["\uFEFF" + createResumeText()], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "吳冠毅_求職簡歷.txt";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("全部作品");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );
    navItems.forEach(item => {
      const node = document.getElementById(item.id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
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
  const visibleProjects = projects.filter(
    project => filter === "全部作品" || project.category === filter
  );

  return (
    <>
      <a href="#main" className="skip-link">
        跳至主要內容
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="吳冠毅，回到首頁">
            <span className="brand-mark">
              gw<span>.</span>
            </span>
            <span className="brand-name">
              吳冠毅<span>PERSONAL PORTFOLIO</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="主要導覽">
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
          <button className="resume-button" onClick={downloadResume}>
            <ArrowDownToLine size={16} />
            <span>下載簡歷</span>
            <small>TXT</small>
          </button>
          <button
            className="menu-toggle icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "關閉導覽選單" : "開啟導覽選單"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav
            className="mobile-nav"
            id="mobile-menu"
            aria-label="行動裝置導覽"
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
            <button
              onClick={() => {
                downloadResume();
                setMenuOpen(false);
              }}
            >
              下載簡歷（TXT）
              <ArrowDownToLine size={18} />
            </button>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              探索新的工作機會
              <span className="availability-rule" />
            </div>
            <p className="hero-greeting">
              你好，我是吳冠毅<span className="greeting-dot">。</span>
            </p>
            <h1 id="hero-title">
              理解需求，
              <br />
              <span>讓想法落地。</span>
            </h1>
            <p className="hero-description">
              以資訊管理為起點，連結系統分析與程式開發。
              <br className="desktop-break" />
              喜歡拆解問題，也享受和團隊一起做出解答的過程。
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                探索我的作品 <ArrowUpRight size={19} />
              </a>
              <a className="quiet-link" href="#about">
                多認識我一點 <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-specialties">
              <span>SYSTEM ANALYSIS</span>
              <span className="tiny-star">✳</span>
              <span>SOFTWARE DEVELOPMENT</span>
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
                alt="吳冠毅的個人照片"
                width="366"
                height="366"
                fetchPriority="high"
              />
              <div className="portrait-corner corner-bottom" />
              <span className="portrait-caption">
                CURIOUS MIND. HANDS-ON SPIRIT.
              </span>
            </div>
            <div className="portrait-sticker">
              <Sparkles size={16} />
              <span>
                用好奇心探索
                <br />
                <strong>用行動累積可能</strong>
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
                10<span>+</span>
              </span>
              <div>
                專題開發經驗<span>從課堂知識到實際作品</span>
              </div>
            </div>
            <div className="stat">
              <span className="stat-value">02</span>
              <div>
                緯創暑期實習<span>走進產線，也參與系統服務</span>
              </div>
            </div>
            <div className="stat">
              <span className="stat-value">
                300<span>+</span>
              </span>
              <div>
                人規模活動統籌<span>跨團隊協作與現場執行</span>
              </div>
            </div>
          </div>
        </div>

        <section id="about" className="about-section page-width section-space">
          <SectionIndex number="01" english="ABOUT & EXPERTISE" />
          <div className="about-heading">
            <h2>
              不只寫程式，
              <br />
              更在乎解決什麼問題。
            </h2>
            <div className="about-text">
              <p>
                我是吳冠毅，具備資訊管理的學習背景。從真實店家的需求訪談，到企業系統服務的實習，我逐漸找到自己喜歡的工作方式：先理解問題，再把想法拆解成能實作的步驟。
              </p>
              <p>
                專題讓我累積技術，團隊讓我學會溝通。我期待在系統分析與軟體開發的工作中，讓每一行程式都更貼近使用者的需要。
              </p>
              <div className="education-line">
                <span className="education-dot" />
                <span>國立嘉義大學・資訊管理學系</span>
                <small>2020 — 2024¹</small>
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
                  <h3>{group.title}</h3>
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

        <section id="work" className="work-section section-space">
          <div className="page-width">
            <SectionIndex number="02" english="SELECTED WORK" />
            <div className="section-heading">
              <div>
                <h2>把學習，做成作品。</h2>
                <p>每一個專題，都是一次從問題走向解答的練習。</p>
              </div>
              <span className="work-count">
                SELECTED PROJECTS <span>01 — 04</span>
              </span>
            </div>
            <div className="work-toolbar">
              <div className="filters" role="group" aria-label="依作品類型篩選">
                {filters.map(item => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    aria-pressed={filter === item}
                    className={filter === item ? "selected" : ""}
                  >
                    {item}
                    {item === "全部作品" && <span>04</span>}
                  </button>
                ))}
              </div>
              <span className="filter-hint" aria-live="polite">
                {String(visibleProjects.length).padStart(2, "0")} 個作品
              </span>
            </div>
            <div className="project-grid">
              {visibleProjects.map(project => (
                <article className="project-card" key={project.id}>
                  <button
                    className="project-open"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`查看${project.title}的作品詳情`}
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
                            <small>鹿上有草 / LOCAL CULTURE</small>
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
                            <span>點餐 × 進貨 × 庫存</span>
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
                  <div className="project-bottom">
                    <div className="project-tags">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="project-award">
                      <Trophy size={13} />
                      {project.award.includes("文件獎")
                        ? "雙項獲獎"
                        : project.award.includes("第三")
                          ? "競賽第三名"
                          : "競賽第二名"}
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
          <SectionIndex number="03" english="EXPERIENCE & GROWTH" />
          <div className="experience-layout">
            <div className="experience-intro">
              <h2>
                走進現場，
                <br />
                學會把事情做好。
              </h2>
              <p>
                從製造現場到資訊系統，
                <br />
                讓每一次實作，都成為下一步的養分。
              </p>
              <div className="experience-quote">
                <span>“</span>
                <p>
                  一群人的力量，
                  <br />
                  遠比一個人來得堅強。
                </p>
              </div>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-date">
                  2023 <span>SUMMER INTERNSHIP</span>
                </div>
                <h3>IT／系統分析實習</h3>
                <div className="timeline-company">
                  緯創資通 <span>Wistron</span>
                </div>
                <p>
                  參與全球客戶訂購與退換貨相關系統服務，在輔導員與團隊帶領下，累積企業資料庫開發及需求溝通的實務經驗。
                </p>
                <ul>
                  <li>
                    運用 SQL Server 進行程式開發，協助整理與簡化系統邏輯。
                  </li>
                  <li>與團隊協作理解客戶需求，主動學習企業平台與工作流程。</li>
                </ul>
                <div className="project-tags">
                  <span>SQL Server</span>
                  <span>需求溝通</span>
                  <span>系統服務</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">
                  2022 <span>SUMMER INTERNSHIP</span>
                </div>
                <h3>SMT 製程與維護實習</h3>
                <div className="timeline-company">
                  緯創資通 <span>Wistron</span>
                </div>
                <p>
                  參與 PCB
                  板製程與維護，從產線現場認識電腦零件背後的製造流程，學習在緊密分工的環境中維持責任感與合作默契。
                </p>
                <div className="project-tags">
                  <span>PCB 製程</span>
                  <span>現場實務</span>
                  <span>團隊合作</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">
                  2021 <span>LEADERSHIP</span>
                </div>
                <h3>教學長／耶誕舞會總召</h3>
                <div className="timeline-company">嘉義大學蘭潭勁舞社</div>
                <p>
                  統籌 300
                  人以上的耶誕表演活動，從時程安排、人員分工到贊助商與器材廠商聯繫，與夥伴一起把計畫帶到舞台上。
                </p>
                <div className="project-tags">
                  <span>活動統籌</span>
                  <span>跨團隊協作</span>
                  <span>溝通協調</span>
                </div>
              </article>
            </div>
          </div>
          <div className="credentials">
            <div>
              <span className="eyebrow">PROFESSIONAL CREDENTIALS</span>
              <h3>用持續學習，累積底氣。</h3>
            </div>
            <div className="credential-item">
              <span className="credential-icon">
                <FileText size={23} strokeWidth={1.5} />
              </span>
              <div>
                <h4>OCAJP Java 專業證照</h4>
                <p>JAVA PROGRAMMING</p>
              </div>
              <span className="credential-year">
                2023
                <ArrowUpRight size={16} />
              </span>
            </div>
            <div className="credential-item">
              <span className="credential-icon">
                <Database size={23} strokeWidth={1.5} />
              </span>
              <div>
                <h4>ERP 規劃師</h4>
                <p>ENTERPRISE RESOURCE PLANNING</p>
              </div>
              <span className="credential-year">
                2023
                <ArrowUpRight size={16} />
              </span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="page-width">
            <SectionIndex number="04" english="LET’S CONNECT" />
            <div className="contact-layout">
              <div>
                <p className="contact-kicker">
                  下一個有意義的專案，也許就從對話開始。
                </p>
                <h2>
                  一起聊聊，
                  <br />
                  <span>新的可能。</span>
                  <MoveUpRight className="contact-arrow" strokeWidth={1} />
                </h2>
                <p className="contact-description">
                  如果你正在尋找樂於學習、重視合作，
                  <br />
                  也願意把需求一步步實現的夥伴，歡迎認識我。
                </p>
              </div>
              <div className="contact-card">
                <Mail size={27} strokeWidth={1.3} />
                <h3>讓我們保持聯繫</h3>
                {contactEmail ? (
                  <>
                    <a className="email-link" href={`mailto:${contactEmail}`}>
                      {contactEmail}
                      <ArrowUpRight size={19} />
                    </a>
                    <div className="contact-actions">
                      <a
                        className="button button-dark"
                        href={`mailto:${contactEmail}?subject=${encodeURIComponent("工作機會交流｜吳冠毅")}`}
                      >
                        寄送 Email <ArrowUpRight size={17} />
                      </a>
                      <button
                        className="icon-button copy-email"
                        onClick={copyEmail}
                        aria-label="複製聯絡信箱"
                      >
                        {copied ? <Check size={19} /> : <Copy size={19} />}
                      </button>
                    </div>
                    <p className="contact-note" role="status">
                      {copyError
                        ? "無法自動複製，請直接選取上方信箱。"
                        : copied
                          ? "信箱已複製。"
                          : "歡迎分享職缺資訊或邀約交流。"}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="contact-private">聯絡信箱尚未公開</p>
                    <p className="contact-note">
                      目前為網站初稿，待本人確認後補上公開聯絡方式。
                    </p>
                    <button className="text-link" onClick={downloadResume}>
                      先下載個人簡歷（TXT）
                      <ArrowDownToLine size={17} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <div className="footer-top">
          <a className="brand-mark" href="#" aria-label="吳冠毅，回到首頁">
            gw<span>.</span>
          </a>
          <span>保持好奇，持續前進。</span>
          <a className="back-top" href="#">
            BACK TO TOP <ArrowUp size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} 吳冠毅 · 個人作品集</span>
          <p>
            依原履歷所載 2021–2023 年經歷整理；後續近況待更新。
            <br />¹ 大學起訖依原資料記載為 2020.09–2024.06，不推定學位取得。
          </p>
          <span>BUILT WITH CURIOSITY.</span>
        </div>
      </footer>
      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
