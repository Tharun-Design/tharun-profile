import priceiqImg from "@/assets/projects/priceiq.jpg";
import sideCollisionImg from "@/assets/projects/side-collision.jpg";
import churnImg from "@/assets/projects/churn.jpg";
import energyImg from "@/assets/projects/energy.jpg";
import cncTwinImg from "@/assets/projects/cnc-twin.jpg";
import amazonDashboardImg from "@/assets/projects/amazon-dashboard.jpg";
import dvarpal2Img from "@/assets/projects/dvarpal2.jpg";
import losNlosImg from "@/assets/projects/los-nlos.jpg";
import loanImg from "@/assets/projects/loan.jpg";
import blinkitImg from "@/assets/projects/blinkit.jpg";
import supplyChainImg from "@/assets/projects/supply-chain.jpg";
import triviaImg from "@/assets/projects/trivia.jpg";
import dvarpal1Img from "@/assets/projects/dvarpal1.jpg";
import waterImg from "@/assets/projects/water.jpg";
import cancerImg from "@/assets/projects/cancer.jpg";

export type Project = {
  title: string;
  year: string;
  tags: string[];
  description: string;
  impact?: string;
  award?: string;
  image?: string;
};

export const projects: Project[] = [
  // Final year
  {
    title: "PriceIQ — AI Freight Pricing Engine",
    year: "2025–26",
    tags: ["ML", "Random Forest", "Gradient Boosting", "SHAP", "Flask", "React"],
    description:
      "An end-to-end dynamic freight pricing engine built for pan-India logistics operators. The system pulls historical lane data, fuel prices, distance, vehicle type and seasonality, then runs two models in parallel — a Random Forest classifier that predicts the probability of winning the bid at any given price, and a Gradient Boosting regressor (R² 0.9999) that estimates the optimal market price. An Expected Profit optimisation formula is then evaluated across 50 candidate prices per quote to pick the one that maximises revenue × win-probability. The full stack is deployed as a Flask REST API with a React dashboard for ops teams.",
    impact: "Sub-200ms quote generation, SHAP-based explainability for every quote, and a complete React + Flask deployment.",
    award: "TNIMPACT Hackathon 2026",
    image: priceiqImg,
  },
  {
    title: "Side-Collision Assistance Framework",
    year: "2025–26",
    tags: ["YOLOv8", "DeepSORT", "EKF", "Bi-LSTM"],
    description:
      "A multi-engine perception framework designed to protect visually impaired pedestrians from side-approaching vehicles. YOLOv8 detects vehicles in real time from a body-mounted camera, DeepSORT keeps stable IDs across frames, an Adaptive Extended Kalman Filter fuses monocular depth estimates with GPS to stabilise distance, and a Bi-LSTM forecasts the vehicle's trajectory up to 5 seconds ahead. When a likely collision is predicted, the system issues a directional haptic and audio alert. Validated across nuScenes, Argoverse 2 and Waymo benchmarks.",
    impact: "63.81% reduction in spatial prediction error across three benchmark autonomous-driving datasets.",
    award: "Conference Publication",
    image: sideCollisionImg,
  },
  {
    title: "Customer Churn Analysis & Dashboard",
    year: "2025–26",
    tags: ["Python", "ML", "REST API", "Dashboard"],
    description:
      "Built for a telecom client losing ~26.5% of customers every quarter — roughly $139K of monthly recurring revenue at risk. Pulled raw billing and usage data, performed EDA to surface the top churn drivers (contract type, tenure, support tickets, monthly charges), trained and tuned a churn classification model, wrapped the model in a REST API, and shipped an interactive dashboard so the retention team could see at-risk customers and personalised intervention recommendations in one place.",
    image: churnImg,
  },
  {
    title: "Energy Management System",
    year: "2025–26",
    tags: ["Python", "SQL", "Docker", "EDA"],
    description:
      "Designed a data pipeline for an energy-monitoring use case where consumption readings arrived as messy multi-source CSVs from different meters. Cleaned and standardised the feeds, migrated everything from flat files into a structured SQL store, ran EDA to surface load patterns, and packaged the whole pipeline inside Docker containers so it could be deployed and scaled consistently across environments.",
    impact: "Cleaner data, faster queries, and a deployment that scales horizontally.",
    image: energyImg,
  },
  {
    title: "Digital Twin for CNC Machine",
    year: "2025–26",
    tags: ["Classification", "Regression", "Unsupervised"],
    description:
      "Built a software digital twin that mirrors a real CNC milling machine using sensor telemetry. Three model families work together: classification models flag known fault types in real time, regression models predict remaining runtime and tool wear, and unsupervised clustering surfaces unknown anomalies that haven't been labelled yet. The twin lets operators stress-test process changes virtually before applying them on the shop floor.",
    image: cncTwinImg,
  },
  {
    title: "Amazon India E-Commerce Dashboard",
    year: "2025–26",
    tags: ["Python", "EDA", "Power BI"],
    description:
      "Worked through a real Amazon India order export covering 128,943 orders from March to June 2022. Cleaned the dataset in Python (nulls, duplicate orders, inconsistent state codes), ran EDA on revenue, fulfilment channel, courier performance and cancellation reasons, and finished with a Power BI dashboard that managers can filter by state, category and shipping mode to spot trends and bottlenecks instantly.",
    image: amazonDashboardImg,
  },
  // Third year
  {
    title: "DVARPAL 2.0",
    year: "2024–25",
    tags: ["CNN", "Computer Vision", "Python"],
    description:
      "Second-generation library access system that completely removes the librarian from the loop. A CNN trained on student face data recognises each entrant from a doorway camera, logs entry/exit time automatically, and writes the session to a database. No ID cards, no manual register, no human approval needed — students just walk in.",
    image: dvarpal2Img,
  },
  {
    title: "LOS / NLOS Satellite Classifier",
    year: "2024–25",
    tags: ["SVM", "Random Forest", "XGBoost", "ANN"],
    description:
      "A complete data-science pipeline that classifies whether a GNSS satellite signal reaches the receiver via Line-of-Sight or is blocked / reflected (Non-Line-of-Sight) — a critical problem for positioning accuracy in cities. Cleaned the raw signal feature set, ran SVM, Random Forest, Decision Tree, XGBoost and an ANN side by side, and benchmarked them on accuracy and inference cost. Random Forest finished first at 0.99 accuracy.",
    award: "IIT Tirupati Hackathon Winner",
    image: losNlosImg,
  },
  {
    title: "AI Loan Eligibility Advisor",
    year: "2024–25",
    tags: ["Web App", "FOIR", "Risk Modeling"],
    description:
      "A consumer-facing web tool that walks users through real Indian retail-banking eligibility logic. It takes income, existing EMIs, credit score and loan amount, then computes FOIR (Fixed Obligation to Income Ratio), debt-to-income, maximum sustainable EMI and a risk band — the same checks a bank's underwriting desk runs — and explains in plain language why a loan would or wouldn't get approved.",
    image: loanImg,
  },
  {
    title: "Blinkit Sales Analysis Dashboard",
    year: "2024–25",
    tags: ["Power BI", "Analytics"],
    description:
      "End-to-end Power BI dashboard on Blinkit's quick-commerce sales data. Modelled the dataset by outlet type, outlet size, location tier and item category, then built drill-down views so a category manager can answer questions like 'which Tier-2 outlet sizes drive the highest snacks revenue?' in two clicks.",
    image: blinkitImg,
  },
  {
    title: "Supply Chain Management Dashboard",
    year: "2024–25",
    tags: ["Power BI", "Operations"],
    description:
      "A single-pane-of-glass Power BI dashboard for supply-chain operations — revenue and profit by region, warehouse throughput, channel effectiveness and inventory turnover. Built so an operations head can identify under-performing warehouses or sales channels in seconds and reroute inventory accordingly.",
    image: supplyChainImg,
  },
  {
    title: "Python Trivia Game",
    year: "2024–25",
    tags: ["Streamlit", "Python"],
    description:
      "A small but complete Streamlit app that quizzes users on Python concepts. Questions are picked at random from a curated bank, answers are evaluated in real time, and Streamlit's session state keeps the running score so the app behaves like a real game instead of a static form.",
    image: triviaImg,
  },
  // Second year
  {
    title: "DVARPAL 1.0",
    year: "2023–24",
    tags: ["Python", "Excel"],
    description:
      "First version of the Digital Visitors Access as a Portable Application — a Python + Excel-based library time-management tool. Replaced the paper register at the college library; still in active use across the main and branch campuses.",
    image: dvarpal1Img,
  },
  {
    title: "Water Footprint Technology",
    year: "2023–24",
    tags: ["ML", "Linear Regression"],
    description:
      "An ML project that estimates the hidden water footprint of everyday products — electronics, packaged food, wood, plastic — using linear regression on production-input data. Helps consumers see the litres of water embedded in items they use daily, framed as a sustainability awareness tool.",
    award: "National Symposium Winner",
    image: waterImg,
  },
  {
    title: "Cancer Detection (CNN)",
    year: "2023–24",
    tags: ["Deep Learning", "CNN"],
    description:
      "A Convolutional Neural Network trained on an open-source medical-imaging dataset from Kaggle. The CNN extracts hierarchical features from scan images — edges, textures, tumour-like regions — and classifies whether the scan shows signs of cancer. Built end-to-end: data preprocessing and augmentation, model design, training with cross-validation, and evaluation on accuracy, precision and recall.",
    award: "National Symposium Winner",
    image: cancerImg,
  },
];

export type Internship = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  achievements: string[];
  badge?: string;
};

export const internships: Internship[] = [
  {
    company: "IIT Tirupati Navavishkar I-Hub Foundation",
    role: "Geospatial Intelligence & Applications Lab",
    period: "Jan – Mar 2026",
    location: "IIT Tirupati",
    badge: "Won via Hackathon",
    description:
      "Research-based geospatial intelligence work earned through the IITTNiF hackathon win on satellite LOS/NLOS classification.",
    skills: ["Geospatial AI", "Research", "Python", "ML", "Signal Analysis", "Remote Sensing", "Data Pipelines"],
    achievements: [
      "Selected through national-level hackathon win",
      "Worked under IIT research mentors",
      "Contributed to applied geospatial intelligence",
      "Hands-on with production research workflows",
    ],
  },
  {
    company: "Nebeskie Labs",
    role: "Data Science Intern",
    period: "Jan – Apr 2026",
    location: "Chennai",
    description:
      "Data Science internship focused on cloud computing, ML model deployment and AWS-based data workflows.",
    skills: ["AWS", "Cloud Computing", "ML Models", "Data Engineering", "Python"],
    achievements: [
      "Built and deployed ML models on cloud",
      "Worked on production-grade data workflows",
      "Hands-on AWS service experience",
    ],
  },
  {
    company: "Velavan Academy",
    role: "Teaching & Technical Coordinator",
    period: "2025",
    location: "Tamil Nadu",
    description:
      "Taught spoken English to school students while running technical operations — system administration, post creation and social media handling.",
    skills: ["Teaching", "System Admin", "Content Creation", "Social Media", "Communication"],
    achievements: [
      "Taught spoken English to school students",
      "Managed technical systems end-to-end",
      "Ran academy social presence",
    ],
  },
  {
    company: "SkillMaven",
    role: "Social Media & Cloud Trainee",
    period: "2025",
    location: "Remote",
    description:
      "Managed social media, hosted videos and trained on cloud computing, AWS and data science fundamentals.",
    skills: ["Social Media", "Video Hosting", "AWS", "Cloud", "Data Science"],
    achievements: [
      "Hosted educational video content",
      "Built familiarity with AWS service stack",
      "Strengthened data science fundamentals",
    ],
  },
  {
    company: "Piana Technologies",
    role: "Web Development Intern",
    period: "Mar – Jul 2024",
    location: "Tamil Nadu",
    description:
      "First professional internship — fundamentals of HTML, CSS, JavaScript, Bootstrap and jQuery, plus an introduction to AI via webscraper tooling.",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "Web Scraping"],
    achievements: [
      "Built foundational frontend skills",
      "First exposure to AI tooling",
      "Learned software creation lifecycle",
    ],
  },
];

import azureAi from "@/assets/certs/azure-ai.jpg";
import nptelMl from "@/assets/certs/nptel-ml.jpg";
import nptelDs from "@/assets/certs/nptel-ds.jpg";
import deputyCm from "@/assets/certs/deputy-cm.jpg";
import simplilearnLlm from "@/assets/certs/simplilearn-llm.jpg";
import simplilearnAi from "@/assets/certs/simplilearn-ai.jpg";
import simplilearnRag from "@/assets/certs/simplilearn-rag.jpg";
import simplilearnR from "@/assets/certs/simplilearn-r.jpg";
import infosysAgile from "@/assets/certs/infosys-agile.png";
import infosysDevops from "@/assets/certs/infosys-devops.png";
import uniathenaMl from "@/assets/certs/uniathena-ml.jpg";
import variablzSql from "@/assets/certs/variablz-sql.jpg";
import psgTamil from "@/assets/certs/psg-tamil.jpg";

export type Cert = {
  title: string;
  issuer: string;
  description: string;
  skills: string[];
  outcomes: string[];
  image?: string;
};

export const certs: Cert[] = [
  // ─── Tier 1 — Industry & flagship credentials ───
  {
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft",
    description:
      "Industry-recognized certification covering AI workloads, ML on Azure, computer vision, NLP and generative AI services on the Microsoft Cloud.",
    skills: ["Azure", "ML Studio", "Computer Vision", "NLP", "Responsible AI", "Generative AI"],
    outcomes: [
      "Architect AI workloads on Azure",
      "Apply Microsoft's Responsible AI principles",
      "Use prebuilt cognitive services",
      "Plan generative AI integrations",
    ],
    image: azureAi,
  },
    
  {
    title: "NPTEL Data Science for Engineers · Elite",
    issuer: "NPTEL · IIT Madras",
    description:
      "Elite NPTEL certification covering the end-to-end data science workflow — Python, statistics, regression, classification and unsupervised learning.",
    skills: ["Python", "Statistics", "Regression", "Classification", "Clustering"],
    outcomes: [
      "Run full data-science pipelines",
      "Apply statistical reasoning to engineering data",
      "Build classification and regression models",
      "Earned Elite distinction",
    ],
    image: nptelDs,
  },
  {
    title: "NPTEL Machine Learning · Elite",
    issuer: "NPTEL · IIT Madras",
    description:
      "Elite-grade certification from the IIT Madras-led NPTEL programme covering supervised, unsupervised and ensemble methods with rigorous mathematical foundations.",
    skills: ["Supervised Learning", "Unsupervised Learning", "Ensembles", "Math for ML", "Model Evaluation"],
    outcomes: [
      "Derive core ML algorithms from first principles",
      "Apply ensemble methods to real datasets",
      "Evaluate models using proper metrics",
      "Earned Elite distinction",
    ],
    image: nptelMl,
  },


  // ─── Tier 2 — National & state recognition ───
  {
    title: "Speech Competition Winner",
    issuer: "Awarded by Deputy CM Mr. Udhayanithi Stalin",
    description:
      "First prize in a state-level speech competition, awarded personally by Tamil Nadu's Deputy Chief Minister — a milestone in the public-speaking journey.",
    skills: ["Public Speaking", "Tamil & English", "Stage Presence", "Storytelling"],
    outcomes: [
      "Recognized at state level",
      "Awarded by sitting Deputy CM",
      "Built confidence on large stages",
      "Refined narrative communication",
    ],
    image: deputyCm,
  },
  {
    title: "PSG Tech State-Level Tamil Speech",
    issuer: "PSG Tech Alumni Association",
    description:
      "Participation honour at the 22nd state-level inter-college Tamil speech competition hosted by the PSG Tech Alumni Association in Coimbatore.",
    skills: ["Tamil Oratory", "Public Speaking", "Stage Presence"],
    outcomes: [
      "Represented college at state level",
      "Sharpened bilingual articulation",
      "Built familiarity with formal Tamil debate",
    ],
    image: psgTamil,
  },

  // ─── Tier 3 — Course completions (AI / ML / Data) ───
  {
    title: "Introduction to Large Language Models",
    issuer: "Simplilearn · Powered by Google Cloud",
    description:
      "Foundational course on transformer-based large language models, prompt engineering and Google Cloud's generative AI tooling.",
    skills: ["LLMs", "Transformers", "Prompt Engineering", "Generative AI", "Google Cloud"],
    outcomes: [
      "Understand transformer architecture",
      "Design effective prompts",
      "Map LLM use-cases to product flows",
      "Evaluate model output quality",
    ],
    image: simplilearnLlm,
  },
  {
    title: "RAG Course for Beginners",
    issuer: "Simplilearn SkillUP",
    description:
      "End-to-end Retrieval-Augmented Generation walkthrough — embeddings, vector stores and grounding LLM responses on private knowledge.",
    skills: ["RAG", "Embeddings", "Vector DB", "LLMs", "Knowledge Grounding"],
    outcomes: [
      "Build a basic RAG pipeline",
      "Choose and use vector stores",
      "Reduce hallucinations with grounding",
      "Apply RAG to real documents",
    ],
    image: simplilearnRag,
  },
  {
    title: "Basics of Machine Learning Algorithms",
    issuer: "UniAthena · Cambridge International Qualifications, UK",
    description:
      "Blockchain-verified ML fundamentals certificate delivered by UniAthena in partnership with Cambridge International Qualifications.",
    skills: ["ML Algorithms", "Supervised Learning", "Unsupervised Learning", "Model Selection"],
    outcomes: [
      "Map problem types to algorithms",
      "Understand training & evaluation flow",
      "Compare classical ML methods",
      "Earned blockchain-verified credential",
    ],
    image: uniathenaMl,
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Simplilearn SkillUP",
    description:
      "Foundational AI course covering core AI concepts, ML basics and the modern AI landscape.",
    skills: ["AI Fundamentals", "ML Basics", "AI Use-cases"],
    outcomes: [
      "Speak the language of modern AI",
      "Place ML inside the AI stack",
      "Identify high-value AI use-cases",
    ],
    image: simplilearnAi,
  },
  {
    title: "R Programming for Beginners",
    issuer: "Simplilearn SkillUP",
    description:
      "Introductory R programming course covering syntax, data structures and statistical workflows for analytics.",
    skills: ["R", "Statistical Programming", "Data Analysis"],
    outcomes: [
      "Write R scripts for analysis",
      "Use core R data structures",
      "Run basic statistical workflows",
    ],
    image: simplilearnR,
  },

  // ─── Tier 4 — Engineering breadth ───
  {
    title: "Continuous Integration & Delivery — DevOps",
    issuer: "Infosys Springboard",
    description:
      "Infosys Springboard course on modern CI/CD practices — pipelines, automated testing and delivery automation.",
    skills: ["CI/CD", "DevOps", "Pipelines", "Automation"],
    outcomes: [
      "Design CI/CD pipelines",
      "Automate build & deploy steps",
      "Apply DevOps culture in teams",
    ],
    image: infosysDevops,
  },
  {
    title: "Introduction to Agile Methodology",
    issuer: "Infosys Springboard",
    description:
      "Infosys Springboard course on Agile fundamentals — Scrum, Kanban, sprint planning and iterative delivery.",
    skills: ["Agile", "Scrum", "Kanban", "Iterative Delivery"],
    outcomes: [
      "Run a basic Scrum cadence",
      "Plan and review sprints",
      "Use Kanban for flow management",
    ],
    image: infosysAgile,
  },
  {
    title: "SQL Fundamentals",
    issuer: "Variablz Academy",
    description:
      "Hands-on SQL fundamentals course — querying, joins, aggregation and database design basics.",
    skills: ["SQL", "Joins", "Aggregations", "Database Design"],
    outcomes: [
      "Write production-grade SQL",
      "Model relational schemas",
      "Aggregate and analyse data sets",
    ],
    image: variablzSql,
  },
];

import jY1Tom from "@/assets/journey/y1-mr-tom.png";
import jY1Christmas from "@/assets/journey/y1-christmas-host.jpg";
import jY1Speech from "@/assets/journey/y1-speech-winner.jpg";
import jY1Patti from "@/assets/journey/y1-pattimandram.jpg";
import jY2Egeeks from "@/assets/journey/y2-egeeks.jpg";
import jY2Vp from "@/assets/journey/y2-vp.jpg";
import jY2SympCert from "@/assets/journey/y2-symposium-cert.jpeg";
import jY2SympBanner from "@/assets/journey/y2-symposium-banner.jpg";
import jY3Class from "@/assets/journey/y2-classroom.jpg";
import jY3Bis from "@/assets/journey/y3-bis-fair.png";
import jY3Hack from "@/assets/journey/y3-iit-hackathon.jpg";
import jY3DCM from "@/assets/journey/y3-deputy-cm.jpg";
import jY3Hostel from "@/assets/journey/y3-hostel-day.jpg";
import jY3Cultural from "@/assets/journey/y3-cultural-anchor.jpeg";
import jY4Ieee from "@/assets/journey/y4-ieee.jpg";
import jY4Tn from "@/assets/journey/y4-tnimpact.jpg";
import jY4Azure from "@/assets/journey/y4-azure.png";
import jY4Iit from "@/assets/journey/y4-iit-research.jpeg";

export type LeadershipItem = { title: string; blurb: string; image?: string };

export const journeyYears = [
  {
    year: "Year 1 · 2022–23",
    theme: "Foundation of Communication & Confidence",
    items: [
      { title: "Tamil Pattimandram Speaker", blurb: "Represented college on the Tamil debate stage — sharpened bilingual articulation.", image: jY1Patti },
      { title: "Speech Competition Winner", blurb: "First place among 50 competitors — 'Unity is Strength'. Speaking skills grew exponentially.", image: jY1Speech },
      { title: "Mr. Tom Academy", blurb: "Started teaching physics & maths to peers via YouTube — 'a friend is the best teacher.'", image: jY1Tom },
      { title: "Christmas Celebration Host", blurb: "Hosted Christ the King Engineering College's largest event — 1000+ students and staff.", image: jY1Christmas }
    ] as LeadershipItem[],
  },
  {
    year: "Year 2 · 2023–24",
    theme: "Technical Exploration & Leadership Emergence",
    items: [
      { title: "National Symposium Winner ×2", blurb: "Water Footprint at Gnanamani; Cancer Detection at Sree Shakthi Engineering College.", image: jY2SympCert },
      { title: "Head of EGEEKS Club", blurb: "Promoted after DVARPAL shipped — led the college programming community.", image: jY2Egeeks },
      { title: "Vice President · AI & DS Dept", blurb: "Departmental leadership across academic and student-life initiatives.", image: jY2Vp },
      { title: "Symposium Coordinator", blurb: "Ran technical & non-technical events, billing, host duties for inter-college symposium.", image: jY2SympBanner }
    ] as LeadershipItem[],
  },
  {
    year: "Year 3 · 2024–25",
    theme: "Specialization, Scale & Real-World Impact",
    items: [
      { title: "BIS Science & Standards Fair 2025", blurb: "Awareness speaker for the Bureau of Indian Standards.", image: jY3Bis },
      { title: "Deputy CM Speech Award", blurb: "Speech competition prize handed by Mr. Udhayanithi Stalin.", image: jY3DCM },
      { title: "Hostel Day Head Coordinator", blurb: "Managed multiple teams, expenses and the full event programme.", image: jY3Hostel },
      { title: "Cultural Event Anchor", blurb: "Anchored the grand cultural event — 2000+ audience members.", image: jY3Cultural },
      { title: "Head of NeuroBotDataSci Club", blurb: "Founded the AI/Data-Science club — taught programming to juniors.", image: jY3Class },
      { title: "IITTNiF Hackathon Winner", blurb: "LOS/NLOS satellite classifier — earned IIT Tirupati research internship.", image: jY3Hack }
    ] as LeadershipItem[],
  },
  {
    year: "Year 4 · 2025–26",
    theme: "Industry-Level Systems, Research & Innovation",
    items: [
      { title: "IEEE Publication", blurb: "Side-Collision Assistance framework accepted at international IEEE conference.", image: jY4Ieee },
      { title: "TNIMPACT Hackathon 2026", blurb: "PriceIQ — pan-India freight pricing engine selected for TNIMPACT.", image: jY4Tn },
      { title: "Microsoft Azure AI Certified", blurb: "Cleared the AI-900 exam — formal Azure AI credentials.", image: jY4Azure },
      { title: "IIT Tirupati Research Intern", blurb: "Geospatial Intelligence Lab — research role won via hackathon.", image: jY4Iit },
    ] as LeadershipItem[],
  },
];

export const skills = [
  {
  name: "AI & Machine Learning",
  items: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Generative AI",
    "RAG",
    "Computer Vision",
    "Bi-LSTM",
    "EKF Fusion",
    "XGBoost",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "LangChain",
    "FAISS"
  ],
},
{
  name: "Data Science & Analytics",
  items: [
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "EDA",
    "ETL Pipelines",
    "Feature Engineering",
    "Statistical Analysis",
    "Predictive Analytics",
    "Power BI",
    "Excel",
    "Power Query",
    "Data Visualization",
    "Streamlit"
  ],
},
{
  name: "Engineering & Tools",
  items: [
    "FastAPI",
    "Docker",
    "Git",
    "GitHub",
    "REST APIs",
    "AWS",
    "Azure AI",
    "OpenCV",
    "Jupyter Notebook",
    "VS Code",
    "ChatGPT",
    "Gemini",
    "Claude AI",
    "Microsoft Copilot"
  ],
}
];
