import type { Project } from "./profile";

export type Lang = "zh" | "en" | "ko";

export const languageNames: Record<Lang, string> = {
  zh: "繁中",
  en: "EN",
  ko: "한국어",
};

export const ui = {
  zh: {
    nav: ["關於我", "研究所與國際交流", "精選作品", "實習經歷", "聯絡我"],
    availability: "探索適合發揮的機會",
    greeting: "你好，我是吳冠毅",
    heroTitle: "把複雜的問題，|變成清楚可行的解法。",
    heroDescription:
      "具備需求訪談、資料庫整合與程式實作經驗，曾於緯創 IT／系統分析實習。|希望把使用者需求轉成可靠、可落地的系統解法。",
    explore: "查看系統分析案例",
    knowMore: "查看實習與證照",
    download: "下載 CV",
    about: "關於我",
    aboutTitle: "把需求釐清，|把系統做好。",
    aboutText: [
      "我是吳冠毅，國立臺北大學資訊管理研究所碩二學生，累積六年資訊科技學習與開發經驗。曾從真實店家需求訪談、資料庫設計到企業系統服務，練習將問題拆解成可實作的功能。",
      "目前尋找系統分析、軟體開發或 IT 應用職位，能以 SQL／資料庫、程式開發與團隊溝通，協助組織把需求落實成可使用的系統。",
    ],
    school: "國立臺北大學・資訊管理研究所",
    undergrad: "國立嘉義大學・資訊管理學系",
    undergradStatus: "畢業",
    undergradTranscript: "查看大學成績單",
    graduateTranscript: "查看研究所成績單",
    work: "把學習，做成作品。",
    workDesc: "每一個專題，都是一次從問題走向解答的練習。",
    all: "全部作品",
    projectCount: "個作品",
    filters: ["全部作品", "網站與系統", "互動應用", "作業系統"],
    graduate: "研究所與國際視野",
    graduateTitle: "在跨文化交流中，|把技術放進更大的世界。",
    graduateDesc:
      "研究所期間，我選擇了WCN Lab(無線通訊與網路實驗室)，研究方向專注於元宇宙技術，研究如何在混合實境中重建被遮蔽的下半身姿態動作。同時，我也透過海外交流、全英語授課（EMI）與國際研討會，累積跨文化協作經驗。",
    current: "CURRENTLY",
    master: "國立臺北大學資訊管理研究所・碩二",
    exchange: "2026・慶北大學交換學生",
    research: "碩士論文",
    researchTitle: "於混合實境中即時重建被遮蔽之下半身人體姿態：以虛擬化身為例",
    researchText:
      "隨著元宇宙和混合實境(Mixed Reality, MR)的發展，虛擬化身(Avatars)在多人互動場景中的應用日益重要。然而，在MR環境中，當人體下半身因環境遮蔽而無法被完整捕捉時，虛擬化身的姿態重建往往面臨挑戰，影響沉浸式體驗的真實性與即時性。本研究提出JNGE模型，一種即時重建被遮蔽下半身姿態的自動化解決方案，透過MR頭盔之前置鏡頭數據與雲端關節數據的整合，結合姿態辨識、遮蔽處理與逆向運動學技術，即時生成符合真實人體結構的3D骨架模型。研究設計涵蓋世界座標對齊、姿態校正與骨架視覺化等流程，並採用平均關節位置誤差(MPJPE)、Procrustes對齊平均關節誤差(PA-MPJPE)以及平均關節角度誤差(MPJAE)作為評估指標，並於實驗結果展示了JNGE模型在遮蔽情境下的準確性與即時性。",
    researchKeywords:
      "關鍵詞：混合實境(Mixed Reality)、人體姿態(Human Pose)、下半身遮蔽(Lower body Occlusion)、重建(Reconstruction)",
    graduateSources: "研究內容依碩士論文整理；國際交流經歷涵蓋 2024–2026 年。",
    international: "國際交流經驗",
    japan: "2024・日本國際移動學習計畫",
    japanText:
      "參與研究交流、企業參訪與文化學習，與日本教授及學生交流數位創新、職業教育與資訊管理，也參訪 Rakuten 總部，理解科技與資料驅動決策如何支持全球電商。",
    korea: "2025・韓國國際交流活動",
    koreaText:
      "前往釜山、晉州等地進行國際交流，並與釜山大學學生互動，從城市、文化與校園交流中拓展對韓國高等教育與跨文化合作的理解。",
    emi: "EMI・Software Engineering",
    emiText:
      "在全英語授課的軟體工程課程中，與來自不同國家的同學合作完成系統專案，練習系統整合、問題解決、英文簡報與跨文化協作。",
    milestones: "研究所階段里程碑",
    milestoneItems: {
      exchange: "2026・9/1–12/18 韓國大邱慶北大學交換學生（進行中）",
      korea: "2025・10/27–10/31 韓國釜山、晉州國際交流，與釜山大學學生交流",
      itam: "2025・10/26–10/30 參與韓國晉州 ITAM-31 國際研討會",
      twsc2: "2025・TWSC2 雲端與服務運算研討會海報：接受論文 TWSC2-48",
      icim: "2025・ICIM 國際資訊管理研討會：發表人，接受論文 DS10-205",
      cloudSkills: "2025・第55屆全國技能競賽雲端運算：北區第5名、全國前10名",
      mobile: "2024・行動通訊實務競賽智慧數位應用組：全國前10名",
      awsAndEmi: "2024・AWS Certified Cloud Practitioner；修習 EMI 雲端運算與軟體工程",
    },
    proofLabels: {
      itam: "查看參與證明",
      icim: "查看發表證明",
      cloudSkills: "查看北區第 5 名獎狀",
      credential: "查看證照",
    },
    experience: "走進現場，|學會把事情做好。",
    experienceDesc: "從製造現場到資訊系統，|讓每一次實作，都成為下一步的養分。",
    credentials: "用持續學習，累積底氣。",
    contactKicker: "下一個有意義的專案，也許就從對話開始。",
    contactTitle: "一起聊聊，|新的可能。",
    contactDesc:
      "如果你正在尋找樂於學習、重視合作，也願意把需求一步步實現的夥伴，歡迎認識我。",
    keep: "讓我們保持聯繫",
    send: "用 Gmail 寫信",
    copy: "複製聯絡信箱",
    copied: "信箱已複製。",
    contactNote: "歡迎分享職缺資訊或邀約交流。",
    footer: "保持好奇，持續前進。",
    back: "回到頂端",
    section: [
      "ABOUT & EXPERTISE",
      "GRADUATE & GLOBAL",
      "SELECTED WORK",
      "EXPERIENCE & GROWTH",
      "LET’S CONNECT",
    ],
  },
  en: {
    nav: [
      "About",
      "Graduate & Global",
      "Selected Work",
      "Experience",
      "Contact",
    ],
    availability: "OPEN TO THE RIGHT OPPORTUNITY",
    greeting: "Hi, I’m Guan-Yi Wu",
    heroTitle: "Turning complex problems|into clear, practical solutions.",
    heroDescription:
      "I bring experience in requirements communication, databases, and software implementation, including an IT / systems analysis internship at Wistron.|I turn user needs into practical, reliable system solutions.",
    explore: "See systems case studies",
    knowMore: "Experience & credentials",
    download: "Download CV",
    about: "About me",
    aboutTitle: "Clarify the need.|Build the right system.",
    aboutText: [
      "I am Guan-Yi Wu, a second-year master’s student in Information Management at National Taipei University, with six years of IT learning and development experience. From interviewing real business users to database design and enterprise system services, I turn problems into implementable functions.",
      "I am seeking systems analysis, software development, or IT application roles where I can combine SQL / databases, programming, and team communication to deliver useful systems.",
    ],
    school:
      "National Taipei University・Graduate Institute of Information Management",
    undergrad: "National Chiayi University・Information Management",
    undergradStatus: "Graduated",
    undergradTranscript: "View undergraduate transcript",
    graduateTranscript: "View graduate transcript",
    work: "Learning, made tangible.",
    workDesc:
      "Every project is practice in moving from a question to an answer.",
    all: "All work",
    projectCount: "projects",
    filters: ["All work", "Web & Systems", "Interactive", "Operating Systems"],
    graduate: "Graduate & Global",
    graduateTitle: "Putting technology into a|larger, more connected world.",
    graduateDesc:
      "In graduate school, I joined the WCN Lab (Wireless Communications and Networking Laboratory), where I focused on metaverse technologies and studied how to reconstruct occluded lower-body poses in mixed reality. I also gained cross-cultural collaboration experience through exchanges abroad, English-medium instruction (EMI), and international conferences.",
    current: "CURRENTLY",
    master: "National Taipei University・M.S. candidate, Year 2",
    exchange: "2026・Exchange student at Kyungpook National University",
    research: "Master’s thesis",
    researchTitle:
      "Real-time reconstruction of the occluded lower-body human posture in mixed reality: Using a virtual avatar as an example",
    researchText:
      "As the metaverse and mixed reality (MR) evolve, avatars play an increasingly important role in multi-user interaction. When objects in an MR environment prevent the lower body from being fully captured, reconstructing avatar poses becomes difficult, compromising the realism and responsiveness of the immersive experience. This study proposes JNGE, an automated model for real-time reconstruction of occluded lower-body poses. It integrates data from the MR headset’s front-facing camera and joint data from the cloud, combining pose recognition, occlusion handling, and inverse kinematics to generate an anatomically plausible 3D skeleton in real time. The workflow includes world-coordinate alignment, pose correction, and skeletal visualization. The study evaluates the model using mean per-joint position error (MPJPE), Procrustes-aligned mean per-joint position error (PA-MPJPE), and mean per-joint angle error (MPJAE). The experimental results demonstrate JNGE’s accuracy and real-time performance under occlusion.",
    researchKeywords:
      "Keywords: Mixed Reality, Human Pose, Lower Body Occlusion, Reconstruction",
    graduateSources:
      "The research summary draws on my master’s thesis. International exchange experiences span 2024–2026.",
    international: "International exchange",
    japan: "2024・International Mobile Learning Program — Japan",
    japanText:
      "I exchanged ideas with Japanese professors and students on digital innovation, vocational education, and Information Management, and visited Rakuten headquarters to learn how technology and data-driven decisions support global e-commerce.",
    korea: "2025・International exchange in South Korea",
    koreaText:
      "I visited Busan, Jinju, and other locations for an international exchange program, including interaction with students from Pusan National University, expanding my understanding of Korean higher education and cross-cultural collaboration.",
    emi: "EMI・Software Engineering",
    emiText:
      "In an English-medium Software Engineering course, I worked with classmates from different countries on a software system project, practicing integration, problem solving, English presentation, and cross-cultural collaboration.",
    milestones: "Graduate milestones",
    milestoneItems: {
      exchange: "2026・Sep 1–Dec 18: exchange student at Kyungpook National University in Daegu (ongoing)",
      korea: "2025・Oct 27–31: international exchange in Busan and Jinju; interacted with Pusan National University students",
      itam: "2025・Oct 26–30: attended the ITAM-31 conference in Jinju, South Korea",
      twsc2: "2025・TWSC2: poster, accepted paper TWSC2-48",
      icim: "2025・ICIM: presenter, accepted paper DS10-205",
      cloudSkills: "2025・55th National Skills Competition, Cloud Computing: 5th in the North Division; Top 10 nationally",
      mobile: "2024・Mobile Communications Practice Competition, Smart Digital Application: Top 10 nationally",
      awsAndEmi: "2024・AWS Certified Cloud Practitioner; EMI Cloud Computing and Software Engineering courses",
    },
    proofLabels: {
      itam: "View participation certificate",
      icim: "View presentation certificate",
      cloudSkills: "View North Division 5th-place award",
      credential: "View certification",
    },
    experience: "Step into the field,|learn to make things work.",
    experienceDesc:
      "From manufacturing floors to information systems,|every hands-on experience becomes the next step.",
    credentials: "Keep learning. Build confidence.",
    contactKicker: "The next meaningful project may start with a conversation.",
    contactTitle: "Let’s talk about|what’s next.",
    contactDesc:
      "If you are looking for someone curious, collaborative, and willing to turn requirements into working solutions, I would be glad to connect.",
    keep: "Let’s stay in touch",
    send: "Compose in Gmail",
    copy: "Copy email",
    copied: "Email copied.",
    contactNote: "Open to sharing opportunities and conversations.",
    footer: "Stay curious. Keep moving forward.",
    back: "BACK TO TOP",
    section: [
      "ABOUT & EXPERTISE",
      "GRADUATE & GLOBAL",
      "SELECTED WORK",
      "EXPERIENCE & GROWTH",
      "LET’S CONNECT",
    ],
  },
  ko: {
    nav: ["소개", "대학원·글로벌", "주요 프로젝트", "경험", "연락하기"],
    availability: "나에게 맞는 기회를 찾고 있습니다",
    greeting: "안녕하세요, 우관이입니다",
    heroTitle: "복잡한 문제를|명확하고 실현 가능한 해법으로.",
    heroDescription:
      "요구사항 소통, 데이터베이스, 소프트웨어 구현 경험을 갖추고 있으며 Wistron IT·시스템 분석 인턴 경험이 있습니다.|사용자 요구를 실현 가능한 시스템 해결책으로 연결합니다.",
    explore: "시스템 사례 보기",
    knowMore: "경험·자격 보기",
    download: "CV 다운로드",
    about: "소개",
    aboutTitle: "요구를 명확히 하고|올바른 시스템을 만듭니다.",
    aboutText: [
      "저는 국립타이베이대학교 정보관리대학원 석사 2년차 우관이입니다. 6년간 정보기술을 학습하고 개발하며 실제 매장 요구사항 분석, 데이터베이스 설계, 기업 시스템 서비스를 경험했습니다.",
      "시스템 분석, 소프트웨어 개발, IT 애플리케이션 직무에서 SQL·데이터베이스, 프로그래밍, 팀 소통을 활용해 실제로 사용할 수 있는 시스템을 만들고 싶습니다.",
    ],
    school: "국립타이베이대학교・정보관리대학원",
    undergrad: "국립자이대학교・정보관리학과",
    undergradStatus: "졸업",
    undergradTranscript: "학부 성적증명서 보기",
    graduateTranscript: "대학원 성적증명서 보기",
    work: "배움을 작품으로.",
    workDesc: "모든 프로젝트는 질문에서 답으로 나아가는 연습입니다.",
    all: "전체 프로젝트",
    projectCount: "개 프로젝트",
    filters: ["전체", "웹·시스템", "인터랙티브", "운영체제"],
    graduate: "대학원·글로벌 시야",
    graduateTitle: "기술을 더 넓고 연결된|세계에 놓다.",
    graduateDesc:
      "대학원에서는 WCN Lab(무선통신 및 네트워크 연구실)에 소속되어 메타버스 기술을 중심으로 혼합현실에서 가려진 하반신 자세를 복원하는 방법을 연구했습니다. 또한 해외 교류, 영어 강의(EMI), 국제 학술대회를 통해 다양한 문화권의 사람들과 협업하는 경험을 쌓았습니다.",
    current: "CURRENTLY",
    master: "국립타이베이대학교・정보관리대학원 석사 2년차",
    exchange: "2026・경북대학교 교환학생",
    research: "석사 학위논문",
    researchTitle:
      "혼합현실에서 가려진 하반신 자세의 실시간 복원: 가상 아바타를 중심으로",
    researchText:
      "메타버스와 혼합현실(MR)이 발전하면서 다중 사용자 상호작용에서 가상 아바타의 역할이 커지고 있습니다. 그러나 혼합현실 환경에서 주변 물체에 가려 하반신을 온전히 포착하지 못하면 아바타의 자세를 복원하기 어려워 몰입 경험의 현실감과 실시간성이 떨어집니다. 본 연구는 가려진 하반신 자세를 실시간으로 복원하는 자동화 모델 JNGE를 제안합니다. 혼합현실 헤드셋의 전면 카메라 데이터와 클라우드 관절 데이터를 통합하고, 자세 인식, 가림 처리, 역기구학을 결합해 인체 구조에 맞는 3D 골격을 실시간으로 생성합니다. 연구 절차에는 월드 좌표계 정렬, 자세 보정, 골격 시각화가 포함됩니다. 평균 관절 위치 오차(MPJPE), 프로크루스테스 정렬 후 평균 관절 위치 오차(PA-MPJPE), 평균 관절 각도 오차(MPJAE)를 평가 지표로 사용했으며, 실험 결과는 가림 상황에서 JNGE의 정확도와 실시간 성능을 보여줍니다.",
    researchKeywords:
      "핵심어: 혼합현실(Mixed Reality), 인체 자세(Human Pose), 하반신 가림(Lower Body Occlusion), 복원(Reconstruction)",
    graduateSources:
      "연구 소개는 석사 학위논문을 바탕으로 작성했습니다. 국제 교류 경험은 2024~2026년의 활동을 담았습니다.",
    international: "국제 교류 경험",
    japan: "2024・일본 국제 모바일 러닝 프로그램",
    japanText:
      "일본 교수와 학생들과 디지털 혁신, 직업교육, 정보관리에 대해 교류하고 Rakuten 본사를 방문하여 기술과 데이터 기반 의사결정이 글로벌 전자상거래를 지원하는 방식을 배웠습니다.",
    korea: "2025・한국 국제 교류 활동",
    koreaText:
      "부산과 진주 등지를 방문해 국제 교류에 참여하고 부산대학교 학생들과 교류했습니다. 도시, 문화, 캠퍼스 교류를 통해 한국 고등교육과 다문화 협력에 대한 이해를 넓혔습니다.",
    emi: "EMI・Software Engineering",
    emiText:
      "영어로 진행된 소프트웨어 공학 수업에서 여러 국가의 학생들과 시스템 프로젝트를 완성하며 통합, 문제 해결, 영어 발표, 다문화 협업을 경험했습니다.",
    milestones: "대학원 주요 이정표",
    milestoneItems: {
      exchange: "2026・9/1–12/18 대구 경북대학교 교환학생 (진행 중)",
      korea: "2025・10/27–10/31 부산·진주 국제 교류, 부산대학교 학생들과 교류",
      itam: "2025・10/26–10/30 한국 진주 ITAM-31 국제 학술대회 참가",
      twsc2: "2025・TWSC2: 포스터, 논문 TWSC2-48 채택",
      icim: "2025・ICIM: 발표자, 논문 DS10-205 채택",
      cloudSkills: "2025・제55회 전국기능경기대회 클라우드 컴퓨팅: 북부 5위, 전국 Top 10",
      mobile: "2024・모바일 커뮤니케이션 실무경진대회 스마트 디지털 응용: 전국 Top 10",
      awsAndEmi: "2024・AWS Certified Cloud Practitioner 취득; EMI 클라우드 컴퓨팅·소프트웨어 공학 수강",
    },
    proofLabels: {
      itam: "참가 확인서 보기",
      icim: "발표 확인서 보기",
      cloudSkills: "북부 지역 5위 상장 보기",
      credential: "자격증 보기",
    },
    experience: "현장에 들어가|일을 완성하는 법을 배웁니다.",
    experienceDesc:
      "제조 현장에서 정보 시스템까지,|모든 실습은 다음 단계의 기반이 됩니다.",
    credentials: "계속 배우며 자신감을 쌓습니다.",
    contactKicker: "다음 의미 있는 프로젝트는 대화에서 시작될 수 있습니다.",
    contactTitle: "새로운 가능성을|함께 이야기해요.",
    contactDesc:
      "배움을 즐기고 협업을 중요하게 생각하며 요구사항을 실제 결과로 만들 사람을 찾고 계시다면 연락해 주세요.",
    keep: "연락을 이어가요",
    send: "Gmail에서 메일 쓰기",
    copy: "이메일 복사",
    copied: "이메일을 복사했습니다.",
    contactNote: "채용 기회와 협업 제안을 기다립니다.",
    footer: "호기심을 유지하고 계속 나아갑니다.",
    back: "맨 위로",
    section: [
      "ABOUT & EXPERTISE",
      "GRADUATE & GLOBAL",
      "SELECTED WORK",
      "EXPERIENCE & GROWTH",
      "LET’S CONNECT",
    ],
  },
} as const;

export const projectTranslations: Record<
  string,
  Partial<Record<Lang, Partial<Project>>>
> = {
  "ar-education": {
    en: {
      title: "Jangwon & Jidi",
      subtitle: "AR-assisted Earth science education",
      category: "Interactive application" as Project["category"],
      description:
        "Turning abstract Earth science concepts into an interactive experience for shared exploration.",
      award: "2nd overall · 1st in documentation",
      challenge:
        "Textbooks make three-dimensional Earth science concepts difficult to grasp.",
      contribution:
        "Developed with Unity, C#, and Firebase, using environment anchors to synchronize AR objects across learners and support teacher-led interaction.",
      result:
        "The team added game-based interaction and shared learning, earning 2nd overall and 1st in documentation at the MIS project competition.",
    },
    ko: {
      title: "장원급제와 지구",
      subtitle: "AR 지구과학 교육 애플리케이션",
      category: "인터랙티브 애플리케이션" as Project["category"],
      description:
        "추상적인 지구과학 개념을 함께 탐색할 수 있는 인터랙티브 경험으로 바꾸었습니다.",
      award: "종합 2위 · 문서상 1위",
      challenge:
        "평면 교재만으로는 입체적인 지구과학 개념을 이해하기 어려웠습니다.",
      contribution:
        "Unity, C#, Firebase를 사용해 환경 앵커로 AR 객체를 동기화하고 교사 중심 상호작용을 구현했습니다.",
      result:
        "게임 요소와 공유 학습을 더해 MIS 프로젝트 대회 종합 2위와 문서상 1위를 받았습니다.",
    },
  },
  lucao: {
    en: {
      title: "LuCao Stories",
      subtitle: "A local culture guide for LuCao",
      category: "Web & systems" as Project["category"],
      description:
        "A place-based website that brings LuCao’s culture, attractions, and food online.",
      award: "2nd place · Web Programming Competition",
      challenge:
        "Organizing field research into a clear and useful local guide.",
      contribution:
        "Visited LuCao, gathered stories, built frontend features and backend database functions, then deployed through GitHub and Netlify.",
      result:
        "Completed a local guide website and earned 2nd place in the Web Programming Competition.",
    },
    ko: {
      title: "루차오 이야기",
      subtitle: "루차오 지역문화 안내 웹사이트",
      category: "웹·시스템" as Project["category"],
      description:
        "루차오의 문화, 명소, 음식을 온라인으로 소개하는 지역 기반 웹사이트입니다.",
      award: "웹 프로그래밍 경진대회 2위",
      challenge: "현장 조사를 이해하기 쉬운 지역 안내로 정리했습니다.",
      contribution:
        "루차오를 직접 방문하고 콘텐츠를 수집해 프론트엔드와 데이터베이스 기능을 개발했으며 GitHub와 Netlify로 배포했습니다.",
      result:
        "지역 소개 웹사이트를 완성해 웹 프로그래밍 경진대회 2위를 받았습니다.",
    },
  },
  pos: {
    en: {
      title: "Good Egg Cake",
      subtitle: "A POS and inventory system from real needs",
      category: "Web & systems" as Project["category"],
      description:
        "Connecting ordering, purchasing, and inventory around a real shop workflow.",
      award: "3rd place · Systems Analysis & Design",
      challenge:
        "Aligning requirements from a real shop with feasible system design and team documentation.",
      contribution:
        "Interviewed the shop, wrote system functions in Visual Basic, connected MySQL, and helped teammates understand the logic.",
      result:
        "Completed a course project covering orders, purchasing, and inventory management.",
    },
    ko: {
      title: "Good Egg Cake",
      subtitle: "실제 요구에서 출발한 POS·재고 시스템",
      category: "웹·시스템" as Project["category"],
      description: "실제 매장 업무를 주문, 입고, 재고 관리로 연결했습니다.",
      award: "시스템 분석·설계 경진대회 3위",
      challenge:
        "매장의 요구와 실현 가능한 시스템 설계, 팀 문서를 일치시켰습니다.",
      contribution:
        "매장 인터뷰를 진행하고 Visual Basic 기능을 작성했으며 MySQL을 연동하고 팀원에게 로직을 공유했습니다.",
      result: "주문·입고·재고 관리를 포함한 수업 프로젝트를 완성했습니다.",
    },
  },
  linux: {
    en: {
      title: "Small, Complete Linux",
      subtitle: "OS build and kernel minimization",
      category: "Operating system" as Project["category"],
      description:
        "Exploring Shell and kernel compilation in a VirtualBox environment while keeping the system runnable.",
      award: "2nd place · Operating Systems Competition",
      challenge:
        "Reducing the kernel without compromising basic system operation.",
      contribution:
        "Built a Linux environment in VirtualBox, wrote a Shell for common commands, and added C-based custom commands.",
      result:
        "Delivered a 10.08 MB kernel result and earned 2nd place in the Operating Systems Competition.",
    },
    ko: {
      title: "작지만 완전한 Linux",
      subtitle: "운영체제 구축과 커널 최적화",
      category: "운영체제" as Project["category"],
      description:
        "VirtualBox 환경에서 Shell과 커널 컴파일을 탐구하며 실행 가능한 시스템을 작게 만들었습니다.",
      award: "운영체제 경진대회 2위",
      challenge: "기본 시스템 동작을 유지하면서 커널 용량을 줄였습니다.",
      contribution:
        "VirtualBox에 Linux 환경을 구축하고 Shell과 C 기반 사용자 명령어를 작성했습니다.",
      result:
        "10.08 MB 커널 결과물을 완성해 운영체제 경진대회 2위를 받았습니다.",
    },
  },
};

export function localizedProjects(projects: Project[], lang: Lang) {
  if (lang === "zh") return projects;
  return projects.map(project => ({
    ...project,
    ...(projectTranslations[project.id]?.[lang] ?? {}),
  }));
}
