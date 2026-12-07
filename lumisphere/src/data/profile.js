// Single source of truth for every personal detail shown on the site.
// Portfolio sections, the résumé, the terminal, Lumi AI and the desk props all read from here,
// so an update in this file propagates everywhere.

export const profile = {
    name: "S. Varun Vaibhav",
    shortName: "Varun",
    initials: "VV",
    role: "AI & Data Analytics Engineer",
    tagline: "I build data pipelines, ML systems, and full-stack products.",
    headline: "I turn manual, repetitive work into systems that run on their own.",
    summary:
        "I am a 3rd-year B.Tech CSE (AI & Data Analytics) student at SRIHER, Chennai. At L&T Construction, I delivered a document-extraction pipeline that reduced a 3–4 day manual process to about 15 minutes per run. I prefer building working systems that serve real users over prototypes that never leave a notebook.",
    philosophy: "Build working systems rather than notebook prototypes, and solve real problems rather than hypothetical ones.",
    location: "Chennai, Tamil Nadu, India",
    timezone: "IST (UTC+5:30)",
    email: "Umasubramanian81@gmail.com",
    availability: "Open to roles and internships in data analytics, data engineering and applied artificial intelligence",
    brand: "The Flight Tech Labs",
    portfolio: "https://lumisphere-nine.vercel.app",
    languages: ["English", "German (A2 → B2)"],
};

export const socials = [
    { id: "github", label: "GitHub", handle: "theflighttechofficial", url: "https://github.com/theflighttechofficial" },
    { id: "linkedin", label: "LinkedIn", handle: "varun-vaibhav-s", url: "https://linkedin.com/in/varun-vaibhav-s-11b69a2ba" },
    { id: "kaggle", label: "Kaggle", handle: "theflighttechofficial", url: "https://kaggle.com/theflighttechofficial" },
    { id: "hackerrank", label: "HackerRank", handle: "umasubramanian81", url: "https://hackerrank.com/profile/umasubramanian81" },
    { id: "hashnode", label: "Blog", handle: "theflighttechlabs", url: "https://theflighttechlabs.hashnode.dev" },
    { id: "labs", label: "Flight Tech Labs", handle: "theflighttechlabs", url: "https://theflighttechlabs.vercel.app" },
    { id: "instagram", label: "Instagram", handle: "varunwashere__", url: "https://www.instagram.com/varunwashere__/" },
];

export const education = {
    degree: "B.Tech, Computer Science & Engineering (AI & Data Analytics)",
    school: "Sri Ramachandra Institute of Higher Education and Research (SRIHER)",
    schoolShort: "SRIHER, Chennai",
    period: "2024 – 2028",
    cgpa: 7.8,
    cgpaNote: "Improved every semester, up from 6.86 in the first year",
    honours: ["Data Analytics", "Machine Learning", "DBMS", "Advanced C++", "Linux"],
    honoursLabel: "O grades in lab courses",
};

export const impactStats = [
    { value: "3–4 days → 15 min", label: "Tender specification extraction at L&T, per run" },
    { value: "$22 → $2", label: "LLM cost per document run (~91% lower)" },
    { value: "1,200+", label: "Pages processed per run in production" },
    { value: "0.648", label: "mAP50 on RDD2022 with Road-AI" },
];

export const experience = [
    {
        id: "lnt",
        role: "Data Analyst Intern",
        company: "Larsen & Toubro (L&T) Construction",
        team: "Data Analytics Department",
        period: "May 2026 – Jul 2026",
        location: "Chennai · On-site",
        summary:
            "Built two production tools that converted multi-day manual document work into automated pipelines; both remain in use within the department.",
        points: [
            "Built a hybrid RAG pipeline (FAISS and BM25 merged with Reciprocal Rank Fusion) that extracts structured specifications from 1,200+ page tender PDFs into Excel workbooks.",
            "Used GPT-4o for extraction and GPT-4o-mini for verification; parallel processing with ThreadPoolExecutor reduced a 3–4 day manual process to about 15 minutes per run.",
            "Reduced the cost per run from about $22 to $2 through offline SentenceTransformer embeddings, layered caching and rule-based skipping of checks.",
            "Built Scan2Sheet, a Tesseract OCR tool that extracts feeder and panel schedules from AutoCAD single-line diagram PDFs without an embedded text layer.",
        ],
        metrics: ["1,200+ pages / run", "~15 min / run", "$22 → $2 / run", "2 tools in production"],
        stack: ["Python", "FAISS", "BM25", "RRF", "GPT-4o", "SentenceTransformers", "Tesseract", "OpenCV", "openpyxl"],
        credential: "Experience letter. The source code is confidential to L&T; the public repositories contain documentation only.",
    },
    {
        id: "neoshaan",
        role: "Web Design & Development Intern",
        company: "Neoshaan Technologies (OPC) Pvt. Ltd.",
        team: "Web",
        period: "Jun 2025 – Aug 2025",
        location: "Remote",
        summary: "Rebuilt the company website and its lead-capture backend, and resolved mobile layout issues across client sites.",
        points: [
            "Rebuilt the company website in React, Vite and Tailwind CSS, covering the home, services, course catalog, course detail, careers and contact pages.",
            "Built the contact and job-application backend with Node.js and Nodemailer, replacing a manual inbox workflow.",
            "Resolved mobile layout problems across three client sites and conducted a UX audit that logged 20+ defects.",
        ],
        metrics: ["3 client sites", "Full site rebuild", "Form backend"],
        stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Nodemailer"],
        credential: "Experience certificate.",
        link: "https://github.com/theflighttechofficial/Neoshaan_Technologies",
    },
];

export const leadership = [
    {
        title: "Team Lead · Smart India Hackathon 2026",
        detail: "Led a 6-person team on NAVIK (SIH26037, MathWorks), an adaptive path-planning system for autonomous vehicles on unstructured Indian roads. The team was selected for the national round.",
    },
    {
        title: "Overleaf / LaTeX Seminar",
        detail: "Conducted a seminar for junior students on writing and formatting research papers in LaTeX.",
    },
    {
        title: "The Flight Tech Labs",
        detail: "I run it as my own product brand, with a products site, a Hashnode blog and a Microsoft Store publisher account.",
    },
];

// category: ai | data | product | experience
// status: production | live | research | hackathon | building | archived
export const projects = [
    {
        id: "lnt-rag",
        title: "L&T Tender Spec Extractor",
        tagline: "A hybrid RAG pipeline that converts 1,200-page tender PDFs into Excel workbooks in minutes.",
        category: "ai",
        status: "production",
        year: 2026,
        featured: true,
        description:
            "A production document-intelligence pipeline built for the Data Analytics department of L&T Construction. Dense FAISS retrieval and sparse BM25 retrieval are combined with Reciprocal Rank Fusion; GPT-4o performs the extraction, GPT-4o-mini verifies it, and the results are written to a structured workbook.",
        highlights: [
            "Hybrid retrieval: FAISS and BM25 merged with Reciprocal Rank Fusion",
            "Two-model loop: GPT-4o extraction, GPT-4o-mini verification",
            "Parallel page processing with ThreadPoolExecutor",
            "Offline embeddings, caching and rule-based skipping reduce cost by ~91%",
        ],
        metrics: ["3–4 days → ~15 min", "$22 → $2 / run", "1,200+ pages"],
        stack: ["Python", "FAISS", "BM25", "GPT-4o", "SentenceTransformers", "openpyxl"],
        links: { repo: "https://github.com/theflighttechofficial/Automated-PDF-to-excel-data-extraction", article: "https://theflighttechlabs.hashnode.dev" },
        note: "The source code is confidential to L&T; the repository contains documentation only.",
        snippet: "rag",
    },
    {
        id: "trustpulse",
        title: "TrustPulse AI",
        tagline: "Real-time, network-aware fraud scoring for instant payments on IBM LinuxONE.",
        category: "ai",
        status: "hackathon",
        year: 2026,
        featured: true,
        description:
            "I built TrustPulse AI independently for our registered team, Project HailMary, as an entry for the IBM Z Datathon 2026 (17–18 Oct 2026; theme: Real-Time AI for Critical Decisions). It detects money laundering and mule accounts in instant payments: every payment is scored as it arrives, using network-aware features (fan-in/fan-out, pass-through ratios, account age and gaps) on IBM's AML HI-Small dataset (5.08M transactions) with a strict time-based split, and the system returns APPROVE, VERIFY or REVIEW with a reason an analyst can read. It was built and run entirely on an IBM LinuxONE (s390x, IBM z17 / Telum II) VM.",
        highlights: [
            "PR-AUC of 0.525 with network features versus 0.064 with payment-only features",
            "Detects 79% of laundering at a 2.5% alert volume",
            "Streaming feature computation over 5.08M transactions in 13.5 s",
            "NumPy-only streaming engine (trees exported to flat arrays): p50 0.256 ms / p99 0.395 ms per payment, 3,456 payments/s, 100% decision parity with the notebook",
            "Benchmarked IBM Snap ML on the Telum II NNPA accelerator: the CPU path was faster in all 36 tested configurations, so the design uses the CPU",
            "Engine state and model encrypted at rest with CPACF-based AES-256-GCM",
            "Flask live console with a REST scoring endpoint, containerized with Podman",
            "Delivered with a 15-slide pitch deck, a 3-minute demo video and a complete README",
        ],
        metrics: ["PR-AUC 0.525 vs 0.064", "0.256 ms p50", "79% caught at 2.5% alerts"],
        stack: ["Python", "scikit-learn", "NumPy", "Flask", "Snap ML", "Podman", "IBM LinuxONE", "zDNN"],
        links: { repo: "https://github.com/theflighttechofficial/TrustPulse-AI", video: "https://youtu.be/pyycgKfJAe8" },
    },
    {
        id: "navik",
        title: "NAVIK SIL Simulator",
        tagline: "Autonomous-vehicle path planning for unstructured, lane-free Indian roads.",
        category: "experience",
        status: "hackathon",
        year: 2026,
        featured: true,
        description:
            "NAVIK was our entry for Smart India Hackathon 2026 (SIH26037, MathWorks, Smart Vehicles) and was selected for the national round. I led the 6-person team, DocFlow Systems, as full-stack and ML architect. NAVIK stands for Navigation via Adaptive Vision, Inference & Kinodynamics. It is a web-based Software-in-the-Loop simulator with a physics engine, a trajectory planner, a spatial risk-field heat map, traffic agents (livestock, auto-rickshaws, wrong-way traffic, potholes and monsoon friction), a telemetry HUD, three camera views, six scenarios and Gemini-based reasoning.",
        highlights: [
            "Friction-aware braking from dry asphalt (μ 0.85) to slick monsoon roads (μ 0.35)",
            "Time-to-collision radar with automatic emergency braking under 2 s",
            "Potential-field risk map driving evasive path synthesis",
            "Planning mathematics validated in a Python prototype before moving to MATLAB/Simulink",
            "Python prototype: continuous adaptive risk field R(x,y,t), lane-free goal selection with a Hybrid A* planner and an independent kinodynamic safety shield",
            "Closed-loop simulation over the 5 SIH-mandated scenarios, compared against Frenet sampling, potential-field and binary A* baselines, with an ablation over 6 component toggles",
        ],
        metrics: ["SIH 2026 · national round", "6 scenarios", "Team lead"],
        stack: ["JavaScript", "HTML5 Canvas", "SVG", "Web Audio", "Gemini API", "Python", "MATLAB"],
        links: {
            live: "https://navik-simulator.vercel.app/",
            repo: "https://github.com/theflighttechofficial/NAVIK-Simulator",
            extra: { label: "Planning prototype", url: "https://github.com/theflighttechofficial/SIH-2026-Navik-autonomous-Roads" },
        },
    },
    {
        id: "road-ai",
        title: "Road-AI",
        tagline: "From dashcam or drone footage to costed road-repair tickets.",
        category: "ai",
        status: "research",
        year: 2026,
        featured: true,
        description:
            "An end-to-end pipeline for road-damage detection that takes raw images, video or drone footage as input and produces repair tickets with QR codes. It was presented at SRIHER Research Day 2026 as \"VidMarg: Vision for Smarter Roads\" and submitted to an IIT Madras hackathon (May 2026).",
        highlights: [
            "Ensemble of YOLOv8 models including a fine-tuned road-damage model",
            "Temporal fusion across frames, with Monte Carlo Dropout to flag low-confidence detections",
            "Depth estimation from shadow gradients, with no LiDAR required",
            "Repair costs based on Tamil Nadu PWD and NHAI schedules of rates, plus PCI/IRI road metrics and budget allocation",
            "SHA-256 hash-chained repair tracking with milestone-based repair contracts",
            "Citizen gamification (points, badges, leaderboards) and multilingual text-to-speech in English, Hindi and Tamil",
            "Exports to PDF, Excel, CSV, JSON, GeoJSON, GPX and interactive HTML maps",
        ],
        metrics: ["mAP50 0.648", "−38% false positives", "RDD2022"],
        stack: ["Python", "YOLOv8", "OpenCV", "PyTorch", "SQLite", "gTTS"],
        links: { repo: "https://github.com/theflighttechofficial/RoadAi-Building-better-roads-for-India" },
        snippet: "roadai",
    },
    {
        id: "documind",
        title: "DocuMind AI",
        tagline: "Evidence-first document Q&A that cites its sources or states when it cannot answer.",
        category: "ai",
        status: "building",
        year: 2026,
        featured: true,
        description:
            "An NLP course project providing document intelligence for PDF, DOCX and TXT files. Every answer is anchored to the exact page and passage with inline citations; if the document does not contain the answer, the system abstains instead of guessing. It runs privately on local embeddings and a local LLM (stock Qwen3-4B through Ollama), having moved away from the Gemini API.",
        highlights: [
            "Semantic (FAISS), lexical (BM25) and hybrid retrieval side by side, with cross-encoder reranking",
            "Tested a QLoRA fine-tune of Qwen3-4B on an RTX 5050, then chose the stock model, served locally via Ollama",
            "In-app evaluation: Precision@K, Recall@K, MRR, Token F1, BERTScore, ROUGE",
            "NER, POS tagging, readability, keyword extraction (TF-IDF / TextRank / KeyBERT), summaries and a knowledge graph",
        ],
        metrics: ["Cited answers", "Local LLM", "Abstains when unsure"],
        stack: ["FastAPI", "React", "FAISS", "sentence-transformers", "spaCy", "Ollama", "Qwen3"],
        links: { repo: "https://github.com/theflighttechofficial/DocuMind-Hybrid-RAG-based-Doc-analyzer" },
    },
    {
        id: "paws-care",
        title: "Paws & Care Clinic",
        tagline: "Online booking and payments for my family's veterinary clinic.",
        category: "product",
        status: "live",
        year: 2026,
        featured: true,
        description:
            "A full-stack platform for my family's veterinary clinic (Deivayanai Pet Clinic, Paws & Care unit), live in production with real bookings and live payments since Sep 2026. Pet owners book payment-gated appointment slots for general checkups, dental care, vaccinations and emergencies, while doctors and administrators manage pet health records and schedules. The platform is hosted on Firebase App Hosting.",
        highlights: [
            "JWT and Google sign-in, password recovery, pet profiles and health records",
            "Razorpay payment-gated booking with Google Calendar and Meet integration",
            "Transactional email through Resend, plus doctor and administrator dashboards",
            "SEO, legal pages and accessibility built in; Playwright-generated screenshots",
            "Doctor profiles, a pet health blog, FAQ, contact and maps",
        ],
        metrics: ["Live in production", "Payments", "3 user roles"],
        stack: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Razorpay", "Resend", "Google Calendar API", "Firebase App Hosting"],
        links: { live: "https://deivayanaipetclinic.online", repo: "https://github.com/theflighttechofficial/Paws-Care-a-unit-of-deivayanai-pet-clinic" },
    },
    {
        id: "resumeforge",
        title: "ResumeForge AI",
        tagline: "Offline-first ATS resume builder, live on the Microsoft Store.",
        category: "product",
        status: "live",
        year: 2026,
        featured: true,
        description:
            "ResumeForge AI has been live on the Microsoft Store since late Oct 2026 as \"ResumeForge-AI\" (MSIX), with a v1.0.0 release on GitHub. It reads a resume the way an ATS and a recruiter would, scores it against a job description and suggests edits. Scores come from a deterministic engine, never from the LLM, and a TruthGuard checker labels every AI edit as supported, inferred or unsupported, so the tool never invents skills, jobs or metrics. By default it runs 100% on-device with Ollama (Qwen3 4B, with Qwen2.5 1.5B as a fallback). It began as a React/Express/Supabase web SaaS and became an offline-first desktop app in Oct 2026.",
        highlights: [
            "8-category transparent ATS scoring with fixes ranked by simulated score gain",
            "Local semantic evidence mapping with Qwen via Ollama; no data leaves the PC",
            "A Windows 11 app with a native look and feel: Mica, Snap Assist and a Ctrl+K command palette",
            "Local scrypt accounts, DPAPI-encrypted keys, PII redaction in online mode",
            "Optional online mode with the user's own API key from any provider, plus a self-hosted web version",
        ],
        metrics: ["Microsoft Store", "100% offline mode", "8 scoring categories"],
        stack: ["Electron", "React", "TypeScript", "SQLite", "Ollama", "MSIX"],
        links: { repo: "https://github.com/theflighttechofficial/ResumeForge-AI-WindowsApp", extra: { label: "Download hub", url: "https://theflighttechlabs.vercel.app" } },
    },
    {
        id: "trust-tab",
        title: "TableAbstain (TRUST-TAB)",
        tagline: "A benchmark that tests whether an LLM recognizes when a financial table cannot answer a question.",
        category: "data",
        status: "research",
        year: 2026,
        featured: true,
        description:
            "A benchmark for LLM abstention on tabular QA, built from FinQA. Version 3.1 contains 10,485 items from 4,727 FinQA tables in five variants (answerable, missing evidence, contradiction, absent metric and underspecified), designed to test whether a model answers or abstains. A paper is in preparation (IEEE format, with a Springer-format version), accompanied by a live React dashboard that replays runs. I built the benchmark and am one of its two human annotators.",
        highlights: [
            "10,485 items from 4,727 FinQA tables, 5 variants generated deterministically",
            "4 confidence signals: verbalized, P(True), self-consistency, evidence coverage",
            "Metrics include selective accuracy, AURC, ECE and Brier score",
            "Evaluated Qwen2.5-3B, Qwen2.5-7B and Llama-3.1-8B through Ollama on a single 8 GB GPU (150-item sample, 30 per variant)",
            "Core finding: models abstain far more often on missing evidence than on contradiction or underspecified items",
        ],
        metrics: ["Paper in preparation", "10,485 items", "3 LLMs evaluated"],
        stack: ["Python", "Ollama", "Qwen2.5", "Llama 3.1", "React"],
        links: { repo: "https://github.com/theflighttechofficial/TRUST-TAB-AI-source-validity-checker" },
    },
    {
        id: "holdingpattern",
        title: "HoldingPattern",
        tagline: "Live ADS-B analytics of Chennai airspace: holds, go-arounds, diversions and delay.",
        category: "data",
        status: "live",
        year: 2026,
        featured: true,
        description:
            "HoldingPattern reconstructs flights from open ADS-B transponder data to detect holding patterns, go-arounds and diversions around Chennai airport (MAA), measure the additional arrival time, and predict each arrival's delay with machine learning while the flight is still 100 NM out. The site is static by default and live on demand: \"Connect live\" shows real aircraft around Chennai every 5 seconds without an always-on server. It now covers holds at all 159 Indian airports in a searchable explorer, with approach charts, navaids and recorded routes.",
        highlights: [
            "Python streaming pipeline on Kafka, ClickHouse and DuckDB with a FastAPI server",
            "Replays of days in November 2026 and 6 featured incidents, with Insights and Model tabs",
            "Arrival delay measured with EUROCONTROL's ASMA method; a gradient-boosting model achieves a mean absolute error of 2.44 min on an unseen test week (15% better than the baseline)",
            "Fuel burned and CO₂ emitted while holding, estimated with OpenAP",
            "39 automated tests; deployed on Vercel with automatic deployment from GitHub",
        ],
        metrics: ["159 airports", "2.44 min MAE", "39 tests"],
        stack: ["Python", "Kafka", "ClickHouse", "DuckDB", "FastAPI", "Machine Learning"],
        links: { live: "https://holding-pattern-two.vercel.app", repo: "https://github.com/theflighttechofficial/HoldingPattern" },
        note: "Flight data is provided by adsb.lol (ODbL).",
    },
    {
        id: "scan2sheet",
        title: "Scan2Sheet",
        tagline: "OCR for AutoCAD single-line diagrams that have no text layer.",
        category: "ai",
        status: "production",
        year: 2026,
        description:
            "Built during the L&T internship, the tool rasterizes electrical single-line diagram PDFs, preprocesses them with adaptive thresholding and runs Tesseract to extract feeder and panel schedules directly into Excel.",
        highlights: ["Works on PDFs with zero embedded text", "Adaptive thresholding and iterative OCR passes", "Exports clean schedules to Excel"],
        metrics: ["In production at L&T", "Zero-text PDFs"],
        stack: ["Python", "Tesseract", "OpenCV", "PyMuPDF"],
        links: { repo: "https://github.com/theflighttechofficial/Scan2Sheet" },
        note: "The source code is confidential to L&T; the repository contains documentation only.",
        snippet: "ocr",
    },
    {
        id: "ghost-patterns",
        title: "Ghost Patterns v2",
        tagline: "A tool for separating real patterns from noise in data mining.",
        category: "data",
        status: "research",
        year: 2026,
        description:
            "A Data Mining course project titled \"Discovering Hidden Patterns in Apparently Random Data.\" k-means always returns k clusters and Apriori always finds rules, even on noise. Ghost Patterns runs the user's exact mining pipeline on structurally matched null models and calibrates real findings against them.",
        highlights: [
            "8 null models, including Curveball swap randomization and conditional permutation",
            "Pre-mining leakage detection for functional dependencies and ordering artifacts",
            "Self-validating benchmarks: FWER, FDR, power curves and minimum detectable effect",
        ],
        metrics: ["8 null models", "FDR control"],
        stack: ["Python", "pandas", "NumPy", "scikit-learn"],
        links: { repo: "https://github.com/theflighttechofficial/Ghost-Patterns" },
    },
    {
        id: "buy-or-wait",
        title: "Buy or Wait",
        tagline: "An AI financial-affordability agent with a deterministic core.",
        category: "ai",
        status: "hackathon",
        year: 2026,
        description:
            "Developed for HackerRank Orchestrate (Sep 2026), the agent forecasts a 90-day cash-flow timeline to decide whether a purchase is affordable. All arithmetic runs in deterministic code, and LLMs are used only for extraction. Groq is the primary provider with a local Ollama fallback, and messages and images are treated as untrusted input.",
        highlights: [
            "90-day balance forecasting and a safe-to-pay amount: pay now, later, in installments, partially or not at all",
            "LLMs handle extraction only; all calculations remain deterministic",
            "Recurring-payment detection; receipt images read by a local vision model",
            "Groq as the primary provider with an Ollama fallback; 21 passing tests and validation against 25 known-correct sample answers",
        ],
        metrics: ["250 requests", "21 tests"],
        stack: ["Python", "Groq", "Ollama", "pandas", "pytest"],
        links: { repo: "https://github.com/theflighttechofficial/AI-Powered-Financial-Affordability-Agent" },
    },
    {
        id: "messagemind",
        title: "MessageMind",
        tagline: "A WhatsApp notification router with three actions: notify now, digest later or mute.",
        category: "ai",
        status: "hackathon",
        year: 2026,
        description:
            "Developed for HackerRank Orchestrate (Aug 2026), MessageMind routes incoming WhatsApp messages, including text, poster images and voice notes, into one of three actions using Groq-hosted Llama 3.1.",
        highlights: [
            "Multimodal input: text, images, voice notes (Groq Whisper)",
            "75% action accuracy, 83% type accuracy on 110 messages",
            "14 post-processing rules: scam keywords, chain-forward detection, confidence calibration",
            "Uses personal context from supporting CSV files; all 110 messages processed in about 3 minutes",
        ],
        metrics: ["75% action acc.", "83% type acc."],
        stack: ["Python", "Groq", "Llama 3.1", "Whisper"],
        links: { repo: "https://github.com/theflighttechofficial/MessageMind" },
    },
    {
        id: "rigforge",
        title: "RigForge",
        tagline: "A PC hardware intelligence platform for building, simulating and benchmarking configurations in 3D.",
        category: "product",
        status: "building",
        year: 2026,
        description:
            "A PC build simulator with a real-time WebGL assembly view, Pareto price-to-performance analysis across 18 years of hardware, bottleneck analysis at 1080p–4K, thermal modelling for 45°C Indian summers and an AI Build Doctor. Prices are shown in INR with GST.",
        highlights: ["3D exploded assembly with airflow simulation", "Compatibility checking", "Pareto value matrix and head-to-head comparisons", "3-year electricity TCO by state DISCOM tariff"],
        metrics: ["Live", "WebGL", "INR pricing"],
        stack: ["React 19", "TypeScript", "Three.js", "Tailwind CSS", "Express", "Gemini API"],
        links: { live: "https://rigforge-livid.vercel.app", repo: "https://github.com/theflighttechofficial/RigForge" },
    },
    {
        id: "brahmilens",
        title: "BrahmiLens",
        tagline: "An app that reads Tamil-Brahmi stone inscriptions from photos and writes English in Tamil-Brahmi script.",
        category: "ai",
        status: "live",
        year: 2026,
        description:
            "BrahmiLens reads Tamil-Brahmi stone inscriptions from photos, transliterates and translates them, and writes English text in Tamil-Brahmi script. It is designed to be engaging for everyday users, not only scholars. The website has been live since Nov 2026, and the Android APK and iOS IPA are built with GitHub Actions. The app was formerly known as Kalmozhi.",
        highlights: [
            "Every feature, including transliteration and translation, works offline",
            "Installable web app that still works in airplane mode",
            "Optional online features when the user adds an API key",
            "Training a stricter character classifier on real datasets (Dec 2026)",
        ],
        metrics: ["Works offline", "Web + Android + iOS"],
        stack: ["Computer Vision", "PWA", "GitHub Actions", "Netlify"],
        links: { live: "https://majestic-kulfi-333267.netlify.app", repo: "https://github.com/theflighttechofficial/Bramhilens" },
    },
    {
        id: "winisland",
        title: "WinIsland",
        tagline: "An iPhone-style Dynamic Island for Windows.",
        category: "product",
        status: "building",
        year: 2026,
        description:
            "A Dynamic Island for Windows that works as a notch or a floating pill and expands or contracts with spring-physics shape morphing. It consists of two apps: the island itself and a separate Settings app. The island stays click-through until it is hovered, so it never blocks the screen, and it adapts to an auto-hide taskbar.",
        highlights: [
            "Now Playing with the song title in compact mode and an audio-reactive glow (real-time FFT)",
            "Volume and brightness HUDs; battery, Bluetooth, network and camera/mic privacy indicators",
            "File shelf, clipboard history, download alerts, system stats, weather, Focus / Pomodoro and calendar via ICS feed",
            "Per-app volume mixer, Live Captions mirroring, webcam mirror, pinned apps and swipe gestures",
        ],
        metrics: ["Windows app", ".NET 8"],
        stack: ["C#", "WPF", ".NET 8"],
        links: { repo: "https://github.com/theflighttechofficial/WinIsland-Dynamic-island-for-windows" },
    },
    {
        id: "focusbuddy",
        title: "FocusBuddy",
        tagline: "A desktop companion that walks over to distracting apps and closes them.",
        category: "product",
        status: "building",
        year: 2026,
        description:
            "An AI distraction helper for Windows: a virtual pet or character walks across the desktop, detects distracting apps and sites, and helps close them. The robot companion is complete, and the other 3D companions are being rebuilt.",
        highlights: ["Detects distracting apps and sites", "Desktop companion that helps close them"],
        metrics: ["Windows app"],
        stack: ["Windows"],
        links: { repo: "https://github.com/theflighttechofficial/FocusBuddy-AI-Companion" },
    },
    {
        id: "cooked",
        title: "cooked.",
        tagline: "An AI roast generator that draws on a user's public data from 34 platforms.",
        category: "product",
        status: "live",
        year: 2026,
        description:
            "Given a username, Cooked retrieves real public statistics from one of 34 platforms through official APIs, and an AI model then writes a roast based on those statistics. It also offers cross-platform roasts, roast battles, screenshot reading with Gemini and an offline roaster that works without any AI key.",
        highlights: [
            "34 connectors (code, compete, social, taste and games), all using official public APIs, with no logins and no scraping",
            "6 personas × 3 heat levels; head-to-head battle mode",
            "Combine up to 4 profiles or roast a screenshot; results can be saved, copied, shared or read aloud",
            "Offline fallback roaster that uses real numbers",
        ],
        metrics: ["Live", "34 platforms", "MIT licensed"],
        stack: ["TypeScript", "React", "Gemini API"],
        links: { live: "https://cooked-the-profile-roaster.vercel.app", repo: "https://github.com/theflighttechofficial/Cooked-the-profile-roaster" },
    },
    {
        id: "fridgechef",
        title: "FridgeChef AI",
        tagline: "A culinary assistant that turns a fridge photo into zero-waste recipes and hands-free cooking guidance.",
        category: "product",
        status: "building",
        year: 2026,
        description:
            "A smart fridge and culinary assistant offering an ingredient audit from a fridge photo, receipt-to-pantry scanning, zero-waste recipe generation, meal planning and voice-guided cooking, with a mobile-first design.",
        highlights: ["Vision-based ingredient audit and receipt scanning", "Zero-waste recipe engine with substitutions", "Voice-guided step-by-step cooking"],
        metrics: ["Vision AI", "Mobile-first"],
        stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Express", "Gemini API"],
        links: { repo: "https://github.com/theflighttechofficial/FridgeChef-AI" },
    },
    {
        id: "homefinder",
        title: "HomeFinder+",
        tagline: "A platform for renting, buying and selling homes across India with direct owner contact.",
        category: "product",
        status: "live",
        year: 2026,
        description:
            "A responsive real-estate platform with filters for city, budget, property type, bedrooms, furnishing, parking and amenities. Filters are stored in the URL so that searches can be shared.",
        highlights: ["Shareable URL-synced filters", "Favourites and detailed listings", "Indexed MongoDB queries", "API reference and test suite"],
        metrics: ["Live", "Shareable search"],
        stack: ["JavaScript", "Tailwind CSS", "MongoDB", "Node.js"],
        links: { live: "https://home-finder-plus-rent-buy-sell.vercel.app", repo: "https://github.com/theflighttechofficial/Home-Finder-Plus-Rent-Buy-Sell-" },
    },
    {
        id: "agriyield",
        title: "AgriYield AI",
        tagline: "Explainable crop-yield prediction from soil and weather data.",
        category: "data",
        status: "archived",
        year: 2026,
        description: "XGBoost yield prediction with SHAP explanations for every prediction, what-if analysis for fertilizer changes and downloadable PDF reports. The project is published on Kaggle.",
        highlights: ["Per-prediction SHAP explanations", "What-if fertilizer analysis", "PDF report export"],
        metrics: ["Published on Kaggle", "SHAP"],
        stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "Streamlit"],
        links: { repo: "https://github.com/theflighttechofficial/AgriYield-Ai-Pro" },
    },
    {
        id: "anchora",
        title: "Anchora",
        tagline: "A freelancer workspace combined with a startup ecosystem, about 93% complete.",
        category: "product",
        status: "building",
        year: 2026,
        description:
            "A SaaS platform that combines a freelancer project workspace with a startup ecosystem layer. It has about 60 routes, 30 database migrations and 5 user roles. AI features, including co-founder matching, investor matching, proposal generation and contract summaries, run through Supabase Edge Functions.",
        highlights: [
            "~60 routes, ~30 migrations, 34 Supabase tables with row-level security, 5 roles",
            "AI via Supabase Edge Functions and GPT-4o-mini: co-founder and investor matching, pitch analyzer, proposal generator, contract summarizer",
            "Gemini-powered multi-turn Anchora AI assistant that reads from 9 tables (floating button or Cmd/Ctrl+J)",
            "Client reviews, gamification and leaderboards, GitHub OAuth and a Startup Health Dashboard",
            "Evolved from 12 HTML prototypes into a production React app, with a 14-slide interactive pitch deck and a 62-second demo",
        ],
        metrics: ["~93% complete", "34 tables", "5 roles"],
        stack: ["React", "TypeScript", "Vite", "Zustand", "Framer Motion", "Supabase", "PostgreSQL", "GPT-4o-mini", "Gemini", "Resend"],
        links: {},
        note: "The repository is private; I can discuss the architecture on request. The project was formerly known as Anchorpoint.",
    },
    {
        id: "lumisphere",
        title: "Lumisphere",
        tagline: "This portfolio website, where a pull-chain lamp illuminates the work.",
        category: "experience",
        status: "live",
        year: 2026,
        description:
            "An interactive WebGL portfolio with a spring-physics pull-chain lamp, volumetric light shaders, a GPU particle simulation, weather and day/night cycles, and procedural Web Audio synthesis with zero audio files.",
        highlights: ["Custom GLSL volumetric light and FBM backdrop", "Procedural Web Audio with no audio assets", "Three.js hologram that morphs for each section", "Live on Vercel since 22 Jul 2026 and pinned on LinkedIn"],
        metrics: ["Live", "Zero audio files"],
        stack: ["React", "Vite", "Three.js", "GLSL", "Framer Motion", "Web Audio"],
        links: { live: "https://lumisphere-nine.vercel.app", repo: "https://github.com/theflighttechofficial/Lumisphere" },
        snippet: "hologram",
    },
    {
        id: "oru-payanam",
        title: "Oru Payanam Aayiram Kathaigal",
        tagline: "A night bus journey through Tamil culture, cinema and food.",
        category: "experience",
        status: "live",
        year: 2026,
        description:
            "A retro-futuristic, cinematic web experience inspired by Tamil Nadu's vintage TNSTC buses. Six routes cover heritage, music, cinema, literature and food, with a retro hardware UI, audio and keyboard shortcuts.",
        highlights: ["Six themed routes", "Retro hardware UI with audio", "Keyboard-driven navigation"],
        metrics: ["Live", "6 routes"],
        stack: ["React", "Node.js", "PostgreSQL"],
        links: { live: "https://oru-payanam-aayiram-kathaigal-xe6d-omega.vercel.app", repo: "https://github.com/theflighttechofficial/Oru-Payanam-Aayiram-Kathaigal" },
    },
    {
        id: "kumarikandam",
        title: "Lemuria & Kumari Kandam Explorer",
        tagline: "A research paper and web explorer tracing three histories of a continent that never sank.",
        category: "data",
        status: "research",
        year: 2026,
        description: "A companion web app to my research paper, which traces three histories of the lost-continent idea: Sclater's Lemuria, Blavatsky's theosophy and the Tamil Kumari Kandam tradition. It offers historical map exploration and a side-by-side comparison of myth against oceanographic evidence.",
        highlights: ["Research paper: Sclater, Blavatsky and Kumari Kandam", "Interactive historical maps", "Myth compared with oceanographic evidence"],
        metrics: ["Research paper", "Live explorer"],
        stack: ["TypeScript", "React"],
        links: { live: "https://kumarikandam-the-lost-mythology.vercel.app", repo: "https://github.com/theflighttechofficial/Kumarikandam-the-lost-mythology" },
    },
    {
        id: "skoda",
        title: "Škoda & VW Group India Showcase",
        tagline: "A buyer's guide across nine group brands, created out of an appreciation for German engineering.",
        category: "experience",
        status: "live",
        year: 2026,
        description: "A single-page buyer's guide with dynamic brand themes, powertrain analytics, a variant matrix, a 360° colour visualizer, a configurator, an engine-sound gallery and an in-depth crash-safety section.",
        highlights: ["360° colour visualizer and configurator", "Powertrain analytics and variant matrix"],
        metrics: ["Live", "9 brands"],
        stack: ["TypeScript", "React"],
        links: { live: "https://skoda-auto-volkswagen-india-pvt-ltd.vercel.app", repo: "https://github.com/theflighttechofficial/Skoda-Auto-Volkswagen-India-Pvt-Ltd" },
        note: "An independent fan project, not affiliated with Škoda or Volkswagen.",
    },
    {
        id: "wedding",
        title: "The Wedding Company",
        tagline: "A scroll-driven wedding invitation with a warm, familiar feel.",
        category: "experience",
        status: "archived",
        year: 2026,
        description: "The invitation features five-layer parallax, canvas particle systems, a synthesized Web Audio temple bell, RSVP via WhatsApp or email and a downloadable .ics calendar file, all without a backend.",
        highlights: ["5-layer parallax", "Synthesized temple bell", "RSVP + .ics export"],
        metrics: ["No backend"],
        stack: ["React 19", "Vite", "Framer Motion"],
        links: { repo: "https://github.com/theflighttechofficial/The-Wedding-Company" },
    },
    {
        id: "invisible-cloak",
        title: "Invisible Cloak",
        tagline: "A real-time OpenCV invisibility effect running at ~30 fps.",
        category: "ai",
        status: "archived",
        year: 2026,
        description: "HSV colour segmentation replaces a chosen cloak colour with a captured background frame in real time.",
        highlights: ["HSV segmentation and morphology", "~30 fps on a laptop webcam"],
        metrics: ["~30 fps"],
        stack: ["Python", "OpenCV", "NumPy"],
        links: { repo: "https://github.com/theflighttechofficial/Invisible-cloak" },
    },
    {
        id: "titanic",
        title: "Titanic Survival Model",
        tagline: "A rigorous approach to the classic Kaggle benchmark.",
        category: "data",
        status: "archived",
        year: 2026,
        description: "Feature engineering (titles, family size) and Random Forest classification for the Kaggle Titanic benchmark.",
        highlights: ["Title and family-size features", "78.71% Kaggle score"],
        metrics: ["78.71%"],
        stack: ["Python", "pandas", "scikit-learn"],
        links: { repo: "https://github.com/theflighttechofficial/Titanic-ML-Project", extra: { label: "Kaggle", url: "https://kaggle.com/theflighttechofficial" } },
    },
];

export const projectCategories = [
    { id: "all", label: "All" },
    { id: "ai", label: "AI & ML" },
    { id: "data", label: "Data & Research" },
    { id: "product", label: "Products" },
    { id: "experience", label: "Interactive" },
];

export const projectStatus = {
    production: { label: "In production", tone: "emerald" },
    live: { label: "Live", tone: "emerald" },
    research: { label: "Research", tone: "violet" },
    hackathon: { label: "Hackathon", tone: "sky" },
    building: { label: "In development", tone: "amber" },
    archived: { label: "Completed", tone: "zinc" },
};

export const skillGroups = [
    { id: "languages", label: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript", "C", "C++", "Java"], core: ["Python", "SQL", "TypeScript"] },
    { id: "ml", label: "Data & ML", items: ["pandas", "NumPy", "scikit-learn", "XGBoost", "LightGBM", "SHAP", "PyMuPDF", "openpyxl", "Jupyter"], core: ["pandas", "scikit-learn", "XGBoost"] },
    { id: "llm", label: "NLP & LLMs", items: ["RAG", "FAISS", "BM25", "Reciprocal Rank Fusion", "SentenceTransformers", "QLoRA fine-tuning", "GPT-4o", "Gemini", "Groq", "Ollama"], core: ["RAG", "FAISS", "Ollama"] },
    { id: "cv", label: "Computer Vision & OCR", items: ["YOLOv8", "OpenCV", "Tesseract OCR"], core: ["YOLOv8", "OpenCV"] },
    { id: "frontend", label: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Zustand", "Framer Motion", "Three.js", "WebGL / GLSL"], core: ["React", "Tailwind CSS"] },
    { id: "backend", label: "Backend & Data Stores", items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MySQL", "MongoDB", "Supabase", "SQLite", "Firebase"], core: ["FastAPI", "PostgreSQL"] },
    { id: "tools", label: "Services & Tools", items: ["Git", "GitHub", "Linux", "Vercel", "Electron", "Razorpay", "Resend", "Google Calendar API", "Overleaf / LaTeX"], core: ["Git", "Linux"] },
    { id: "projects", label: "Also Used in Projects", items: ["Kafka", "ClickHouse", "DuckDB", "Flask", "Podman", "IBM LinuxONE", "IBM Snap ML", "MSIX", "C# / WPF / .NET 8", "GitHub Actions", "Netlify"], core: ["Kafka", "DuckDB"] },
];

export const certifications = [
    { title: "Machine Learning Specialization", issuer: "Stanford University & DeepLearning.AI", date: "Jul 2026", platform: "Coursera" },
    { title: "Google Data Analytics Professional Certificate", issuer: "Google", date: "Aug 2026", platform: "Coursera" },
    { title: "Google Prompting Essentials Specialization", issuer: "Google", date: "Jul 2026", platform: "Coursera" },
    { title: "SQL Gold · SQL Intermediate · Python Gold · Python Basic", issuer: "HackerRank", date: "Jul 2026", platform: "HackerRank" },
    { title: "Getting Started with Cisco Packet Tracer", issuer: "Cisco Networking Academy", date: "Aug 2026", platform: "Cisco" },
    { title: "Creation of ML Models (Build 2026)", issuer: "Microsoft Learn", date: "Jan 2026", platform: "Microsoft" },
    { title: "Python 101 for Data Science", issuer: "IBM / Cognitive Class", date: "Dec 2025", platform: "IBM" },
    { title: "IBM Z Day 2025: AI & Data, Z Skills, Modernization, Security", issuer: "IBM", date: "Dec 2025", platform: "IBM" },
];

export const achievements = [
    { title: "Smart India Hackathon 2026 — National Round", org: "SIH26037 · MathWorks", date: "Sep 2026", detail: "Team lead for NAVIK, an autonomous path-planning system for Indian roads.", kind: "hackathon" },
    { title: "IBM Z Datathon 2026", org: "IBM · via Hack2Skill · Team Project HailMary", date: "Oct 2026", detail: "Participant (17–18 Oct). Built TrustPulse AI independently: sub-millisecond fraud scoring on LinuxONE and Telum II.", kind: "hackathon" },
    { title: "HackerRank Orchestrate", org: "HackerRank · Aug & Sep 2026", date: "2026", detail: "Built MessageMind (75% action / 83% type accuracy) and the Buy or Wait affordability agent.", kind: "hackathon" },
    { title: "SRIHER Research Day 2026", org: "SRIHER", date: "2026", detail: "Presented Road-AI as \"VidMarg: Vision for Smarter Roads\", a YOLOv8 ensemble with depth-from-shadow estimation and repair costing. The project was also submitted to an IIT Madras hackathon (May 2026).", kind: "research" },
    { title: "Kaggle Competitions", org: "Kaggle", date: "2026", detail: "ROGII Wellbore Geology Prediction (LightGBM): public RMSE of 136.002. NeuroGolf Championship (ARC-AGI, ONNX): 22/400 correct, with an estimated score of about 7,420. Titanic: 78.71%. Published AgriYield AI.", kind: "data" },
    { title: "SRIHER Innovation Day 2026", org: "SRIHER", date: "2026", detail: "Showcased cybercrime-prevention and active-monitoring software.", kind: "research" },
    { title: "Tech Expo 2025", org: "Tech Expo", date: "2025", detail: "Poster presentation on AI projects.", kind: "research" },
];

export const research = [
    {
        title: "Three Histories of a Continent That Never Sank",
        venue: "Research paper · with interactive explorer",
        detail: "Traces the lost-continent idea through Sclater's Lemuria, Blavatsky's theosophy and the Tamil Kumari Kandam tradition, set against oceanographic evidence.",
        link: "https://kumarikandam-the-lost-mythology.vercel.app",
    },
    {
        title: "TableAbstain (TRUST-TAB): When Should an LLM Refuse to Read a Table?",
        venue: "In preparation · IEEE and Springer formats · publication opportunity: ICIICS 2027",
        detail: "Abstention benchmark for tabular QA built from FinQA: 10,485 items from 4,727 tables in 5 variants, 4 confidence signals, evaluated on Qwen2.5-3B, Qwen2.5-7B and Llama-3.1-8B. Models abstain far more on missing evidence than on contradiction or underspecified items.",
        link: "https://github.com/theflighttechofficial/TRUST-TAB-AI-source-validity-checker",
    },
];

export const writing = [
    {
        title: "How I Automated 3–4 Days of Manual Work at L&T Construction Using Python",
        venue: "Hashnode",
        url: "https://theflighttechlabs.hashnode.dev",
        note: "1,300+ impressions in the first week",
    },
];

export const nowBuilding = [
    { title: "HoldingPattern", detail: "Adding features to the live Chennai airspace analytics platform." },
    { title: "TableAbstain paper", detail: "Documenting the results of the abstention benchmark." },
    { title: "BrahmiLens", detail: "Training a stricter Tamil-Brahmi character classifier on real datasets." },
    { title: "Anchora", detail: "Completing the remaining ~7% of the freelancer and startup SaaS platform." },
    { title: "RagaLens", detail: "A tool that identifies the Carnatic raga of a film song and generates a track in the same raga." },
    { title: "CascadeGuard AI", detail: "A Tech Expo team project that predicts chains of urban failures, with a what-if prevention simulator." },
    { title: "FocusBuddy", detail: "A Windows companion that detects distracting apps and sites; the robot companion is complete and the remaining 3D companions are being rebuilt." },
];

// status: done | now | next
export const journey = [
    { date: "2024", title: "Started B.Tech CSE (AI & Data Analytics)", detail: "SRIHER, Chennai.", status: "done" },
    { date: "Jun – Aug 2025", title: "Web Design & Development Intern", detail: "Neoshaan Technologies: rebuilt the company website and its form backend.", status: "done" },
    { date: "2025", title: "Tech Expo 2025", detail: "Poster presentation on AI projects.", status: "done" },
    { date: "Dec 2025 – Jan 2026", title: "IBM and Microsoft certifications", detail: "IBM Python 101, IBM Z Day and Microsoft Build ML models.", status: "done" },
    { date: "Jan – Jun 2026", title: "Road-AI at SRIHER Research Day", detail: "Presented as VidMarg and submitted to an IIT Madras hackathon (May); also showcased cybercrime-prevention software at SRIHER Innovation Day.", status: "done" },
    { date: "May – Jul 2026", title: "Data Analyst Intern at L&T Construction", detail: "Delivered the tender specification extractor and Scan2Sheet to production.", status: "done" },
    { date: "Jul 2026", title: "Lumisphere launched", detail: "This portfolio went live on Vercel on 22 Jul, alongside my first Hashnode post.", status: "done" },
    { date: "Jul – Aug 2026", title: "Stanford ML, Google Data Analytics and HackerRank Gold", detail: "Also completed Google Prompting Essentials and Cisco Packet Tracer.", status: "done" },
    { date: "Aug – Oct 2026", title: "Hackathons", detail: "HackerRank Orchestrate (×2), SIH 2026 (selected, as team lead) and the IBM Z Datathon.", status: "done" },
    { date: "Sep 2026", title: "Paws & Care fully operational", detail: "Real bookings and live payments for my family's veterinary clinic.", status: "done" },
    { date: "Oct 2026", title: "ResumeForge AI on the Microsoft Store", detail: "Alongside the launch of The Flight Tech Labs products site.", status: "done" },
    { date: "Nov 2026", title: "BrahmiLens, WinIsland & TableAbstain v3.1", detail: "Launched the BrahmiLens website, built WinIsland, and completed benchmark v3.1 and its evaluations.", status: "done" },
    { date: "Dec 2026", title: "HoldingPattern", detail: "Built and deployed live analytics for Chennai airspace.", status: "done" },
    { date: "Now", title: "Building and writing", detail: "HoldingPattern, BrahmiLens, RagaLens and the TableAbstain paper; learning German (A2 → B2).", status: "now" },
    { date: "2027", title: "Second internship & GRE / IELTS", detail: "Seeking an internship in data or applied AI.", status: "next" },
    { date: "Nov 2027", title: "ICIICS 2027", detail: "Publication opportunity for the TableAbstain paper.", status: "next" },
    { date: "May 2028", title: "Graduation from SRIHER", detail: "Followed by a year in industry as a data analyst or data engineer.", status: "next" },
    { date: "Fall 2029", title: "MS in Computer Science / Data Science", detail: "Target: Arizona State University.", status: "next" },
];

export const goals = {
    shortTerm: "A 2027 internship in data analytics, data engineering or applied artificial intelligence.",
    longTerm: "An MS in Computer Science / Data Science, targeting Arizona State University for Fall 2029.",
};

// Illustrative sketches only — simplified re-creations, never the confidential production source.
export const codeSnippets = {
    rag: {
        title: "Hybrid retrieval with Reciprocal Rank Fusion",
        lang: "Python",
        code: `def hybrid_retrieve(query: str, k: int = 5) -> list[Chunk]:
    # Dense: semantic neighbours from FAISS
    q_vec = encoder.encode([query], normalize_embeddings=True)
    _, dense_ids = faiss_index.search(q_vec, k * 4)

    # Sparse: exact spec terms ("IP65", "11 kV") from BM25
    bm25_scores = bm25.get_scores(tokenize(query))
    sparse_ids = np.argsort(bm25_scores)[::-1][: k * 4]

    # Reciprocal Rank Fusion — rank-based, so no score calibration needed
    fused = defaultdict(float)
    for ranking in (dense_ids[0], sparse_ids):
        for rank, idx in enumerate(ranking):
            fused[idx] += 1.0 / (60 + rank)

    top = sorted(fused, key=fused.get, reverse=True)[:k]
    return [chunks[i] for i in top]`,
    },
    ocr: {
        title: "Preprocessing zero-text SLD scans for OCR",
        lang: "Python",
        code: `def extract_schedule(page_img: np.ndarray) -> list[dict]:
    gray = cv2.cvtColor(page_img, cv2.COLOR_BGR2GRAY)
    # Drawings have uneven toner — adaptive beats a global threshold
    binary = cv2.adaptiveThreshold(
        gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 31, 9
    )
    data = pytesseract.image_to_data(
        binary, config="--psm 6", output_type=Output.DICT
    )
    rows = group_tokens_into_rows(data, y_tolerance=8)
    return [parse_feeder_row(r) for r in rows if looks_like_feeder(r)]`,
    },
    roadai: {
        title: "Road-AI: ensemble detection with uncertainty",
        lang: "Python",
        code: `def detect(frame, models, mc_passes=5, conf_floor=0.35):
    preds = []
    for m in models:                      # YOLOv8 ensemble
        for _ in range(mc_passes):        # Monte Carlo Dropout passes
            preds.extend(m(frame, augment=True)[0].boxes)

    boxes = weighted_box_fusion(preds, iou_thr=0.55)
    for b in boxes:
        b.uncertain = b.std_conf > 0.12   # flag for human review
    return [b for b in boxes if b.conf >= conf_floor]`,
    },
    hologram: {
        title: "Lumisphere: morphing the hologram per section",
        lang: "JavaScript · Three.js",
        code: `useFrame((_, delta) => {
  const target = shapes[activeSection];
  const pos = points.current.geometry.attributes.position.array;

  for (let i = 0; i < pos.length; i++) {
    pos[i] += (target[i] - pos[i]) * 0.08;   // ease toward next topology
  }
  points.current.geometry.attributes.position.needsUpdate = true;
  points.current.rotation.y += delta * speed;
});`,
    },
};

export const featuredProjects = projects.filter((p) => p.featured);

export const findProject = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return null;
    return (
        projects.find((p) => p.id === q) ||
        projects.find((p) => p.title.toLowerCase().includes(q)) ||
        projects.find((p) => q.includes(p.id.replace(/-/g, " ")) || q.includes(p.title.toLowerCase().split(" ")[0])) ||
        null
    );
};

export const plainTextResume = () => {
    const line = (s = "") => s + "\n";
    let out = "";
    out += line(profile.name.toUpperCase());
    out += line(`${profile.role} · ${profile.location}`);
    out += line(`${profile.email} · ${socials.find((s) => s.id === "linkedin").url} · ${socials.find((s) => s.id === "github").url}`);
    out += line();
    out += line("SUMMARY");
    out += line(profile.summary);
    out += line();
    out += line("EXPERIENCE");
    experience.forEach((e) => {
        out += line(`${e.role} — ${e.company} (${e.period}, ${e.location})`);
        e.points.forEach((p) => (out += line(`  • ${p}`)));
    });
    out += line();
    out += line("EDUCATION");
    out += line(`${education.degree} — ${education.school}, ${education.period}. CGPA ${education.cgpa}/10.`);
    out += line();
    out += line("SELECTED PROJECTS");
    featuredProjects.forEach((p) => (out += line(`  • ${p.title}: ${p.tagline} [${p.metrics.join(", ")}]`)));
    out += line();
    out += line("SKILLS");
    skillGroups.forEach((g) => (out += line(`  ${g.label}: ${g.items.join(", ")}`)));
    out += line();
    out += line("CERTIFICATIONS");
    certifications.forEach((c) => (out += line(`  • ${c.title} — ${c.issuer} (${c.date})`)));
    out += line();
    out += line("ACHIEVEMENTS");
    achievements.forEach((a) => (out += line(`  • ${a.title}: ${a.detail}`)));
    return out;
};
