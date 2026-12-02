export type ProjectCategory = "網站與系統" | "互動應用" | "作業系統";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  description: string;
  tags: string[];
  award: string;
  challenge: string;
  contribution: string;
  result: string;
  images: { src: string; alt: string }[];
}

// 僅在本人同意後填入公開聯絡信箱；手機、住址及原始備審文件不放入前端。
export const contactEmail: string | null = "lspss97137@gmail.com";

export const projects: Project[] = [
  {
    id: "ar-education",
    number: "01",
    title: "狀元及地",
    subtitle: "AR 輔助地科教育應用",
    category: "互動應用",
    year: "2023",
    description:
      "把抽象的地科知識變成看得見的互動體驗，讓師生在共享 AR 場景中一起探索。",
    tags: ["Unity", "C#", "Firebase", "共享 AR"],
    award: "專題總評第二名・文件獎第一名",
    challenge:
      "地球科學教材中的立體概念不易透過平面書本理解，需要更直觀、可操作且能共同參與的學習方式。",
    contribution:
      "參與團隊以 Unity 與 C# 開發 AR 教學應用，結合 Firebase 儲存資料。以環境掃描與錨點定位，支援多人在不同角度觀察同步的 AR 物件，並由教師操作教學。",
    result:
      "加入遊戲互動與多人共享學習，於第十八屆管理資訊系統專案成果競賽獲總評第二名、文件獎第一名。此為團隊專題成果；應用程式不提供公開下載。",
    images: [
      { src: "/images/ar-shared.png", alt: "狀元及地共享 AR 地球模型操作畫面" },
      {
        src: "/images/ar-game.jpg",
        alt: "狀元及地 AR 輔助地科教育應用專題海報",
      },
    ],
  },
  {
    id: "lucao",
    number: "02",
    title: "鹿上有草",
    subtitle: "讓地方故事，被更多人看見",
    category: "網站與系統",
    year: "2022",
    description:
      "從實地走訪到網站開發，整合鹿草鄉的文化、景點與美食，將地方特色帶上網路。",
    tags: ["網頁開發", "資料庫", "GitHub", "Netlify"],
    award: "網頁程式設計學科競賽第二名",
    challenge:
      "將實地蒐集的文化與旅遊資訊整理成易於瀏覽的網站，並找到穩定的部署方式。",
    contribution:
      "多次走訪嘉義鹿草鄉、與居民交流並整理內容，負責前台功能與後台資料庫程式撰寫，以 GitHub 管理程式碼並透過 Netlify 部署網站。",
    result:
      "完成地方介紹網站並於網頁程式設計學科競賽取得第二名。原始資料未提供可驗證的現行網址，因此此處展示當時的網站成果截圖。",
    images: [
      { src: "/images/lucao.png", alt: "鹿上有草網站的地方景點與美食介紹頁面" },
    ],
  },
  {
    id: "linux",
    number: "03",
    title: "小而完整的 Linux",
    subtitle: "作業系統建置與核心精簡",
    category: "作業系統",
    year: "2022",
    description:
      "從虛擬機環境出發，探索 Shell 與核心編譯，在保留系統運作能力的同時精簡容量。",
    tags: ["Linux", "C", "Shell", "VirtualBox"],
    award: "作業系統學科競賽第二名",
    challenge:
      "在不影響基本系統運行的前提下，精簡 Kernel 並完成自製 Shell 與指令功能。",
    contribution:
      "利用 VirtualBox 建置 Linux 環境，撰寫可執行常用指令的 Shell，並以 C 語言開發自訂指令。針對核心編譯錯誤逐步查找原因並修正。",
    result:
      "完成核心大小為 10.08 MB 的系統成果，並取得作業系統學科競賽第二名。數字為原履歷記載的當時實作結果，非通用效能比較。",
    images: [
      {
        src: "/images/linux.png",
        alt: "Linux 自製 size 指令顯示核心大小 10.08 MB 的終端機截圖",
      },
    ],
  },
  {
    id: "pos",
    number: "04",
    title: "良好卵形燒",
    subtitle: "從店家需求出發的進銷存系統",
    category: "網站與系統",
    year: "2021",
    description:
      "走進真實店家的工作流程，以點餐、進貨與庫存管理串起完整的營運需求。",
    tags: ["Visual Basic", "MySQL", "系統分析", "需求訪談"],
    award: "系統分析與設計學科競賽第三名",
    challenge:
      "首次與真實店家進行需求訪談，需要讓功能設計、開發可行性及團隊文件保持一致。",
    contribution:
      "與店家持續討論介面及功能，負責整個系統功能程式撰寫與資料庫連結，使用 Visual Basic 與 MySQL，並協助非本科系組員理解程式邏輯。",
    result:
      "完成涵蓋點餐、進貨與存貨管理的課程專題，於系統分析與設計學科競賽獲第三名；未將課程成果描述為正式商用上線。",
    images: [
      { src: "/images/pos.png", alt: "良好卵形燒進銷存系統角色選擇介面" },
      {
        src: "/images/pos-structure.png",
        alt: "良好卵形燒點餐、進貨與存貨系統架構",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "程式與應用開發",
    english: "DEVELOPMENT",
    tags: ["Java", "C#", "Visual Basic", "C", "Unity"],
  },
  {
    title: "資料與系統整合",
    english: "DATA & SYSTEMS",
    tags: ["SQL Server", "MySQL", "Firebase", "系統分析", "需求訪談"],
  },
  {
    title: "工具與部署實作",
    english: "TOOLS & WORKFLOW",
    tags: ["GitHub", "Netlify", "Linux", "VirtualBox", "Shell"],
  },
];

export function createResumeText() {
  return `吳冠毅｜個人簡歷\n系統分析・軟體開發\n\n個人簡介\n資訊管理背景，具備系統分析、程式實作與資料庫整合經驗。曾於緯創資通參與系統服務相關實習，也透過 AR 教育、地方介紹網站及進銷存系統累積開發經驗。\n\n學習背景\n國立臺北大學 資訊管理研究所・碩二\n2026.09.01–12.18｜韓國大邱慶北大學交換學生（進行中）\n國立嘉義大學 資訊管理學系\n2020.09–2024.06（原履歷記載之起訖，未推定畢業狀態）\n\n求職方向\n系統分析、軟體開發、IT 應用與資料庫整合\n\n實習經驗\n2023 暑期｜緯創資通 IT／系統分析實習\n參與全球客戶訂購及退換貨相關系統服務，運用 SQL Server 進行程式開發，與團隊協作處理需求。\n2022 暑期｜緯創資通 SMT 製程與維護實習\n參與 PCB 板製程與維護，了解製造現場並累積團隊溝通經驗。\n\n精選作品\n${projects.map(p => `${p.year}｜${p.title}—${p.subtitle}\n${p.description}\n技術：${p.tags.join("、")}\n成果：${p.award}`).join("\n\n")}\n\n專業證照\n2023｜OCAJP Java 專業證照\n2023｜ERP 規劃師\n\n團隊領導\n2021｜蘭潭勁舞社教學長、耶誕舞會總召\n籌辦 300 人以上活動，負責時程、人員分工、贊助及廠商協調。\n${contactEmail ? `\n聯絡信箱\n${contactEmail}\n` : ""}\n研究與交流\n2025｜韓國釜山、晉州國際交流，與釜山大學學生交流\n2024｜日本國際移動學習計畫，參訪 Rakuten 總部\n2025｜TWSC2、ICIM 研討會接受論文／發表經歷；雲端運算競賽全國前10名、北區第5名\n2024｜AWS Certified Cloud Practitioner\n`;
}
