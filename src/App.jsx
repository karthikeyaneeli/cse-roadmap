import { useState } from "react";

const roadmapData = {
  cse: {
    title: "Computer Science & Engineering",
    icon: "💻",
    color: "#38bdf8",
    accent: "#f59e0b",
    phases: [
      { phase: 1, title: "CS Foundations", duration: "Sem 1-2", topics: ["Programming in C/C++", "Data Structures & Algorithms", "Discrete Mathematics", "Digital Logic Design", "Computer Organization"], project: { name: "DSA Visualizer", desc: "Interactive tool visualizing sorting and graph algorithms", tags: ["JavaScript", "React", "Canvas"] } },
      { phase: 2, title: "Core CS", duration: "Sem 3-4", topics: ["Operating Systems", "Database Management Systems", "Computer Networks", "OOP with Java", "Theory of Computation"], project: { name: "Mini DBMS", desc: "Build a simplified relational database from scratch", tags: ["C++", "File I/O", "SQL"] } },
      { phase: 3, title: "Advanced Topics", duration: "Sem 5-6", topics: ["Software Engineering", "Compiler Design", "Distributed Systems", "Web Development (MERN)", "AI & ML Basics"], project: { name: "Full Stack App", desc: "MERN stack project management tool with auth", tags: ["MongoDB", "Express", "React", "Node.js"] } },
      { phase: 4, title: "Specialization & Career", duration: "Sem 7-8", topics: ["Cloud Computing (AWS/GCP)", "System Design", "Open Source Contributions", "Competitive Programming", "Placement Prep (DSA + Projects)"], project: { name: "Scalable SaaS App", desc: "Deploy a cloud-native application with CI/CD pipeline", tags: ["Docker", "AWS", "GitHub Actions"] } }
    ]
  },
  ai: {
    title: "Artificial Intelligence",
    icon: "🤖",
    color: "#a78bfa",
    accent: "#f472b6",
    phases: [
      { phase: 1, title: "Math & Programming", duration: "Sem 1-2", topics: ["Python Programming", "Linear Algebra & Calculus", "Statistics & Probability", "Intro to AI Concepts", "Data Structures"], project: { name: "Statistics Dashboard", desc: "Visualize statistical distributions and concepts interactively", tags: ["Python", "Matplotlib", "Streamlit"] } },
      { phase: 2, title: "Machine Learning", duration: "Sem 3-4", topics: ["Supervised & Unsupervised Learning", "Feature Engineering", "Model Evaluation", "Scikit-learn", "Natural Language Processing Basics"], project: { name: "Email Spam Classifier", desc: "NLP-based classifier using Naive Bayes and TF-IDF", tags: ["Python", "Scikit-learn", "NLP"] } },
      { phase: 3, title: "Deep Learning", duration: "Sem 5-6", topics: ["Neural Networks & Backpropagation", "CNNs for Vision", "RNNs & Transformers", "PyTorch / TensorFlow", "Generative AI Basics"], project: { name: "Image Recognition API", desc: "CNN-based object detector with REST API", tags: ["PyTorch", "FastAPI", "OpenCV"] } },
      { phase: 4, title: "Applied AI & Career", duration: "Sem 7-8", topics: ["LLM Fine-tuning & Prompt Engineering", "MLOps & Model Deployment", "AI Ethics & Safety", "Research Paper Reading", "AI Product Development"], project: { name: "AI Assistant App", desc: "LLM-powered domain-specific chatbot with RAG", tags: ["LangChain", "OpenAI", "Pinecone", "React"] } }
    ]
  },
  devsecops: {
    title: "CSE – DevSecOps",
    icon: "🔐",
    color: "#34d399",
    accent: "#f87171",
    phases: [
      { phase: 1, title: "Dev Foundations", duration: "Sem 1-2", topics: ["Linux & Bash Scripting", "Python & Go Basics", "Version Control (Git)", "Networking Fundamentals", "DSA Essentials"], project: { name: "Bash Automation Toolkit", desc: "Set of shell scripts for system monitoring and backups", tags: ["Bash", "Linux", "Python"] } },
      { phase: 2, title: "Security Fundamentals", duration: "Sem 3-4", topics: ["Web App Security (OWASP)", "Cryptography & PKI", "Identity & Access Management", "SAST / DAST Tools", "Secure Code Review"], project: { name: "Vulnerability Scanner", desc: "OWASP-based web app vulnerability scanner", tags: ["Python", "OWASP ZAP", "Flask"] } },
      { phase: 3, title: "DevOps & CI/CD", duration: "Sem 5-6", topics: ["Docker & Kubernetes", "CI/CD Pipelines (GitHub Actions, Jenkins)", "Infrastructure as Code (Terraform)", "Cloud Security (AWS/GCP)", "Monitoring & Alerting"], project: { name: "Secure CI/CD Pipeline", desc: "Build a pipeline with automated security scans at every stage", tags: ["Docker", "Jenkins", "Trivy", "AWS"] } },
      { phase: 4, title: "Expert DevSecOps", duration: "Sem 7-8", topics: ["Zero Trust Architecture", "Container Security (Falco)", "Threat Modeling", "Compliance (SOC2, ISO 27001)", "Bug Bounty & Pen Testing"], project: { name: "DevSecOps Platform", desc: "Full platform with security gates, dashboards, and alerting", tags: ["Kubernetes", "Grafana", "ELK", "Terraform"] } }
    ]
  },
  datascience: {
    title: "CSE – Data Science",
    icon: "📊",
    color: "#06b6d4",
    accent: "#fbbf24",
    phases: [
      { phase: 1, title: "Data Foundations", duration: "Sem 1-2", topics: ["Python & R Basics", "SQL & Databases", "Statistics & Probability", "Data Visualization (Matplotlib, Seaborn)", "Excel & Spreadsheets"], project: { name: "COVID Data Dashboard", desc: "Visualize pandemic trends with interactive charts", tags: ["Python", "Plotly", "Pandas"] } },
      { phase: 2, title: "Analytics & ML", duration: "Sem 3-4", topics: ["EDA (Exploratory Data Analysis)", "Regression & Classification", "Feature Engineering", "A/B Testing", "Business Metrics & KPIs"], project: { name: "Customer Churn Predictor", desc: "ML model with SHAP explainability for business insights", tags: ["XGBoost", "SHAP", "Streamlit"] } },
      { phase: 3, title: "Advanced Data Science", duration: "Sem 5-6", topics: ["Deep Learning for Tabular Data", "Time Series Analysis", "NLP & Text Analytics", "Big Data (Spark, Hadoop)", "Data Engineering & Pipelines"], project: { name: "Sales Forecasting System", desc: "Time series model for retail demand prediction", tags: ["Prophet", "PySpark", "Airflow"] } },
      { phase: 4, title: "Production & Career", duration: "Sem 7-8", topics: ["MLOps & Model Monitoring", "Cloud Data Platforms (AWS, GCP)", "Data Storytelling", "Kaggle Competitions", "Portfolio Building"], project: { name: "End-to-End ML Platform", desc: "Complete pipeline from data ingestion to model serving", tags: ["MLflow", "Docker", "PostgreSQL", "React"] } }
    ]
  },
  bigdata: {
    title: "CSE – Big Data Analytics",
    icon: "🗄️",
    color: "#fb923c",
    accent: "#818cf8",
    phases: [
      { phase: 1, title: "Data & Programming", duration: "Sem 1-2", topics: ["Python & Java Basics", "SQL & NoSQL Databases", "Linux & Shell Scripting", "Statistics Fundamentals", "Cloud Basics (AWS/GCP)"], project: { name: "NoSQL Explorer", desc: "Compare MongoDB vs PostgreSQL on a real dataset", tags: ["MongoDB", "PostgreSQL", "Python"] } },
      { phase: 2, title: "Big Data Ecosystem", duration: "Sem 3-4", topics: ["Hadoop & HDFS", "Apache Spark (PySpark)", "Hive & HBase", "Kafka & Stream Processing", "Data Warehousing (Snowflake)"], project: { name: "Log Analyzer", desc: "Real-time log processing pipeline using Kafka + Spark", tags: ["Kafka", "Spark", "HDFS"] } },
      { phase: 3, title: "Analytics & ML at Scale", duration: "Sem 5-6", topics: ["Distributed ML (Spark MLlib)", "Data Visualization (Tableau, Power BI)", "ETL Pipelines & Orchestration", "Graph Analytics", "Streaming Analytics"], project: { name: "Real-Time Analytics Dashboard", desc: "Live business metrics dashboard from streaming data", tags: ["Spark Streaming", "Kafka", "Grafana"] } },
      { phase: 4, title: "Cloud & Career", duration: "Sem 7-8", topics: ["Cloud Data Lakes (AWS S3, GCS)", "DataBricks & Delta Lake", "Data Governance & Security", "Certifications (GCP Data Engineer)", "Capstone Projects"], project: { name: "Cloud Data Platform", desc: "Serverless data lake with automated ETL and BI layer", tags: ["AWS Glue", "Redshift", "Tableau", "Terraform"] } }
    ]
  },
  aiml: {
    title: "CSE – AI & Machine Learning",
    icon: "🧠",
    color: "#c084fc",
    accent: "#34d399",
    phases: [
      { phase: 1, title: "Math & Coding", duration: "Sem 1-2", topics: ["Python (NumPy, Pandas)", "Linear Algebra & Calculus", "Probability & Statistics", "DSA Essentials", "Intro to ML Concepts"], project: { name: "Data Explorer", desc: "EDA tool with automated insight generation", tags: ["Python", "Pandas", "Seaborn"] } },
      { phase: 2, title: "Core ML", duration: "Sem 3-4", topics: ["Regression, Classification, Clustering", "Model Selection & Evaluation", "Ensemble Methods (XGBoost, RF)", "Feature Engineering", "Scikit-learn Mastery"], project: { name: "Phishing URL Detector", desc: "ML classifier detecting malicious URLs using URL features", tags: ["Scikit-learn", "Flask", "React"] } },
      { phase: 3, title: "Deep Learning", duration: "Sem 5-6", topics: ["Neural Networks", "CNNs, RNNs, Transformers", "Transfer Learning", "PyTorch / Keras", "Computer Vision & NLP"], project: { name: "Sentiment Analysis API", desc: "Transformer-based sentiment analyzer for product reviews", tags: ["HuggingFace", "FastAPI", "React"] } },
      { phase: 4, title: "Production ML & Career", duration: "Sem 7-8", topics: ["MLOps (MLflow, Kubeflow)", "LLM Fine-tuning", "AI Product Building", "Research Paper Implementation", "Kaggle & Competitions"], project: { name: "AI SaaS Product", desc: "End-to-end AI product with model serving, monitoring, and UI", tags: ["PyTorch", "FastAPI", "Docker", "React"] } }
    ]
  },
  blockchain: {
    title: "CSE – Blockchain Technology",
    icon: "⛓️",
    color: "#fbbf24",
    accent: "#60a5fa",
    phases: [
      { phase: 1, title: "Foundations", duration: "Sem 1-2", topics: ["Python & JavaScript Basics", "Cryptography (Hash, PKI, Digital Signatures)", "DSA & Algorithms", "Networking Basics", "Distributed Systems Concepts"], project: { name: "Blockchain from Scratch", desc: "Build a basic blockchain with proof-of-work in Python", tags: ["Python", "SHA-256", "Flask"] } },
      { phase: 2, title: "Blockchain Core", duration: "Sem 3-4", topics: ["Ethereum & Solidity", "Smart Contract Development", "Web3.js / Ethers.js", "DeFi & NFT Concepts", "Consensus Algorithms"], project: { name: "Token Launch (ERC-20)", desc: "Deploy your own ERC-20 token on Ethereum testnet", tags: ["Solidity", "Hardhat", "Ethers.js"] } },
      { phase: 3, title: "Advanced Blockchain", duration: "Sem 5-6", topics: ["Layer 2 Solutions (Polygon, Optimism)", "Cross-chain Bridges", "Hyperledger Fabric (Enterprise)", "Blockchain Security & Auditing", "DAO & Governance"], project: { name: "Decentralized Marketplace", desc: "NFT marketplace with smart contract backend", tags: ["Solidity", "IPFS", "React", "Hardhat"] } },
      { phase: 4, title: "Career & Web3", duration: "Sem 7-8", topics: ["Smart Contract Auditing", "Zero-Knowledge Proofs", "Blockchain in Supply Chain / Healthcare", "Web3 Product Development", "Open Source Contributions"], project: { name: "DeFi Protocol", desc: "Decentralized lending/borrowing protocol with governance token", tags: ["Solidity", "Foundry", "React", "The Graph"] } }
    ]
  },
  cloud: {
    title: "CSE – Cloud Computing",
    icon: "☁️",
    color: "#7dd3fc",
    accent: "#fb7185",
    phases: [
      { phase: 1, title: "IT Foundations", duration: "Sem 1-2", topics: ["Linux & Networking", "Python & Bash Scripting", "Virtualization Concepts", "DSA Essentials", "Web Dev Basics (HTML/CSS/JS)"], project: { name: "Linux Admin Toolkit", desc: "Automate server setup and monitoring with Bash scripts", tags: ["Bash", "Linux", "Python"] } },
      { phase: 2, title: "Cloud Fundamentals", duration: "Sem 3-4", topics: ["AWS / Azure / GCP Core Services", "Cloud Storage & Databases", "IAM & Security", "Networking in Cloud (VPC, Load Balancer)", "AWS Certified Cloud Practitioner"], project: { name: "Static Website on AWS", desc: "Host a portfolio site using S3 + CloudFront + Route53", tags: ["AWS S3", "CloudFront", "Terraform"] } },
      { phase: 3, title: "DevOps & Architecture", duration: "Sem 5-6", topics: ["Docker & Kubernetes", "CI/CD Pipelines", "Infrastructure as Code (Terraform, Ansible)", "Microservices Architecture", "Serverless (Lambda, Cloud Functions)"], project: { name: "Microservices App", desc: "Deploy a containerized microservices app on Kubernetes", tags: ["Docker", "K8s", "GitHub Actions", "AWS EKS"] } },
      { phase: 4, title: "Expert Cloud & Career", duration: "Sem 7-8", topics: ["Cloud Cost Optimization", "Multi-cloud Strategy", "Cloud Security & Compliance", "Solution Architecture (AWS SAA)", "FinOps & SRE Practices"], project: { name: "Cloud-Native SaaS", desc: "Production-grade SaaS app with auto-scaling and monitoring", tags: ["AWS", "Terraform", "Grafana", "React"] } }
    ]
  },
  networking: {
    title: "CSE – Computer Networking",
    icon: "🌐",
    color: "#4ade80",
    accent: "#f97316",
    phases: [
      { phase: 1, title: "Networking Basics", duration: "Sem 1-2", topics: ["OSI & TCP/IP Model", "IP Addressing & Subnetting", "DNS, DHCP, HTTP/S", "Linux & CLI Tools", "Python for Networking"], project: { name: "Network Topology Simulator", desc: "Visualize and simulate network topologies in browser", tags: ["Python", "NetworkX", "React"] } },
      { phase: 2, title: "Core Networking", duration: "Sem 3-4", topics: ["Routing Protocols (OSPF, BGP)", "Switching & VLANs", "Firewalls & ACLs", "Wireshark & Packet Analysis", "Cisco CCNA Prep"], project: { name: "Packet Analyzer", desc: "Python tool to capture and analyze network packets", tags: ["Python", "Scapy", "Wireshark"] } },
      { phase: 3, title: "Advanced & SDN", duration: "Sem 5-6", topics: ["Software Defined Networking (SDN)", "Network Security & VPN", "Cloud Networking (AWS VPC)", "Wireless Networks & 5G", "Network Automation (Ansible, Netmiko)"], project: { name: "Network Monitoring Dashboard", desc: "Real-time dashboard showing bandwidth and anomalies", tags: ["Python", "InfluxDB", "Grafana", "SNMP"] } },
      { phase: 4, title: "Expert & Career", duration: "Sem 7-8", topics: ["CCNP / Network+ Certification", "Network Architecture Design", "Telecom & ISP Concepts", "Zero Trust Networking", "NOC/SOC Tools"], project: { name: "SDN Controller", desc: "Custom SDN controller using OpenFlow for traffic management", tags: ["Python", "Ryu", "Mininet", "OpenFlow"] } }
    ]
  },
  cybersecurity: {
    title: "CSE – Cyber Security",
    icon: "🛡️",
    color: "#f87171",
    accent: "#34d399",
    phases: [
      { phase: 1, title: "Security Foundations", duration: "Sem 1-2", topics: ["Networking & Linux Basics", "Python for Security", "Cryptography Fundamentals", "CIA Triad & Security Models", "DSA Essentials"], project: { name: "Caesar Cipher Tool", desc: "Encryption/decryption tool with multiple classical ciphers", tags: ["Python", "Flask", "React"] } },
      { phase: 2, title: "Offensive & Defensive", duration: "Sem 3-4", topics: ["Web App Hacking (OWASP Top 10)", "Penetration Testing Basics", "Vulnerability Scanning (Nmap, Nessus)", "Malware Analysis Intro", "SIEM & Log Analysis"], project: { name: "Phishing Detector", desc: "AI-powered phishing URL and email detection system", tags: ["Python", "ML", "FastAPI", "React"] } },
      { phase: 3, title: "Advanced Security", duration: "Sem 5-6", topics: ["Exploit Development", "Reverse Engineering", "Digital Forensics", "Cloud Security", "Incident Response & DFIR"], project: { name: "CTF Challenge Platform", desc: "Host your own Capture The Flag competition platform", tags: ["Python", "Docker", "React", "PostgreSQL"] } },
      { phase: 4, title: "Expert & Career", duration: "Sem 7-8", topics: ["CEH / OSCP Certification Prep", "Bug Bounty Hunting", "Red Team / Blue Team", "Security Research & CVEs", "SOC Analyst Skills"], project: { name: "SOC Dashboard", desc: "Security Operations Center with threat intel and alerting", tags: ["ELK Stack", "Python", "Grafana", "React"] } }
    ]
  },
  gaming: {
    title: "CSE – Gaming Technology",
    icon: "🎮",
    color: "#e879f9",
    accent: "#fbbf24",
    phases: [
      { phase: 1, title: "Game Dev Foundations", duration: "Sem 1-2", topics: ["C++ & C# Basics", "Linear Algebra for Games", "2D Game Concepts (Sprites, Physics)", "Game Design Principles", "Unity / Unreal Basics"], project: { name: "Pong Clone", desc: "Classic Pong game built with Unity from scratch", tags: ["Unity", "C#", "2D Physics"] } },
      { phase: 2, title: "Core Game Development", duration: "Sem 3-4", topics: ["3D Graphics & Rendering", "Game Physics Engines", "AI for Games (Pathfinding, FSM)", "Multiplayer Networking Basics", "Audio Design Integration"], project: { name: "3D Platformer", desc: "3D platformer with AI enemies and collectibles", tags: ["Unity", "C#", "NavMesh", "Blender"] } },
      { phase: 3, title: "Advanced Game Tech", duration: "Sem 5-6", topics: ["Shader Programming (HLSL/GLSL)", "Procedural Generation", "VR/AR Development", "Multiplayer with Photon / Mirror", "Performance Optimization"], project: { name: "Multiplayer Battle Arena", desc: "Real-time multiplayer game with leaderboard and matchmaking", tags: ["Unity", "Photon", "C#", "Node.js"] } },
      { phase: 4, title: "Industry & Launch", duration: "Sem 7-8", topics: ["Mobile Game Publishing (iOS/Android)", "Monetization & Analytics", "Unreal Engine 5 (Nanite, Lumen)", "Game AI with ML Agents", "Portfolio & Game Jam Participation"], project: { name: "Published Mobile Game", desc: "Full game published to Play Store / App Store", tags: ["Unity", "C#", "AdMob", "Firebase"] } }
    ]
  },
  iot: {
    title: "CSE – Internet of Things",
    icon: "📡",
    color: "#2dd4bf",
    accent: "#fb923c",
    phases: [
      { phase: 1, title: "Electronics & Coding", duration: "Sem 1-2", topics: ["C/C++ & Python Basics", "Electronics Fundamentals", "Arduino & Raspberry Pi", "Sensors & Actuators", "Networking Basics"], project: { name: "Smart Temperature Monitor", desc: "Arduino-based temperature sensor with LCD display", tags: ["Arduino", "C++", "Sensors"] } },
      { phase: 2, title: "IoT Connectivity", duration: "Sem 3-4", topics: ["MQTT & CoAP Protocols", "Wi-Fi, Bluetooth, Zigbee", "IoT Cloud Platforms (AWS IoT, Firebase)", "Edge Computing Basics", "Embedded Linux"], project: { name: "Smart Home Dashboard", desc: "Control home devices remotely via web dashboard", tags: ["Raspberry Pi", "MQTT", "Node-RED", "React"] } },
      { phase: 3, title: "AI at the Edge", duration: "Sem 5-6", topics: ["TinyML & Edge AI", "Computer Vision on Embedded Devices", "IoT Security", "Digital Twins", "Industrial IoT (IIoT)"], project: { name: "Smart Security Camera", desc: "Edge AI camera detecting intruders using TensorFlow Lite", tags: ["TF Lite", "Raspberry Pi", "Python", "MQTT"] } },
      { phase: 4, title: "Industry & Career", duration: "Sem 7-8", topics: ["IoT Architecture Design", "5G & NB-IoT", "AWS IoT Certification", "Healthcare & Agriculture IoT", "Product Prototyping"], project: { name: "Smart Agriculture System", desc: "Automated irrigation system with soil sensors and mobile app", tags: ["ESP32", "MQTT", "AWS IoT", "React Native"] } }
    ]
  },
  softwareeng: {
    title: "CSE – Software Engineering",
    icon: "⚙️",
    color: "#a3e635",
    accent: "#818cf8",
    phases: [
      { phase: 1, title: "Programming Foundations", duration: "Sem 1-2", topics: ["OOP with Java/Python", "DSA & Problem Solving", "SDLC & Agile Basics", "Version Control (Git/GitHub)", "Web Dev Fundamentals"], project: { name: "Task Manager CLI", desc: "Command-line task manager with file persistence", tags: ["Python", "OOP", "Git"] } },
      { phase: 2, title: "Software Design", duration: "Sem 3-4", topics: ["Design Patterns (GoF)", "UML & System Design", "RESTful API Development", "Testing (Unit, Integration, TDD)", "Database Design & ORM"], project: { name: "RESTful Todo API", desc: "Full REST API with auth, tests, and Swagger docs", tags: ["Node.js", "Express", "PostgreSQL", "Jest"] } },
      { phase: 3, title: "Large Scale Software", duration: "Sem 5-6", topics: ["Microservices Architecture", "DevOps & CI/CD", "Cloud Deployment", "Software Quality Assurance", "Performance Engineering"], project: { name: "E-Commerce Platform", desc: "Microservices-based shop with payment gateway integration", tags: ["React", "Node.js", "Docker", "Stripe"] } },
      { phase: 4, title: "Professional SE & Career", duration: "Sem 7-8", topics: ["System Design Interviews", "Open Source Contributions", "Agile Project Management", "Tech Lead Skills", "FAANG Interview Prep"], project: { name: "SaaS Startup MVP", desc: "Build and launch a real SaaS product with 100+ users", tags: ["React", "AWS", "PostgreSQL", "Stripe"] } }
    ]
  },
  it: {
    title: "CSE – Information Technology",
    icon: "🖥️",
    color: "#94a3b8",
    accent: "#f472b6",
    phases: [
      { phase: 1, title: "IT Essentials", duration: "Sem 1-2", topics: ["Computer Hardware & OS", "Python & Web Basics", "Networking Fundamentals", "Office 365 & IT Tools", "DSA Basics"], project: { name: "IT Helpdesk Bot", desc: "Chatbot answering common IT support questions", tags: ["Python", "Flask", "HTML/CSS"] } },
      { phase: 2, title: "Core IT Skills", duration: "Sem 3-4", topics: ["Database Administration (SQL)", "Web Development (Full Stack)", "System Administration (Linux/Windows)", "IT Security Basics", "Cloud Fundamentals (AWS)"], project: { name: "Employee Portal", desc: "Internal company portal with attendance, leave, and announcements", tags: ["React", "Node.js", "MySQL"] } },
      { phase: 3, title: "Enterprise IT", duration: "Sem 5-6", topics: ["ERP Systems (SAP Basics)", "IT Governance & ITIL", "Cybersecurity Operations", "Data Analytics & Reporting", "Mobile App Development"], project: { name: "Asset Management System", desc: "Track company IT assets, maintenance, and lifecycle", tags: ["React", "Node.js", "PostgreSQL", "Docker"] } },
      { phase: 4, title: "IT Management & Career", duration: "Sem 7-8", topics: ["Project Management (PMP/Agile)", "Business Analysis", "Cloud Migration Strategy", "IT Auditing & Compliance", "IT Consulting Skills"], project: { name: "Digital Transformation Plan", desc: "End-to-end IT modernization project for a simulated business", tags: ["AWS", "React", "PowerBI", "Terraform"] } }
    ]
  }
};

const branchList = [
  { key: "cse", label: "Computer Science & Engineering", icon: "💻" },
  { key: "ai", label: "Artificial Intelligence", icon: "🤖" },
  { key: "devsecops", label: "CSE – DevSecOps", icon: "🔐" },
  { key: "datascience", label: "CSE – Data Science", icon: "📊" },
  { key: "bigdata", label: "CSE – Big Data Analytics", icon: "🗄️" },
  { key: "aiml", label: "CSE – AI & Machine Learning", icon: "🧠" },
  { key: "blockchain", label: "CSE – Blockchain Technology", icon: "⛓️" },
  { key: "cloud", label: "CSE – Cloud Computing", icon: "☁️" },
  { key: "networking", label: "CSE – Computer Networking", icon: "🌐" },
  { key: "cybersecurity", label: "CSE – Cyber Security", icon: "🛡️" },
  { key: "gaming", label: "CSE – Gaming Technology", icon: "🎮" },
  { key: "iot", label: "CSE – Internet of Things", icon: "📡" },
  { key: "softwareeng", label: "CSE – Software Engineering", icon: "⚙️" },
  { key: "it", label: "CSE – Information Technology", icon: "🖥️" },
];

export default function CareerRoadmap() {
  const [selected, setSelected] = useState(null);
  const [activePhase, setActivePhase] = useState(0);
  const [progress, setProgress] = useState({});
  const [tab, setTab] = useState("roadmap");
  const [search, setSearch] = useState("");

  const filtered = branchList.filter(b =>
    b.label.toLowerCase().includes(search.toLowerCase())
  );

  const toggleTopic = (phaseIdx, topicIdx) => {
    const key = `${selected}-${phaseIdx}-${topicIdx}`;
    setProgress(p => ({ ...p, [key]: !p[key] }));
  };

  const getPhaseProgress = (branchKey, phaseIdx, total) => {
    let done = 0;
    for (let i = 0; i < total; i++) {
      if (progress[`${branchKey}-${phaseIdx}-${i}`]) done++;
    }
    return Math.round((done / total) * 100);
  };

  const totalProgress = (branchKey) => {
    const data = roadmapData[branchKey];
    if (!data) return 0;
    let total = 0, done = 0;
    data.phases.forEach((ph, pi) => {
      ph.topics.forEach((_, ti) => {
        total++;
        if (progress[`${branchKey}-${pi}-${ti}`]) done++;
      });
    });
    return total ? Math.round((done / total) * 100) : 0;
  };

  const branch = selected ? roadmapData[selected] : null;
  const color = branch?.color || "#38bdf8";
  const accent = branch?.accent || "#f59e0b";

  return (
    <div style={{ minHeight: "100vh", background: "#080b14", fontFamily: "'Courier New', monospace", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1e2d3d", padding: "16px 28px", display: "flex", alignItems: "center", gap: 12, background: "rgba(0,0,0,0.5)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#38bdf8", boxShadow: "0 0 8px #38bdf8", animation: "pulse 2s infinite" }} />
        <span style={{ fontSize: 13, color: "#64748b", letterSpacing: "0.18em", textTransform: "uppercase" }}>CSE Career Roadmap</span>
        {selected && (
          <button onClick={() => { setSelected(null); setActivePhase(0); setTab("roadmap"); }} style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 6, border: "1px solid #1e2d3d", background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 12, fontFamily: "'Courier New', monospace" }}>
            ← All Branches
          </button>
        )}
      </div>

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "36px 20px" }}>

        {/* Branch Selection */}
        {!selected && (
          <>
            <div style={{ marginBottom: 32, textAlign: "center" }}>
              <h1 style={{ fontSize: "clamp(22px, 4vw, 42px)", fontWeight: 900, margin: "0 0 10px", background: "linear-gradient(135deg, #38bdf8, #a78bfa, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                CSE Branch Roadmaps
              </h1>
              <p style={{ color: "#475569", fontSize: 14, margin: 0 }}>Select a branch to view your 4-year personalized learning roadmap</p>
            </div>

            <input
              placeholder="🔍  Search branch..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", padding: "12px 16px", borderRadius: 8, border: "1px solid #1e2d3d", background: "#0d1626", color: "#e2e8f0", fontSize: 14, marginBottom: 24, outline: "none", fontFamily: "'Courier New', monospace", boxSizing: "border-box" }}
            />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
              {filtered.map(b => {
                const data = roadmapData[b.key];
                const prog = totalProgress(b.key);
                return (
                  <div key={b.key} onClick={() => { setSelected(b.key); setActivePhase(0); setTab("roadmap"); }} style={{ padding: "18px 20px", borderRadius: 10, border: `1px solid ${prog > 0 ? data.color + "40" : "#1e2d3d"}`, background: prog > 0 ? `${data.color}08` : "rgba(255,255,255,0.01)", cursor: "pointer", transition: "all 0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ fontSize: 24 }}>{b.icon}</span>
                      {prog > 0 && <span style={{ fontSize: 11, color: data.color, fontWeight: 700 }}>{prog}%</span>}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: "#e2e8f0" }}>{b.label}</div>
                    <div style={{ fontSize: 12, color: "#475569", marginBottom: prog > 0 ? 10 : 0 }}>4 Years · B.Tech</div>
                    {prog > 0 && (
                      <div style={{ height: 3, background: "#1e2d3d", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", background: data.color, width: `${prog}%`, transition: "width 0.4s" }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Roadmap View */}
        {selected && branch && (
          <>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.15em", marginBottom: 4 }}>B.TECH · 4 YEARS</div>
              <h2 style={{ fontSize: 26, fontWeight: 900, margin: "0 0 16px", color }}>{branch.icon} {branch.title}</h2>
              <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.12em", marginBottom: 6 }}>OVERALL PROGRESS · {totalProgress(selected)}%</div>
              <div style={{ height: 5, background: "#1e2d3d", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", background: `linear-gradient(90deg, ${color}, ${accent})`, width: `${totalProgress(selected)}%`, transition: "width 0.5s", boxShadow: `0 0 6px ${color}66` }} />
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", borderBottom: "1px solid #1e2d3d", marginBottom: 28 }}>
              {["roadmap", "projects"].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{ padding: "10px 18px", background: "transparent", border: "none", borderBottom: tab === t ? `2px solid ${color}` : "2px solid transparent", color: tab === t ? color : "#475569", cursor: "pointer", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'Courier New', monospace", marginBottom: -1 }}>
                  {t === "roadmap" ? "📍 Roadmap" : "🚀 Projects"}
                </button>
              ))}
            </div>

            {tab === "roadmap" && (
              <>
                {/* Phase selector */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
                  {branch.phases.map((ph, i) => (
                    <button key={i} onClick={() => setActivePhase(i)} style={{ padding: "8px 14px", borderRadius: 6, border: `1px solid ${activePhase === i ? color : "#1e2d3d"}`, background: activePhase === i ? `${color}18` : "transparent", color: activePhase === i ? color : "#64748b", cursor: "pointer", fontSize: 12, fontFamily: "'Courier New', monospace" }}>
                      Phase {ph.phase}
                    </button>
                  ))}
                </div>

                {branch.phases.map((ph, pi) => pi === activePhase && (
                  <div key={pi}>
                    <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${color}30`, borderRadius: 12, padding: 24, marginBottom: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18, flexWrap: "wrap", gap: 8 }}>
                        <div>
                          <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.15em", marginBottom: 4 }}>PHASE {ph.phase} · {ph.duration}</div>
                          <h3 style={{ fontSize: 20, fontWeight: 800, margin: 0, color }}>{ph.title}</h3>
                        </div>
                        <span style={{ fontSize: 20, fontWeight: 900, color }}>{getPhaseProgress(selected, pi, ph.topics.length)}%</span>
                      </div>

                      <div style={{ height: 3, background: "#1e2d3d", borderRadius: 2, marginBottom: 20, overflow: "hidden" }}>
                        <div style={{ height: "100%", background: color, width: `${getPhaseProgress(selected, pi, ph.topics.length)}%`, transition: "width 0.4s" }} />
                      </div>

                      <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.15em", marginBottom: 12 }}>TOPICS</div>
                      {ph.topics.map((topic, ti) => {
                        const done = progress[`${selected}-${pi}-${ti}`];
                        return (
                          <div key={ti} onClick={() => toggleTopic(pi, ti)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 6, border: `1px solid ${done ? color + "40" : "#1e2d3d"}`, background: done ? `${color}10` : "transparent", cursor: "pointer", marginBottom: 8, transition: "all 0.2s" }}>
                            <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${done ? color : "#334155"}`, background: done ? color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#080b14", flexShrink: 0, transition: "all 0.2s", fontWeight: 800 }}>
                              {done && "✓"}
                            </div>
                            <span style={{ color: done ? color : "#94a3b8", fontSize: 14, textDecoration: done ? "line-through" : "none", opacity: done ? 0.7 : 1 }}>{topic}</span>
                          </div>
                        );
                      })}

                      <div style={{ marginTop: 20, padding: 16, borderRadius: 8, background: `${accent}10`, border: `1px solid ${accent}30` }}>
                        <div style={{ fontSize: 11, color: accent, letterSpacing: "0.15em", marginBottom: 8 }}>🚀 PHASE PROJECT</div>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{ph.project.name}</div>
                        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 10 }}>{ph.project.desc}</div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {ph.project.tags.map(t => <span key={t} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}>{t}</span>)}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <button onClick={() => setActivePhase(Math.max(0, pi - 1))} disabled={pi === 0} style={{ padding: "9px 18px", borderRadius: 6, border: "1px solid #1e2d3d", background: "transparent", color: pi === 0 ? "#1e2d3d" : "#64748b", cursor: pi === 0 ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "'Courier New', monospace" }}>← Prev</button>
                      <button onClick={() => setActivePhase(Math.min(branch.phases.length - 1, pi + 1))} disabled={pi === branch.phases.length - 1} style={{ padding: "9px 18px", borderRadius: 6, border: `1px solid ${color}`, background: `${color}15`, color: pi === branch.phases.length - 1 ? "#1e2d3d" : color, cursor: pi === branch.phases.length - 1 ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "'Courier New', monospace" }}>Next →</button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {tab === "projects" && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                {branch.phases.map((ph, pi) => (
                  <div key={pi} style={{ padding: "18px", borderRadius: 10, border: "1px solid #1e2d3d", background: "rgba(255,255,255,0.01)" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 6 }}>Phase {ph.phase} · {ph.title}</div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#e2e8f0", marginBottom: 6 }}>{ph.project.name}</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginBottom: 10, lineHeight: 1.5 }}>{ph.project.desc}</div>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {ph.project.tags.map(t => <span key={t} style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3, background: `${color}15`, color, border: `1px solid ${color}30` }}>{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
}