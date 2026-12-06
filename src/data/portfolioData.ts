export type ProjectCategory = 'all' | 'ai-ml' | 'fullstack' | 'systems';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  metrics: ProjectMetric[];
  links: {
    label: string;
    url: string;
    primary?: boolean;
  }[];
  architectureSteps?: string[];
  imageSrc?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context?: string;
  period: string;
  summary: string;
  url?: string;
  urlLabel?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location?: string;
  degree: string;
  score: string;
  period: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  year?: string;
  detail: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  detail: string;
  certificateId?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  imageSrc: string;
  pdfSrc?: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Laiba Tahir',
  headline: 'Building intelligent systems from deep learning models to production software.',
  subheadline:
    'CS Honors student at Bahria University (3.8 CGPA) crafting CNNs, RAG pipelines, and full-stack web products.',
  location: 'Islamabad, Pakistan',
  phone: '+92-333-8649680',
  email: 'laibatahir6002@gmail.com',
  linkedin: 'https://www.linkedin.com/in/laiba-tahir-6a4a3432a/',
  github: 'https://github.com/Laiba-Tahir29',
  researchInterests:
    'Machine Learning, Deep Learning & Computer Vision (CNNs), Medical Imaging, Generative AI & Large Language Models (RAG), and applied AI for real-world problem solving.',
};

export const HERO_METRICS = [
  { value: '3.8 / 4.0', label: 'BS Computer Science CGPA' },
  { value: '13', label: 'Shipped AI & Systems Projects' },
  { value: 'ICPC 2026', label: 'Asia-Topi Regional Contestant' },
  { value: '6', label: 'Verified Credentials & Honors' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'banoqabil',
    role: 'Hackathon Participant',
    organization: 'AlibabaCloud X BanoQabil Hackathon',
    context: "Pakistan's Biggest Hackathon",
    period: 'Aug 22 – Sep 4, 2026',
    summary:
      'Built an AI-powered clinical record consolidation and cardiovascular risk estimation system to address fragmented patient healthcare data.',
    url: 'https://github.com/Laiba-Tahir29/Ali_baba_AI_Hackathon',
    urlLabel: 'View Hackathon Repository',
  },
  {
    id: 'technet',
    role: 'Machine Learning Intern',
    organization: 'TechNet Group',
    period: 'Jul 21 – Aug 21, 2026',
    summary:
      'Built DermaScan, a full-stack AI-powered skin disease screening assistant utilizing dual CNN gating and RAG-grounded follow-up guidance.',
    url: 'https://github.com/Laiba-Tahir29/AI-Skin-disease-Screening-Assistant',
    urlLabel: 'View DermaScan Project',
  },
  {
    id: 'flyrank',
    role: 'Machine Learning Intern',
    organization: 'FlyRank',
    context: 'Applied Search Intelligence',
    period: 'Jul 1 – Aug 26, 2026',
    summary:
      'Completed FlyRank’s Applied Search Intelligence ML internship, delivering a content-prioritization research pipeline over a 79M-row production search-analytics warehouse.',
    url: 'https://laiba-tahir29.github.io/ML-Content-Opportunity-Scoring/',
    urlLabel: 'Read Capstone Paper',
  },
  {
    id: 'parisha',
    role: 'Freelance Web Developer',
    organization: 'Parisha Marketing',
    context: 'Client Production Delivery',
    period: 'Client Project',
    summary:
      'Designed, engineered, and deployed the official responsive production website for Parisha Marketing, managing end-to-end delivery from client requirements to live hosting.',
    url: 'https://parishamarketing.com',
    urlLabel: 'Visit parishamarketing.com',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bahria',
    institution: 'Bahria University',
    location: 'Islamabad, Pakistan',
    degree: 'BS Computer Science',
    score: 'CGPA: 3.8 / 4.0',
    period: 'Sep 2024 – Present',
  },
  {
    id: 'aqkhan-inter',
    institution: 'Dr A.Q. Khan School & College',
    degree: 'Intermediate (HSSC)',
    score: '974 / 1100',
    period: '2022 – 2024',
  },
  {
    id: 'aqkhan-matric',
    institution: 'Dr A.Q. Khan School & College',
    degree: 'Matriculation (SSC)',
    score: '1071 / 1100',
    period: '2020 – 2022',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'scholarship',
    title: 'Merit-Based Scholarship',
    year: '2025',
    detail: 'Awarded in recognition of outstanding academic performance and consistency at Bahria University.',
  },
  {
    id: 'pm-laptop',
    title: 'PM Laptop Scheme Recipient',
    detail: "Awarded a laptop under the merit-based Prime Minister's Laptop Scheme.",
  },
  {
    id: 'matric-medal',
    title: '2nd Position in Matriculation',
    detail: 'Secured 2nd position across the entire school; awarded a cash prize and gold medal.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dermascan',
    title: 'AI Skin Disease Screening Assistant (DermaScan)',
    subtitle: 'Dual-CNN Diagnostic Triage & RAG Clinical Guidance',
    category: 'ai-ml',
    categoryLabel: 'Computer Vision & RAG',
    featured: true,
    summary:
      'Full-stack AI skin screening tool that gates non-skin uploads via MobileNetV2 before classifying 23 dermatological conditions with EfficientNetB3 and providing safe Gemini RAG guidance.',
    highlights: [
      'Trained an EfficientNetB3 CNN classifier across 23 skin conditions on a cleaned 19,559-image dataset, reaching 60% accuracy with calibrated confidence scores and risk levels.',
      'Integrated a MobileNetV2 backend gatekeeper to detect and reject non-skin images prior to diagnostic inference.',
      'Engineered a FastAPI backend and React frontend coupled with a RAG-based Gemini LLM assistant for safe, non-diagnostic follow-up guidance.',
      'Deployed production frontend and inference API across Vercel and Render.',
    ],
    tech: [
      'Python',
      'TensorFlow / Keras',
      'EfficientNetB3',
      'MobileNetV2',
      'FastAPI',
      'React',
      'RAG',
      'Gemini LLM',
      'Render',
      'Vercel',
    ],
    metrics: [
      { label: 'Conditions', value: '23 Classes' },
      { label: 'Dataset', value: '19,559 Images' },
      { label: 'Classifier Accuracy', value: '60%' },
    ],
    architectureSteps: [
      'Image Upload',
      'MobileNetV2 Skin Gate',
      'EfficientNetB3 Classifier',
      'Risk & Confidence',
      'Gemini RAG Guidance',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/AI-Skin-disease-Screening-Assistant',
        primary: true,
      },
    ],
  },
  {
    id: 'clinical-ai',
    title: 'AI Clinical Record Consolidation & Cardiovascular Risk Estimation',
    subtitle: 'Longitudinal Patient Profiling, SHAP Explainability & Evidence RAG',
    category: 'ai-ml',
    categoryLabel: 'Healthcare AI & Explainability',
    featured: true,
    summary:
      'Consolidates fragmented clinical records into structured longitudinal patient profiles, estimates cardiovascular risk via Random Forest + SHAP, and grounds explanations in patient documents.',
    highlights: [
      'Combined Gemini-based structured extraction with deterministic regex validation to normalize fragmented lab and clinical reports.',
      'Trained a Random Forest model to estimate future cardiovascular disease risk while exposing top contributing features per patient via SHAP.',
      'Preserved observed patient values separately from training-data imputation values to avoid distorting critical clinical features.',
      'Built a patient-specific RAG pipeline retrieving supporting evidence from original reports on a FastAPI + React stack.',
    ],
    tech: ['Gemini LLM', 'RAG', 'Random Forest', 'SHAP', 'Regex', 'FastAPI', 'React'],
    metrics: [
      { label: 'Explainability', value: 'SHAP + RAG' },
      { label: 'Validation', value: 'Deterministic Regex' },
      { label: 'Context', value: 'AlibabaCloud Hackathon' },
    ],
    architectureSteps: [
      'Fragmented Reports',
      'Gemini + Regex Extraction',
      'Imputation-Safe Profile',
      'Random Forest + SHAP',
      'Evidence-Grounded RAG',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/Ali_baba_AI_Hackathon',
        primary: true,
      },
    ],
  },
  {
    id: 'flyrank-scoring',
    title: 'ML-Based Refresh / Content Opportunity Scoring',
    subtitle: '79M-Row Production Search Warehouse Prioritization',
    category: 'ai-ml',
    categoryLabel: 'Search Intelligence & Tabular ML',
    featured: true,
    summary:
      'Engineered an end-to-end DuckDB + Scikit-learn ranking pipeline on a 79-million-row search analytics warehouse to identify high-impact pages needing content refreshes.',
    highlights: [
      'Queried 79M production search-analytics rows using DuckDB to construct page-level features from impressions, clicks, CTR, search position, and activity trends.',
      'Evaluated Decision Tree and Random Forest models with Precision@20 and Precision@50, lifting Precision@20 from a 20% rule-based baseline to 85%.',
      'Enforced client-grouped train/test splits and strict separation of feature and label time windows to eliminate client memorization and temporal leakage.',
      'Published the complete methodology, limitations, and reproducibility findings as an interactive research capstone webpage.',
    ],
    tech: ['Python', 'Scikit-learn', 'DuckDB', 'Pandas', 'NumPy', 'Google Colab', 'Hugging Face'],
    metrics: [
      { label: 'Warehouse Scale', value: '79M Rows' },
      { label: 'Precision@20', value: '85% (4.25×)' },
      { label: 'Baseline', value: '20%' },
    ],
    architectureSteps: [
      '79M-Row Warehouse',
      'DuckDB Feature Agg',
      'Temporal + Client Split',
      'Random Forest Ranker',
      'Precision@20 Eval',
    ],
    links: [
      {
        label: 'Published Capstone Paper',
        url: 'https://laiba-tahir29.github.io/ML-Content-Opportunity-Scoring/',
        primary: true,
      },
    ],
  },
  {
    id: 'anomaly-detection',
    title: 'Sequence-Based Anomaly Detection',
    subtitle: 'Unsupervised GRU Behavioral Modeling on Instacart Histories',
    category: 'ai-ml',
    categoryLabel: 'Deep Sequence Modeling',
    featured: true,
    summary:
      'Unsupervised sequence anomaly detector comparing a first-order Markov Chain baseline against a PyTorch GRU next-item predictor on Instacart purchase histories.',
    highlights: [
      'Trained a PyTorch GRU next-item prediction model strictly on normal user purchase sequences and benchmarked against a Markov Chain baseline.',
      'Evaluated via controlled synthetic anomaly injection with threshold calibration on a held-out validation set prior to unseen testing.',
      'Achieved 0.357 F1 score and 60.3% recall with the GRU architecture.',
      'Built an interactive Streamlit dashboard powered by Gemini API insights for sequence-level anomaly inspection.',
    ],
    tech: [
      'Python',
      'PyTorch',
      'GRU',
      'Markov Chains',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
      'Google Gemini API',
    ],
    metrics: [
      { label: 'GRU F1 Score', value: '0.357' },
      { label: 'GRU Recall', value: '60.3%' },
      { label: 'Paradigm', value: 'Unsupervised' },
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/Anomoly-Detector',
        primary: true,
      },
    ],
  },
  {
    id: 'prestige-property',
    title: 'Prestige Property Connect',
    subtitle: 'Full-Stack 3D Real Estate Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Web & 3D',
    imageSrc: '/assets/aistudio/prestige_project_17bfe96a.png',
    summary:
      'Responsive real estate web platform featuring an interactive Three.js / React Three Fiber 3D hero, Framer Motion scroll choreography, and Supabase backend.',
    highlights: [
      'Built a responsive React and TypeScript interface styled with Tailwind CSS across mobile and desktop breakpoints.',
      'Integrated a 3D animated hero showcase using Three.js and React Three Fiber alongside Framer Motion transitions.',
      'Connected Supabase for persistent property listings and client testimonials with automated GitHub-to-Netlify deployments.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Supabase', 'Vite', 'Netlify'],
    metrics: [{ label: 'Backend', value: 'Supabase' }],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/prestige-property-connect',
        primary: true,
      },
    ],
  },
  {
    id: 'parisha-marketing-proj',
    title: 'Parisha Marketing Official Website',
    subtitle: 'Production Client Web Application',
    category: 'fullstack',
    categoryLabel: 'Client Production Site',
    imageSrc: '/assets/aistudio/image_cf18c255.png',
    summary:
      'End-to-end design, engineering, and live production deployment of the official corporate website for Parisha Marketing.',
    highlights: [
      'Translated client brand requirements into a clean, responsive production web presence.',
      'Handled architecture, responsive styling, performance tuning, and custom domain deployment.',
    ],
    tech: ['Responsive Web Design', 'Frontend Architecture', 'Production Deployment'],
    metrics: [{ label: 'Status', value: 'Live Production' }],
    links: [
      {
        label: 'Live Website',
        url: 'https://parishamarketing.com',
        primary: true,
      },
    ],
  },
  {
    id: 'chess-game',
    title: 'Chess Game (C++ & SFML)',
    subtitle: 'Two-Player Desktop GUI & Authentication System',
    category: 'systems',
    categoryLabel: 'Desktop GUI & OOP',
    imageSrc: '/assets/aistudio/Screenshot_2026-04-08_154645_364c82c1.png',
    summary:
      'Interactive two-player chess application built in C++ and SFML featuring complete legal move validation, turn management, check/checkmate detection, and an OOP login system.',
    highlights: [
      'Implemented full board state logic, piece-specific movement rules, turn enforcement, and check/checkmate evaluation.',
      'Engineered an interactive graphical interface with SFML and user login persistence grounded in OOP principles.',
    ],
    tech: ['C++', 'SFML', 'OOP', 'Game Logic', 'Git'],
    metrics: [{ label: 'Engine', value: 'C++ / SFML' }],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/chess-game',
        primary: true,
      },
    ],
  },
  {
    id: 'research-gap-fitness',
    title: 'Research Gap Identification in Gym & Fitness Technology',
    subtitle: 'Literature Synthesis & Behavioral Dropout ML Formulation',
    category: 'ai-ml',
    categoryLabel: 'Applied ML Research',
    summary:
      'Team literature investigation challenging four hidden assumptions in personalized workout guidance, identifying an unresolved gap connecting engagement decay with adaptive motivation.',
    highlights: [
      'Investigated fitness behavior, motivation, and exercise adherence literature, demonstrating that motivational support and real-time workout guidance are isolated in prior work.',
      'Proposed an ML-based behavioral prediction framework using attendance, consistency, session behavior, and completion signals to detect disengagement early.',
      'Formulated the unresolved integration problem into a concrete, testable machine learning research direction.',
    ],
    tech: ['Literature Synthesis', 'Behavioral ML Design', 'Feature Engineering', 'Research Methodology'],
    metrics: [{ label: 'Focus', value: 'Adherence & Motivation' }],
    links: [],
  },
  {
    id: 'huffman-coding',
    title: 'Huffman Coding Compression System',
    subtitle: 'Lossless Compression for Low-Bandwidth Emergency Alerts',
    category: 'systems',
    categoryLabel: 'Algorithms & C++',
    summary:
      'Lossless text compression engine built in C++ using Huffman encoding to accelerate emergency alert delivery across low-bandwidth rural networks.',
    highlights: [
      'Implemented character frequency profiling, priority-queue binary tree construction, and prefix-free bit-level encoding and decoding.',
      'Structured cleanly using object-oriented C++ and classical data structures.',
    ],
    tech: ['C++', 'Data Structures', 'Huffman Trees', 'OOP', 'Git'],
    metrics: [{ label: 'Encoding', value: 'Lossless Prefix-Free' }],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Laiba-Tahir29/HUFFMAN-CODING-PROJECT',
        primary: true,
      },
    ],
  },
  {
    id: 'smart-attendance',
    title: 'Smart Attendance System (Beyond Biometrics)',
    subtitle: 'Software Engineering & UML Architecture Documentation',
    category: 'systems',
    categoryLabel: 'System Design & UML',
    summary:
      'Comprehensive software engineering specification covering functional/non-functional requirements and multi-perspective UML behavioral modeling.',
    highlights: [
      'Authored complete SRS documentation detailing functional workflows and non-functional system constraints.',
      'Designed Use Case, Sequence, Activity, and State Machine diagrams in draw.io.',
    ],
    tech: ['UML', 'draw.io', 'Requirements Engineering', 'System Design'],
    metrics: [{ label: 'Diagrams', value: '4 UML Views' }],
    links: [
      {
        label: 'Documentation Repo',
        url: 'https://github.com/Laiba-Tahir29/attendance-management-report',
        primary: true,
      },
    ],
  },
  {
    id: 'student-result-assembly',
    title: 'Student Result Processing System',
    subtitle: 'Low-Level Record Management in Assembly Language',
    category: 'systems',
    categoryLabel: 'Computer Organization (COAL)',
    summary:
      'Assembly-language student record management utility built for Computer Organization & Assembly Language to search, retrieve, and process academic results directly via registers and memory addressing.',
    highlights: [
      'Replaced manual record-keeping workflows with structured low-level search and retrieval routines.',
      'Applied direct register manipulation, memory offset addressing, and x86 instruction sets.',
    ],
    tech: ['Assembly Language', 'Computer Organization', 'Data Structures'],
    metrics: [{ label: 'Layer', value: 'Register & Memory' }],
    links: [],
  },
  {
    id: 'instagram-dbms',
    title: 'Instagram Database Management System',
    subtitle: 'Normalized Relational Schema & ER Modeling in MySQL',
    category: 'systems',
    categoryLabel: 'Database Systems',
    summary:
      'Relational database architecture modeled after Instagram in MySQL, capturing users, posts, comments, likes, follower graphs, and direct messaging.',
    highlights: [
      'Designed normalized relational tables with referential integrity across social graph and engagement entities.',
      'Produced a complete Entity-Relationship Diagram (ERD) documenting cardinality and constraints.',
    ],
    tech: ['MySQL', 'SQL', 'DBMS', 'ERD Design'],
    metrics: [{ label: 'Engine', value: 'MySQL' }],
    links: [],
  },
  {
    id: 'gym-and-portfolio-web',
    title: 'Multi-Page Gym Platform & Internship Portfolio',
    subtitle: 'Interactive BMI Calculator & Responsive Frontend Foundations',
    category: 'fullstack',
    categoryLabel: 'Frontend Web',
    summary:
      'Foundational responsive web engineering projects including a multi-page fitness portal with an interactive BMI Calculator and an early internship personal portfolio.',
    highlights: [
      'Built Home, Services, About Us, and Community views with an interactive JavaScript BMI Calculator in the Gym Website.',
      'Crafted responsive layouts and smooth client-side navigation in the internship portfolio project.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    metrics: [{ label: 'Projects', value: '2 Web Builds' }],
    links: [
      {
        label: 'Gym Website Repo',
        url: 'https://github.com/Laiba-Tahir29/Gym-website',
        primary: true,
      },
      {
        label: 'Portfolio Repo',
        url: 'https://github.com/Laiba-Tahir29/My_Portfolio',
      },
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'ieee-avp',
    role: 'Assistant Vice President (Technical)',
    organization: 'IEEE Student Branch — Bahria University E-8 Campus',
    period: 'Spring 2026',
    detail: 'Organized and executed technical events and competitions including the Department Innovation Challenge Spring 2026.',
    certificateId: 'cert-ieee-innovation',
  },
  {
    id: 'bu-ai-club',
    role: 'Manager',
    organization: 'BU AI Club',
    period: '2025 – Present (2 Years)',
    detail: "Led planning and execution of Tech Fusion, the club's largest annual flagship technical event.",
    certificateId: 'cert-tech-fusion',
  },
  {
    id: 'icpc-2026',
    role: 'ICPC Regional Contestant',
    organization: 'International Collegiate Programming Contest (Asia-Topi)',
    period: 'Jan – Feb 2026',
    detail: 'Qualified and competed on-site at the 2025 ICPC Asia Topi Regional Contest alongside team members through algorithmic problem-solving.',
    certificateId: 'cert-icpc',
  },
  {
    id: 'zindigi-prize',
    role: 'Solo Pitcher — Certificate of Appreciation',
    organization: 'Zindigi Prize',
    period: 'Nov 2026',
    detail: 'Pitched DermaScan solo at the Zindigi Prize as the youngest participant in the room, defending technical architecture under live panel Q&A.',
  },
  {
    id: 'n8n-workshop',
    role: 'Workshop Participant — n8n & Agentic AI',
    organization: 'IEEE Student Branch, Bahria University',
    period: 'Nov 2026',
    detail: 'Completed hands-on training in n8n workflow automation and agentic AI orchestration.',
    certificateId: 'cert-n8n',
  },
  {
    id: 'vitanova',
    role: 'International AI Training Participant',
    organization: 'VitaNova International Alliance for Sciences (VNIAS)',
    period: '2026',
    detail: 'Explored applied AI across precision agriculture, health, and research innovation using Google Colab and Orange.',
    certificateId: 'cert-vitanova',
  },
  {
    id: 'khalq-ngo',
    role: 'Active Member',
    organization: 'Khalq NGO',
    period: '2026',
    detail: 'Supported community service drives and fundraising initiatives including the Khalq Blessing Box 2026 Campaign.',
    certificateId: 'cert-khalq',
  },
  {
    id: 'class-gr',
    role: "Class Girls' Representative",
    organization: 'Bahria University — BS Computer Science',
    period: '2024 – Present',
    detail: 'Coordinates academic communication and student advocacy between faculty and classmates.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-icpc',
    title: '2025 ICPC Asia Topi Regional On-site Contest',
    issuer: 'International Collegiate Programming Contest (ICPC)',
    date: 'Jan 31 – Feb 1, 2026',
    category: 'Competitive Programming',
    imageSrc: '/assets/aistudio/IMG_1306_68b6c40a.PNG',
    description:
      'Certificate of Achievement awarded for representing Bahria University, Islamabad at the Asia-Topi Regional On-site Contest.',
    highlights: [
      'Teammates: Muhammad Abdullah, Syed Taha Ali Shams, Laiba Tahir',
      'Coach: Abdul Raheem Aleem',
      'Signed by William B. Poucher, Ph.D. (ICPC Executive Director)',
    ],
  },
  {
    id: 'cert-ieee-innovation',
    title: 'Department Innovation Challenge Spring 2026',
    issuer: 'IEEE Student Branch — Bahria University E-8 Campus',
    date: 'Spring 2026',
    category: 'Technical Leadership',
    imageSrc: '/assets/aistudio/IEEE_d81e50b7',
    description:
      'Certificate of Participation recognizing outstanding dedication in successfully organizing and executing the Department Innovation Challenge Spring 2026.',
    highlights: [
      'Role: Assistant Vice President (Technical), IEEE',
      'Endorsed by IEEE Branch Chair Amina Ali Sindhu & Branch Counselor',
    ],
  },
  {
    id: 'cert-tech-fusion',
    title: 'Tech Fusion 25 — Event Organization',
    issuer: 'BU AI Club & Dept. of Computer Science',
    date: '2025',
    category: 'Club Management',
    imageSrc: '/assets/aistudio/tech_fusion_185f8fbe',
    description:
      'Certificate of Appreciation for diligently organizing and planning Tech Fusion 25, the flagship annual event of the BU AI Club.',
    highlights: [
      'Role: Manager, BU AI Club',
      'Endorsed by Mrs. Samia Kiran (Faculty Advisor) & Dr. Khurram Ehsan (HOD CS)',
    ],
  },
  {
    id: 'cert-n8n',
    title: 'n8n & Agentic AI Workshop',
    issuer: 'IEEE Student Branch — Bahria University E-8 Campus',
    date: 'Nov 2026',
    category: 'Agentic AI & Automation',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_12.28.02_AM_af0a6e5b.jpeg',
    pdfSrc: '/assets/aistudio/certificate_17_Laiba_Tahir_2d2f943d.pdf',
    description:
      'Certificate of Participation for active engagement in the n8n & Agentic AI Workshop exploring emerging workflow automation architectures.',
    highlights: [
      'Covered n8n workflow nodes, triggers, and agentic AI pipelines',
      'Official PDF credential available for direct download',
    ],
  },
  {
    id: 'cert-vitanova',
    title: 'International Hands-On AI Training',
    issuer: 'VitaNova International Alliance for Sciences (VNIAS)',
    date: '2026',
    category: 'AI & Research Innovation',
    imageSrc: '/assets/aistudio/IMG_1304_934fe5d5.PNG',
    description:
      'International Hands-On Artificial Intelligence Training for Precision Agriculture, Health & Research Innovation organized with Science Center-Egypt and IEEE EMBS MUET.',
    highlights: [
      'Applied ML workflows using Google Colab and Orange data mining',
      'Cross-domain focus: Precision Agriculture & Healthcare AI',
    ],
  },
  {
    id: 'cert-khalq',
    title: 'Khalq Blessing Box 2026 Campaign',
    issuer: 'Khalq NGO',
    date: '2026',
    category: 'Community Leadership',
    imageSrc: '/assets/aistudio/IMG_1305_b884f836.PNG',
    description:
      'Certificate of Experience recognizing dedication and tireless service during the Khalq Blessing Box 2026 community relief campaign.',
    highlights: [
      'Active Member supporting community drives and fundraising initiatives',
      'Endorsed by M. Zuraiz Sheikh (President) & Syed Ali Raza Naqvi (Founder)',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'HTML / CSS'],
  },
  {
    category: 'AI / ML & Data Science',
    items: [
      'PyTorch',
      'TensorFlow / Keras',
      'Deep Learning (GRU, CNNs)',
      'Transfer Learning (EfficientNetB0/B3, ResNet50, MobileNetV2)',
      'Random Forest & Decision Trees',
      'Markov Chains',
      'SHAP Explainability',
      'Scikit-learn',
      'Pandas & NumPy',
      'DuckDB',
      'Generative AI & LLMs',
      'RAG & Embeddings',
      'FAISS',
    ],
  },
  {
    category: 'Web & Backend',
    items: [
      'React',
      'Next.js',
      'FastAPI',
      'Node.js',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      'Streamlit',
      'Supabase',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    category: 'Tools & Infrastructure',
    items: [
      'Git & GitHub',
      'Google Colab',
      'Kaggle',
      'Hugging Face',
      'Postman',
      'Vercel',
      'Render',
      'Netlify',
      'Vite',
      'Plotly',
      'Figma',
      'LaTeX',
      'VS Code',
      'Qoder',
    ],
  },
  {
    category: 'Leadership & Soft Skills',
    items: [
      'Technical Event Management',
      'Public Pitching',
      'Cross-Team Leadership',
      'Research Synthesis',
      'Project Management',
      'Fast Learner',
    ],
  },
];
