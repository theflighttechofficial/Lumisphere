// "Ask me anything" — an offline, first-person answer engine. It speaks as Varun, and every fact
// comes from src/data/profile.js, so it never claims anything the rest of the site doesn't.
//
// answer(question) -> { text, followUps, projects, section }
//   text       paragraphs separated by blank lines; lines starting with "• " render as bullets
//   followUps  suggested next questions
//   projects   project ids to show as tappable cards
//   section    portfolio section to offer a jump to

import {
    profile, socials, education, experience, projects, featuredProjects, skillGroups, certifications,
    achievements, research, goals, nowBuilding, leadership,
} from "../data/profile";

const lnt = experience.find((e) => e.id === "lnt");
const neoshaan = experience.find((e) => e.id === "neoshaan");
const linkedin = socials.find((s) => s.id === "linkedin").url;
const github = socials.find((s) => s.id === "github").url;

// Hand-written explanations for the projects people ask about most — how I'd tell it in person.
const stories = {
    "lnt-rag": `The tender specification extractor is the project I am proudest of. At L&T, a member of the team would spend 3–4 days reading 1,200-page tender PDFs and copying specifications into Excel by hand. My aim was to reduce that work to a single click.

The key challenge is retrieval. Pure vector search (FAISS) captures meaning well but misses exact strings such as "IP65" or "11 kV". Keyword search (BM25) matches those precisely but misses paraphrases. I therefore run both and merge the rankings with Reciprocal Rank Fusion; because it considers only rank positions, there is no need to calibrate two different scoring scales.

GPT-4o then extracts the specifications and GPT-4o-mini verifies them. The first version cost about $22 per run, which was not sustainable, so I moved the embeddings offline, cached as much as possible and added rules to skip checks that did not require an LLM. The cost fell to about $2 per run, and the process now takes roughly 15 minutes instead of days. The tool remains in use at L&T.`,

    scan2sheet: `Scan2Sheet came from the same internship and addressed a harder problem. The electrical single-line diagrams were supplied as AutoCAD PDFs with no text layer at all, only pixels, so there was no text to read and the drawings themselves had to be processed with OCR.

I rasterize each page, clean it up with adaptive thresholding (the drawings have uneven toner, so a single global threshold does not work), run Tesseract and then group the tokens back into rows to rebuild the feeder and panel schedules in Excel. The work is practical, and it spares the team from reading these drawings by eye.`,

    trustpulse: `TrustPulse was built for the IBM Z Datathon. Instant-payment scams are difficult to detect one transaction at a time, because each transfer looks normal in isolation. The signal lies in how accounts behave together.

TrustPulse therefore scores every payment as it arrives, using network features such as fan-in/fan-out and pass-through ratios for both accounts, and returns APPROVE, VERIFY or REVIEW with a reason an analyst can read. These network features make the decisive difference: PR-AUC is 0.525 with them versus 0.064 with payment-only features, and the system detects 79% of laundering at a 2.5% alert volume.

I built it on my own for our team, Project HailMary, and ran the entire system on an IBM LinuxONE machine. The live engine scores a payment in about 0.26 ms at the median and handles ~3,450 payments per second. I benchmarked the Telum II on-chip AI accelerator against the CPU; the CPU was faster in all 36 configurations I tested, so that is what the design uses. I also encrypted the engine state with the hardware cryptography unit, so that the project makes genuine use of the mainframe's capabilities.`,

    navik: `NAVIK was our Smart India Hackathon 2026 entry (SIH26037, from MathWorks), and I led the team of six. The underlying problem is that self-driving systems assume lanes, whereas Indian roads have cows, auto-rickshaws cutting in, bikes travelling the wrong way, potholes and monsoon conditions.

We built a browser-based simulator to validate the planning mathematics before moving it to MATLAB/Simulink. It includes a physics engine with friction-aware braking (dry roads versus slick monsoon surfaces), time-to-collision radar with emergency braking, a risk heat map that steers the vehicle around hazards, and Gemini for scenario reasoning. The team was selected for the national round. Leading six people taught me as much as the technical work did.`,

    "road-ai": `Road-AI takes dashcam, phone or drone footage and converts it into repair tickets. An ensemble of YOLOv8 models detects the damage; I fuse detections across video frames and use Monte Carlo Dropout so that the model can indicate when it is uncertain instead of guessing.

The most interesting challenges were estimating depth without LiDAR, which I do using shadow gradients, and pricing each repair from the Tamil Nadu PWD and NHAI rate schedules. The system achieved an mAP50 of 0.648 on RDD2022 with 38% fewer false positives, and I presented it at SRIHER Research Day 2026.`,

    documind: `DocuMind does what I believe every "chat with your PDF" tool should do: every answer cites the exact page and passage, and if the document does not contain the answer, the system says so instead of inventing one.

It compares semantic, keyword and hybrid retrieval side by side, reranks results with a cross-encoder and runs on a local model through Ollama, so documents never leave the machine. I tested a QLoRA fine-tune of Qwen3-4B on my laptop's RTX 5050, but the stock model performed well enough, so that is the model it uses. It also includes a built-in evaluation suite (Precision@K, MRR, BERTScore, ROUGE), because I do not trust a RAG system that I cannot measure.`,

    "paws-care": `This project has personal significance: it serves my family's veterinary clinic and is live in production. Pet owners book appointments in payment-gated slots through Razorpay, doctors and administrators manage health records and schedules, bookings synchronize with Google Calendar and Meet, and emails are sent through Resend.

It is the project that taught me what "production" means: real users, real payments, password resets at midnight, and sustained attention to SEO and accessibility.`,

    resumeforge: `ResumeForge reads a resume the way an ATS and a recruiter would, scores it against a job description and suggests edits. I designed it around two rules: the score comes from a deterministic engine, never from the LLM, and every AI suggestion is labelled supported, inferred or unsupported, so that the tool cannot invent experience unnoticed.

It is live on the Microsoft Store as a Windows app that, by default, runs 100% offline with a local model. A resume is among the most personal documents a person has, so it should not need to leave the user's PC.`,

    "trust-tab": `TableAbstain (working name TRUST-TAB) is my research project on whether a language model recognizes when a financial table cannot answer a question. I built a benchmark of 10,485 items from 4,727 FinQA tables in five variants (answerable, missing evidence, contradiction, absent metric and underspecified) and measure whether the model answers or abstains.

I track four confidence signals and metrics such as selective accuracy, AURC and calibration error, and I evaluated Qwen2.5-3B, Qwen2.5-7B and Llama-3.1-8B on a single 8 GB GPU. The clearest finding is that models abstain far more often when evidence is missing than when the numbers contradict each other or the question is underspecified. I am preparing a paper on this work. It reflects the same principle as DocuMind: an AI system that acknowledges what it does not know is more useful than one that is confidently wrong.`,

    lumisphere: `Lumisphere is the portfolio you are viewing now. I wanted it to feel like entering my room at night: pulling the chain switches on the lamp, and the work appears in its light.

The light cone and background are custom GLSL shaders, the dust is a GPU particle simulation, every sound is synthesized live with the Web Audio API (the site uses no audio files), and the hologram in the sidebar morphs for each section. This assistant does not use an AI service: I wrote every answer myself, based on my own notes.`,
};

const intro = `I am Varun, an AI and data analytics engineer from Chennai, currently in the third year of my B.Tech in CSE (AI & Data Analytics) at SRIHER.

I particularly enjoy turning slow, manual work into systems that run on their own. The clearest example is from L&T Construction, where I built a pipeline that reduced a 3–4 day document task to about 15 minutes per run.

I work end to end, from data pipelines and models to the products that people use. You are welcome to ask me about any project, my internships or what I am currently building.`;

const intents = [
    {
        id: "brand",
        test: (q) => /(flight ?tech|your brand|products site|your company|microsoft store publisher)/.test(q),
        answer: () => {
            const labs = socials.find((s) => s.id === "labs");
            const brand = leadership.find((l) => l.title === profile.brand);
            return {
                text: `${profile.brand} takes its name from my interest in aviation. ${brand ? brand.detail : ""}

• Products site: ${labs.url.replace("https://", "")}
• Blog: ${socials.find((s) => s.id === "hashnode").url.replace("https://", "")}

ResumeForge AI is published on the Microsoft Store under this brand.`,
                followUps: ["Tell me about ResumeForge", "What are you building now?"],
                projects: ["resumeforge", "holdingpattern"],
            };
        },
    },
    {
        id: "greeting",
        test: (q) => /^(hi|hey|hello|yo|hola|vanakkam|namaste|sup)\b/.test(q) && q.length < 25,
        answer: () => ({
            text: `Hello, I am Varun. These answers were written by me rather than generated by a chatbot. What would you like to know?`,
            followUps: ["Tell me about yourself", "What is your best project?", "Why should we hire you?"],
        }),
    },
    {
        id: "hire",
        test: (q) => /(why (should|would|hire)|hire you|stand out|strength|good at|value|what makes you)/.test(q),
        answer: () => ({
            text: `I build systems that run in production, and I care about whether they deliver real savings in time or money.

• At L&T, I reduced a 3–4 day manual process to about 15 minutes per run and cut its LLM cost from ~$22 to $2. The tool is still in use.
• I led a six-person team to the national round of Smart India Hackathon 2026, and I built sub-millisecond fraud scoring on an IBM mainframe for the IBM Z Datathon.
• I work across the full stack (data, models, backend and frontend), so I can take an idea all the way to a product that people use: the live booking platform for my family's clinic, ResumeForge AI on the Microsoft Store, and HoldingPattern, a live analytics site for Chennai airspace.
• I measure my work. My RAG projects include evaluation suites, and my research examines whether models acknowledge when they do not know an answer.

I am ${profile.availability.toLowerCase()}.`,
            followUps: ["Tell me about L&T", "What are you building now?", "How do I contact you?"],
            projects: ["lnt-rag", "trustpulse"],
        }),
    },
    {
        id: "about",
        test: (q) => /(about (you|yourself)\b|who are you|introduce|yourself|who is varun|your story|background|summar)/.test(q),
        answer: () => ({ text: intro, followUps: ["What is your best project?", "What are your interests outside work?", "What are your future plans?"] }),
    },
    {
        id: "neoshaan",
        test: (q) => /(neoshaan|first internship|web intern)/.test(q),
        answer: () => ({
            text: `My first internship was as a ${neoshaan.role} at ${neoshaan.company} (${neoshaan.period}, remote).\n\n${neoshaan.points.map((p) => `• ${p}`).join("\n")}\n\nIt taught me to build for a client rather than for myself, with real deadlines, real feedback and extensive testing on low-cost phones.`,
            followUps: ["Tell me about L&T", "What is your frontend stack?"],
            section: "experience",
        }),
    },
    {
        id: "lnt",
        test: (q) => /(l&t|l and t|larsen|lnt|internship|intern\b|tender|spec extract)/.test(q),
        answer: () => ({
            text: `I was a ${lnt.role} at ${lnt.company} (${lnt.period}), in the ${lnt.team}, where I delivered two tools.\n\n${stories["lnt-rag"]}\n\nThe second was Scan2Sheet, an OCR tool for electrical drawings that have no text layer. The source code belongs to L&T, so my public repositories contain only the documentation.`,
            followUps: ["How does hybrid RAG work?", "Tell me about Scan2Sheet", "What did you do at Neoshaan?"],
            projects: ["lnt-rag", "scan2sheet"],
            section: "experience",
        }),
    },
    {
        id: "rag-explain",
        test: (q) => /(how .*rag|what is rag|explain rag|hybrid (rag|search|retrieval)|rrf|reciprocal rank|bm25|faiss)/.test(q),
        answer: () => ({
            text: `Retrieval-augmented generation (RAG) means that, before the model answers, the system retrieves the relevant pages and passes them to the model, so that it answers from the document rather than from memory.

The retrieval step is where most systems fall short. Vector search (FAISS) finds passages with a similar meaning but struggles with exact codes such as "IP65". Keyword search (BM25) is precise for exact terms but misses paraphrases.

I therefore run both and merge the results with Reciprocal Rank Fusion: each passage receives 1/(60 + its rank) from each list, and those scores are added together. Because the method uses only rank positions, there is no need to make two very different scoring scales comparable. It is a simple approach, and it works remarkably well.`,
            followUps: ["Tell me about L&T", "Tell me about DocuMind"],
            projects: ["lnt-rag", "documind"],
        }),
    },
    {
        id: "best",
        test: (q) => /(best|favou?rite|proud|coolest|top|main|biggest) (project|work|thing)|top projects|best work|featured/.test(q),
        answer: () => ({
            text: `I would highlight three: the L&T tender extractor, because it is in production and saves the team days of work; TrustPulse, because achieving sub-millisecond fraud scoring on a mainframe was a demanding and rewarding challenge; and NAVIK, because leading six people through a national hackathon taught me the most.

Select any of these projects to see the details:`,
            followUps: ["Show me everything you have built", "What are you building now?"],
            projects: ["lnt-rag", "trustpulse", "navik", "holdingpattern", "documind", "paws-care"],
        }),
    },
    {
        id: "ai-projects",
        test: (q) => /(ai|ml|machine learning|llm) projects|projects .*(ai|ml)/.test(q),
        answer: () => ({
            text: `Most of my work involves AI in some form, but these are the projects where it is central:`,
            projects: projects.filter((p) => p.category === "ai").slice(0, 6).map((p) => p.id),
            followUps: ["How does hybrid RAG work?", "Tell me about your research"],
        }),
    },
    {
        id: "all-projects",
        test: (q) => /(all|every|list|how many) .*(project|built)|projects\b|portfolio|what have you built|show me/.test(q),
        answer: () => ({
            text: `I have built ${projects.length} projects so far, including production tools, research, hackathon entries, products and several projects I pursued purely out of interest (a Tamil bus-journey experience, a Škoda/VW buyer's guide and a wedding invitation).\n\nI would recommend starting with these:`,
            followUps: ["What is your best project?", "Which projects use AI?", "What are your interests outside work?"],
            projects: featuredProjects.slice(0, 6).map((p) => p.id),
            section: "projects",
        }),
    },
    {
        id: "education",
        test: (q) => /(cgpa|gpa|grade|marks|college|sriher|education|degree|university|study|studying|semester)/.test(q),
        answer: () => ({
            text: `I am pursuing my ${education.degree} at ${education.school} (${education.period}).

My CGPA is ${education.cgpa}/10. My progress has not been a straight line: I started at 6.86 in my first year and have improved every semester since, a steady upward trend that I value more than a high starting point. I earned O grades in the ${education.honours.join(", ")} lab courses.

I also conducted an Overleaf/LaTeX seminar for junior students on writing research papers.`,
            followUps: ["What are your plans after graduation?", "What are your strongest skills?"],
            section: "experience",
        }),
    },
    {
        id: "skills",
        test: (q) => /(skill|stack|tech|language|tools|framework|good with|what do you use|python|react)/.test(q),
        answer: () => ({
            text: `My day-to-day tools are Python and SQL for data and machine learning work, and TypeScript with React for products. Beyond these, the choice depends on the problem:

${skillGroups.map((g) => `• ${g.label}: ${g.items.slice(0, 6).join(", ")}${g.items.length > 6 ? "…" : ""}`).join("\n")}

I prefer proven, reliable tools wherever possible and adopt newer ones only when they offer a clear advantage.`,
            followUps: ["How does hybrid RAG work?", "Which certifications do you have?"],
            section: "skills",
        }),
    },
    {
        id: "certs",
        test: (q) => /(cert|course|coursera|badge|stanford|google)/.test(q),
        answer: () => ({
            text: `I have completed ${certifications.length} certifications. The ones that most changed how I work were Andrew Ng's Machine Learning Specialization and the Google Data Analytics certificate.\n\n${certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`).join("\n")}`,
            followUps: ["What are your strongest skills?", "Have you taken part in any hackathons?"],
            section: "achievements",
        }),
    },
    {
        id: "hackathons",
        test: (q) => /(hackathon|sih|smart india|competition|kaggle|award|achievement|won|orchestrate|datathon)/.test(q),
        answer: () => ({
            text: `Here are my hackathons, competitions and presentations. The year 2026 was particularly active for hackathons:\n\n${achievements.map((a) => `• ${a.title} — ${a.detail}`).join("\n")}`,
            followUps: ["Tell me about NAVIK", "Tell me about TrustPulse"],
            projects: ["navik", "trustpulse", "messagemind"],
            section: "achievements",
        }),
    },
    {
        id: "leadership",
        test: (q) => /(\blead|\bteam\b|leadership|manage)/.test(q),
        answer: () => ({
            text: `${leadership.map((l) => `• ${l.title}: ${l.detail}`).join("\n")}\n\nThe main lesson I took from leading NAVIK is to divide the problem so that people can work in parallel, and to agree early on what a finished demo should look like.`,
            followUps: ["Tell me about NAVIK", "Have you taken part in any hackathons?"],
            projects: ["navik"],
        }),
    },
    {
        id: "research",
        test: (q) => /(research|paper|ieee|publication|benchmark|kumari|lemuria)/.test(q),
        answer: () => ({
            text: `I am currently pursuing two lines of research:\n\n${research.map((r) => `• ${r.title} (${r.venue}) — ${r.detail}`).join("\n")}\n\nThe first stems from my curiosity about history and myth; the second grows out of my RAG work, as I want AI systems that can acknowledge when they do not know an answer.`,
            followUps: ["Tell me about TRUST-TAB", "Tell me about DocuMind"],
            projects: ["trust-tab", "kumarikandam"],
            section: "achievements",
        }),
    },
    {
        id: "now",
        test: (q) => /(\bnow\b|currently|working on|building|these days|latest|recent)/.test(q),
        answer: () => ({
            text: `This is what I am currently working on:\n\n${nowBuilding.map((n) => `• ${n.title} — ${n.detail}`).join("\n")}\n\nI am also learning German; I am currently at A2 level and working towards B2.`,
            followUps: ["Tell me about HoldingPattern", "What are your future plans?"],
            projects: ["holdingpattern", "brahmilens", "trust-tab"],
        }),
    },
    {
        id: "goals",
        test: (q) => /(future|goal|plan|next|after graduat|masters|ms\b|asu|career|5 years|aspir)/.test(q),
        answer: () => ({
            text: `In the short term, I am seeking ${goals.shortTerm.toLowerCase()} I want to work in an environment where I can deliver data and AI systems that people rely on.

In the longer term, I plan to pursue ${goals.longTerm.charAt(0).toLowerCase() + goals.longTerm.slice(1)} Before that, I would like to spend a year in industry after graduating in 2028, so that I begin a master's degree with a clear understanding of the problems I want to solve.`,
            followUps: ["Why should we hire you?", "How do I contact you?"],
            section: "journey",
        }),
    },
    {
        id: "fun",
        test: (q) => /(\bfun\b|hobb|free time|interest|passion|outside work|aviation|avgeek|flight|\bcars?\b|german|music|personal)/.test(q),
        answer: () => ({
            text: `I am an aviation enthusiast, which is where The Flight Tech Labs, my brand for side projects, gets its name.

I fly the default 737 MAX 8 in Microsoft Flight Simulator 2024, always in Air India and Air India Express liveries, and I drive Euro Truck Simulator 2 with Indian bus mods (TNSTC, SETC, KSRTC, Volvo 9600 and 9400) featuring custom liveries and route boards.

I am learning music from scratch in GarageBand because I love Indian music, especially Tamil film songs. I also admire German engineering (I built a complete Škoda & Volkswagen buyer's guide purely out of interest, and I am learning German) and have a strong interest in Tamil culture and history: Oru Payanam Aayiram Kathaigal is a night bus journey through Tamil Nadu's food, cinema and music, and BrahmiLens reads Tamil-Brahmi inscriptions. Many of my personal interests eventually take shape as websites.`,
            followUps: ["What is your best project?", "How did you build this site?"],
            projects: ["holdingpattern", "oru-payanam", "brahmilens"],
        }),
    },
    {
        id: "site",
        test: (q) => /(this (site|website|portfolio)|lumisphere|lamp|how.*built.*site|shader|who made this)/.test(q),
        answer: () => ({ text: stories.lumisphere, followUps: ["What is your best project?", "What are your interests outside work?"], projects: ["lumisphere"] }),
    },
    {
        id: "contact",
        test: (q) => /(contact|email|reach|linkedin|github|connect|talk|call|phone|resume|cv|hire|available|availability|open to)/.test(q),
        answer: () => ({
            text: `The best way to reach me is by email at ${profile.email}. I usually reply within a day.

• LinkedIn: ${linkedin.replace("https://", "")}
• GitHub: ${github.replace("https://", "")}

I am ${profile.availability.toLowerCase()}. I am based in ${profile.location} (${profile.timezone}). You can open my résumé using the button directly above this chat.`,
            followUps: ["Why should we hire you?", "What are your future plans?"],
            section: "contact",
        }),
    },
];

// Other ways people ask about a project.
const aliases = {
    holdingpattern: ["airspace", "ads-b", "adsb", "aviation data", "chennai airport", "flight tracking", "flight tracker"],
    brahmilens: ["brahmi", "inscription", "kalmozhi"],
    winisland: ["dynamic island"],
    resumeforge: ["microsoft store", "ats "],
    anchora: ["anchorpoint"],
    "road-ai": ["vidmarg", "road damage", "pothole"],
    "trust-tab": ["tableabstain", "table abstain"],
};

const compact = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Match a project by name/id words so "tell me about rigforge" or "what's cooked" works.
const matchProject = (q) => {
    let best = null;
    let bestScore = 0;
    const qc = compact(q);
    for (const p of projects) {
        let score = 0;
        const title = p.title.toLowerCase();
        if (q.includes(title)) score += 10;
        const tc = compact(p.title.split("(")[0]);
        if (tc.length > 5 && qc.includes(tc)) score += 10;
        if ((aliases[p.id] || []).some((a) => q.includes(a))) score += 9;
        if (q.includes(p.id) || q.includes(p.id.replace(/-/g, " "))) score += 8;
        title.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !["clinic", "explorer", "showcase", "simulator", "model", "survival"].includes(w)).forEach((w) => new RegExp(`\\b${w}\\b`).test(q) && (score += 4));
        if (score > bestScore) [best, bestScore] = [p, score];
    }
    return bestScore >= 4 ? best : null;
};

const projectAnswer = (p) => {
    const story =
        stories[p.id] ||
        `I built ${p.title} — ${p.tagline.charAt(0).toLowerCase() + p.tagline.slice(1)}\n\n${p.description}\n\nThe aspects I am most pleased with:\n${p.highlights.map((h) => `• ${h}`).join("\n")}`;
    const extra = p.note ? `\n\n(${p.note})` : "";
    return {
        text: story + extra,
        projects: [p.id],
        followUps: ["What is your best project?", "What are you building now?", "Which projects use AI?"].slice(0, 3),
    };
};

// Things I'm building that don't have a project card yet (RagaLens, CascadeGuard…).
const matchNowBuilding = (q) => {
    const qc = compact(q);
    return nowBuilding.find((n) => !projects.some((p) => compact(p.title) === compact(n.title)) && qc.includes(compact(n.title.replace(/\s+AI$/i, "")))) || null;
};

export const starterQuestions = [
    "Tell me about yourself",
    "Why should we hire you?",
    "What did you build at L&T?",
    "What is your best project?",
    "What are you building now?",
    "What are your interests outside work?",
];

export function answer(question) {
    const q = question.toLowerCase().replace(/[’']/g, "'").replace(/[?!.]+$/g, "").trim();
    if (!q) return null;

    // Specific intents that should win over a project-name match
    for (const id of ["greeting", "brand", "rag-explain", "hire"]) {
        const intent = intents.find((i) => i.id === id);
        if (intent.test(q)) return { id, ...intent.answer() };
    }

    const p = matchProject(q);
    if (p) return { id: `project:${p.id}`, ...projectAnswer(p) };

    const n = matchNowBuilding(q);
    if (n) {
        return {
            id: `now:${compact(n.title)}`,
            text: `${n.title} is currently in development: ${n.detail.charAt(0).toLowerCase() + n.detail.slice(1)} It does not have a project card yet; I will add one when it is released.`,
            followUps: ["What are you building now?", "What is your best project?"],
        };
    }

    for (const intent of intents) {
        if (intent.test(q)) return { id: intent.id, ...intent.answer() };
    }

    return {
        id: "fallback",
        text: `I do not have a prepared answer to that question. Please ask about a project, my internships, my skills or my plans, or email me at ${profile.email} and I will respond in detail.`,
        followUps: starterQuestions.slice(0, 3),
    };
}
