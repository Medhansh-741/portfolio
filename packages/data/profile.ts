type AchievementImage = { src: string; alt: string; width: number; height: number };

type ProjectMention = {
	title: string;
	preview?: string;
	url: string;
	publisher?: { name: string; type: "Organization" | "Person" };
};

type Achievement = {
	title: string;
	detail?: string;
	award?: true;
	certificate?: string;
	eventUrl?: string;
	coverage?: { label: string; url: string };
	projectTitle?: string;
	images?: readonly AchievementImage[];
	homeImage?: AchievementImage;
};

const achievements: readonly Achievement[] = [
	{
		title: "First Prize at Claude Impact Lab Bhopal",
		detail: "My team won first prize in October 2026 for Saarthi, a cited question-and-answer assistant for the MP Bhumi Vikas Rules, at Claude Impact Lab held in collaboration with MPSeDC and the Government of Madhya Pradesh.",
		award: true,
		projectTitle: "Saarthi",
		eventUrl: "https://luma.com/claude-ozni",
		coverage: {
			label: "People’s Update coverage",
			url: "https://peoplesupdate.com/claude-impact-lab-winner-bhopal-ai-hackathon-135939",
		},
		images: [
			{ src: "/new-portfolio/claude-impact-lab.webp", alt: "Group photo at the Manipal University Jaipur recognition for the Claude Impact Lab first prize", width: 1200, height: 800 },
			{ src: "/new-portfolio/claude-impact-lab-demo.webp", alt: "The team presenting at the lectern", width: 1200, height: 800 },
			{ src: "/new-portfolio/claude-impact-lab-team.webp", alt: "The team speaking with a university official on stage", width: 1200, height: 800 },
			{ src: "/new-portfolio/claude-impact-lab-audience.webp", alt: "Medhansh Kapoor and Prakhar Gupta seated with university officials", width: 800, height: 533 },
		],
	},
	{
		title: "Certificate of Student Excellence, Manipal University Jaipur (2026)",
		award: true,
		images: [
			{ src: "/new-portfolio/student-excellence-2026.webp", alt: "Manipal University Jaipur Certificate of Student Excellence awarded to Medhansh Kapoor in 2026", width: 800, height: 565 },
		],
	},
	{
		title: "India Innovates '26, Winner",
		award: true,
		projectTitle: "JanSamadhan",
		detail: "Winner in Digital Democracy track; presented JanSamadhan live before senior policy leaders at Bharat Mandapam; project forwarded to central ministries.",
		certificate: "/India-Innovates.pdf",
		images: [
			{ src: "/new-portfolio/india-innovates.webp", alt: "Medhansh Kapoor receiving his India Innovates certificate at Manipal University Jaipur", width: 800, height: 648 },
		],
	},
	{
		title: "Prayatna 3.0 Hackathon, Finalist",
		detail: "Built NyayaAI's 5-agent legal AI backend during a 36-hour sprint.",
		certificate: "/Prayatna-3.0.pdf",
	},
];

export const profile = {
	contentUpdatedAt: "2026-12-05",
	name: "Medhansh Kapoor",
	tagline: "AI/ML Engineer | Full-Stack Developer",
	disambiguation:
		"Not affiliated with the filmmaker and photographer who operates medhanshk.com, nor with any medical professional or other individual of the same name; the canonical profile is medhanshk.me.",
	intro:
		"I take problems from the user experience down to technical architecture, building a working first-draft pipeline, learning as the solution demands, and dialing it in checkpoint by checkpoint.",
	email: "medhansh541@gmail.com",
	phone: "+91 8368680865",
	location: "Jaipur, India",
	github: "https://github.com/Medhansh-741",
	linkedin: "https://www.linkedin.com/in/medhansh-kapoor",
	x: "https://x.com/medhansh541",
	instagram: "https://www.instagram.com/medhansh341/",
	cal: "https://cal.com/medhansh541",
	resumeUrl: "/resume.pdf",
	about: [
		"I build by jumping in headfirst. Every project is an excuse to explore a stack I haven't mastered yet, a problem that feels just out of reach, or an architecture I haven't tried. I think in systems, not features: connecting ideas across AI, infrastructure, and full-stack to build solutions that hold up under pressure. I don't stay comfortable. I learn by doing, I ship fast, and I believe code should scale beyond its first use case.",
		"I specialize in FastAPI, Next.js, PyTorch, LangGraph, and PostgreSQL — with a strong focus on AI agent orchestration, RAG pipelines, real-time systems, and full-stack deployment. I build things that work in the real world, not just in notebooks.",
	],
	skills: {
		Languages: ["Python", "TypeScript", "JavaScript", "SQL", "C", "C++"],
		"Backend / Web": [
			"FastAPI",
			"Next.js",
			"Node.js",
			"React",
			"Celery",
			"Pydantic",
			"Supabase",
			"Git",
		],
		"Applied AI": [
			"PyTorch",
			"LangGraph",
			"LangChain",
			"LlamaIndex",
			"YOLOv8",
			"ONNX",
			"OpenCV",
			"Sentence Transformers",
		],
		"Data / Infra / MLOps": [
			"PostgreSQL",
			"PostGIS",
			"Qdrant",
			"Neo4j",
			"Redis",
			"SQLite",
			"GDAL",
			"GeoServer",
			"Martin Tile Server",
			"OpenLayers",
			"AWS S3",
			"GCP",
			"Docker",
			"Podman",
			"RHEL",
			"Ubuntu",
		],
	},
	experience: [
		{
			company: "Boring Consulting Company (BCC)",
			anchor: "bcc",
			role: "AI Research & Product Development Intern",
			// Start: 12 October; completion certified 22 November. The letters do not state an exact end date.
			period: "Oct 2026 – Nov 2026",
			description:
				"Contributed to the development of AI-powered recruitment tools at Boring Consulting Company (BCC).",
			summary:
				"Contributed to the development of AI-powered recruitment tools during a research-led internship at Boring Consulting Company (BCC). The role focused on researching, experimenting with, and building AI-led career and recruitment products.",
			// The letters do not verify a technology stack or completion of individual planned milestones.
			tech: [],
			highlights: [
				"Recruitment tools: Contributed to the development of AI-powered recruitment tools, as confirmed in the internship completion letter.",
			],
			offerLetter: "/BCC-offer-letter.pdf",
			completionLetter: "/BCC-completion-letter.pdf",
		},
		{
			company: "IndiaAI Mission (MeitY)",
			anchor: "meity",
			role: "AI/ML Intern",
			period: "June 2026 – July 2026",
			description:
				"Built an AIKosh toolkit that accepts health research uploads, checks data quality and privacy across 15 areas, and automatically generates reports and sends verified dataset details.",
			// Longer paragraph shown on /experience and in the home deck (the short description is the fallback on very narrow phones).
			summary:
				"Built a toolkit for ICMR to upload health research datasets securely and check data quality and privacy across 15 areas. It scores which datasets can be shared openly or need restrictions, generates reports, and sends verified dataset details to AIKosh automatically.",
			tech: [
				"Next.js",
				"FastAPI",
				"Celery",
				"Redis",
				"Supabase (PostgreSQL)",
				"AWS S3",
				"Pydantic",
				"JWT Auth",
				"Jinja2",
				"WeasyPrint",
			],
			highlights: [
				"Metadata Intake: Engineered an 8-step wizard with pre-signed URLs for direct-to-storage uploads, bypassing the backend to enhance security and reduce server load.",
				"Assessment Engine: Architected an asynchronous, parallelized scoring engine to evaluate datasets across 15 government-defined quality domains, generating Composite Quality and Privacy Risk scores for automated release eligibility (Open/Controlled/Restricted).",
				"Integration: Built automated multi-format reporting (JSON/HTML/PDF) and webhook APIs, enabling AIKosh to auto-ingest verified dataset metadata upon assessment completion.",
			],
			offerLetter: "/MEITY-offer-letter.pdf",
			completionLetter: "/MEITY-completion-letter.pdf",
		},
		{
			company: "ISSA – DRDO",
			anchor: "drdo",
			role: "Student Trainee, Ministry of Defence",
			period: "May 2026 – July 2026",
			description:
				"Built an offline mapping platform that automatically imports map files and imagery and serves interactive maps in a browser over a secure local network.",
			summary:
				"Built an offline mapping platform that automatically imports map files and satellite imagery and makes them available as interactive maps in a browser. Deployed it on a secure local network so teams could use it without internet access or manually set up map layers.",
			tech: [
				"FastAPI",
				"PostGIS",
				"GDAL/ogr2ogr",
				"GeoServer",
				"Martin Tile Server",
				"OpenLayers",
				"Docker/Podman",
				"RHEL",
			],
			highlights: [
				"Ingestion Pipelines: Built automated ETL pipelines for vector (Shapefiles to PostGIS with reprojection/indexing) and raster data (GeoTIFFs auto-published via REST), eliminating manual GIS server setups.",
				"Serving Layer & Infra: Enabled real-time map-tile delivery to browser clients via a containerized 4-service microservices backend, securely deployed on a firewalled RHEL environment for fully offline, classified operations.",
			],
			offerLetter: "/DRDO-offer-letter.pdf",
			completionLetter: "/DRDO-completion-letter.pdf",
		},
		{
			company: "Geminid Systems",
			anchor: "geminid",
			role: "Software Development Intern",
			period: "May 2026 – June 2026",
			description:
				"Built and tested Salesforce integrations, compared AI tools that turn questions into database queries, and benchmarked audio tools for voice analytics.",
			summary:
				"Built Salesforce integrations and tested AI prompts on CRM data. Compared how accurately AI tools turn questions into SQL across multiple tables, and wrote scripts and benchmark reports to evaluate Python audio libraries for voice analytics.",
			tech: [
				"Vanna.ai",
				"LlamaIndex",
				"LangChain",
				"Librosa",
				"PyDub",
				"Torchaudio",
				"Salesforce Apex",
				"Einstein AI",
				"Agentforce",
			],
			highlights: [
				"Benchmarking: Evaluated Vanna.ai, LlamaIndex, LangChain for NL-to-SQL, and audio frameworks (Librosa, PyDub) for feature extraction; identified that agent architecture outweighs model choice for multi-table reasoning.",
				"Salesforce AI Platform: Built Apex REST services and SOAP integrations; conducted prompt engineering experiments on live CRM data using Einstein AI and Agentforce.",
			],
			offerLetter: "/Geminid-offer-letter.pdf",
			completionLetter: "/Geminid-completion-letter.pdf",
		},
	],
	projects: [
		{
			title: "Twig",
			subtitle: "Website A/B Testing from Chat",
			seoTitle: "Twig: Flagsmith A/B Testing from Chat",
			period: "Nov 2026",
			lastModified: "2026-11-30",
			description:
				"Twig brings website A/B testing to the messaging apps teams already use. From WhatsApp, Slack, Discord, or Twig's web chat, anyone on the team can describe a change, review a preview, approve a Flagsmith test, and ask what the results mean. You can test changes on connected Shopify stores, WordPress sites, or websites linked through Git.",
			tech: ["Next.js", "FastAPI", "Flagsmith Experimentation"],
			highlights: [
				"Experiment workflow: Built the Flagsmith setup and results flow. The team reviews a preview and chooses what to measure before approving the test, then separately approves the rollout.",
				"Results you can question: Turned Flagsmith results into a fact sheet with conversion rates, uncertainty, and guardrail metrics. Twig checks the numbers it quotes and flags questions the experiment cannot answer.",
				"End-to-end demo: Tested a shorter signup form with simulated visitors. The team followed the run from preview through results and rollout. The demo shows the workflow and does not establish a real-world conversion lift.",
			],
			caseStudy: { softwareId: "https://twig.vertexfold.com/#twig" },
			collaborative: true,
			applicationCategory: "BusinessApplication",
			links: {
				live: "https://twig.vertexfold.com/twig",
				github: "https://github.com/prx-my/laughing-engine",
				demo: "https://www.youtube.com/watch?v=EAdA-rVB0zY",
			},
			mentions: [
				{
					title: "Twig engineering write-up on DEV",
					preview: "Prakhar Gupta’s walkthrough of the experiment and the team’s contributions.",
					url: "https://dev.to/prxmy/we-built-an-ab-testing-agent-you-can-text-and-taught-it-not-to-overclaim-5fk2",
					publisher: { name: "Prakhar Gupta", type: "Person" },
				},
			] as ProjectMention[],
		},
		{
			title: "Saarthi",
			subtitle: "Cited Q&A over the MP Bhumi Vikas Rules",
			seoTitle: "Saarthi: Cited Q&A over the MP Bhumi Vikas Rules",
			period: "Oct 2026",
			lastModified: "2026-12-05",
			description:
				"Saarthi is a cited Q&A assistant over the MP Bhumi Vikas Rules, 2012, built for Bhopal building-permission clerks. It answers in English, Hindi, or Hinglish with the rule number, exact text, and PDF page, and says the rules are silent instead of guessing. I built the retrieval and evaluation core: dense + BM25 hybrid search in Qdrant, a cross-encoder rerank, a calibrated not-found cutoff, and the eval loop that took the sample set to 15/15. It won first prize at Claude Impact Lab Bhopal and ships on web, WhatsApp, Apple Watch, and phone.",
			tech: [
				"Qdrant (dense + BM25)",
				"Cross-encoder rerank",
				"Cerebras",
				"Sarvam AI",
				"Supabase",
				"SwiftUI / watchOS",
				"WhatsApp Cloud API",
				"ElevenLabs",
			],
			highlights: [
				"Retrieval core: Built dense + BM25 hybrid search in Qdrant with reciprocal rank fusion, added a local cross-encoder reranker, and set a not-found cutoff so the assistant replies that the rules appear to be silent instead of guessing. Named-rule questions fetch the rule directly, and only answerable chunks are searched.",
				"Evaluation: Fixed the failures the evals exposed, taking the sample set from 13/15 to 15/15, the 28-question stress set to 28/28, and Hindi questions from 0/13 to 13/13 answerable after rewriting them into English; checked 14 extracted tables against the PDF.",
				"Interfaces: Shipped cited answers across the web app, a WhatsApp bot for text and voice notes, an Apple Watch voice app, and an ElevenLabs phone agent. Every citation opens the official English or Hindi rulebook PDF at the cited page.",
				"Data pipeline: Cleaned 106 rules into 111 records with amendment dates, split them into 431 answerable chunks, and indexed dense and sparse vectors in one Qdrant collection.",
			],
			applicationCategory: "GovernmentApplication",
			award: "First Prize at Claude Impact Lab Bhopal",
			links: {
				live: undefined,
				github: "https://github.com/VertexFold/sarthi",
				demo: "https://www.youtube.com/shorts/aXNzBXW7eJY",
			},
			mentionsSummary:
				"Saarthi won first prize at Claude Impact Lab Bhopal, held with MPSeDC and the Government of Madhya Pradesh.",
			mentions: [
				{
					title: "People’s Update coverage of the Claude Impact Lab winners",
					preview:
						"The article names Medhansh Kapoor in the Bhumi Vikas Sahayak (Saarthi) team and describes the building-permission task the team solved.",
					url: "https://peoplesupdate.com/claude-impact-lab-winner-bhopal-ai-hackathon-135939",
					publisher: { name: "People’s Update", type: "Organization" },
				},
				{
					title: "Claude Impact Lab Bhopal event page",
					preview:
						"The Claude Impact Lab event where Saarthi won first prize, held with MPSeDC and the Government of Madhya Pradesh.",
					url: "https://luma.com/claude-ozni",
				},
				{
					title: "Saarthi Apple Watch demo",
					preview:
						"Asking Saarthi by voice on an Apple Watch and hearing the cited rule and PDF page.",
					url: "https://youtu.be/zQ51H6ht0Bo",
				},
			] as ProjectMention[],
		},
		{
			title: "Ecoaudit",
			subtitle: "Software Sustainability Auditor",
			seoTitle: "EcoAudit: Local Software Sustainability Auditor",
			period: "Oct 2026",
			description:
				"Ecoaudit is an open-source tool that finds avoidable compute waste using rule-based checks, with no LLM or machine learning. It reads code from a public GitHub repo or a local Git checkout without running it. You can add existing deployment logs through read-only AWS IAM access and artifacts such as profiles or test reports from runs in your own environment. Ecoaudit checks that evidence against its rules, and you can run the entire app on localhost to keep your code and artifacts private.",
			tech: ["Python", "TypeScript", "GitHub Actions", "AWS Lambda", "Amazon S3", "Lighthouse"],
			highlights: [
				"Performance profiling: Built a GitHub Action that collects Python CPU and memory profiles and runs Lighthouse, then uploads the results for analysis.",
				"Database checks: Added detectors that flag wasteful SQL patterns and query plans, including sequential scans inside nested loops.",
				"Report storage: Updated the Lighthouse worker to save JSON and HTML reports to private S3 and added a live demo script.",
			],
			posterOnly: true,
			collaborative: true,
			applicationCategory: "DeveloperApplication",
			links: {
				live: "https://main.dz3ac51z9uzpr.amplifyapp.com/",
				github: "https://github.com/AWS-env/environmental-hacks/",
				demo: "https://www.youtube.com/watch?v=YWgCT_omVGM",
			},
			mentions: [
				{
					title: "EcoAudit featured by Manipal University Jaipur’s CSE department",
					url: "https://www.linkedin.com/posts/manipaluniversityjaipur-cse-studentinnovation-ugcPost-7516882467874607104-PXxY/",
					publisher: { name: "Manipal University Jaipur CSE", type: "Organization" },
				},
				{
					title: "EcoAudit Post on LinkedIn",
					preview: "A walkthrough of EcoAudit’s local profiler and read-only cloud analysis.",
					url: "https://www.linkedin.com/feed/update/urn:li:activity:7515342085747589120/",
				},
			] as ProjectMention[],
		},
		{
			title: "JanSamadhan",
			subtitle: "Autonomous Civic Surveillance Platform",
			seoTitle: "JanSamadhan: Civic Issue Detection and Repair Tracking",
			period: "Mar 2026",
			description:
				"JanSamadhan turns vetted CCTV and dashcam detections into civic repair tickets and takes citizen reports by chat, voice, or WhatsApp. Seva uses Gemini to classify reports and route them to the right Delhi department. India's DIGIPIN pinpoints issues, and residents can upvote nearby duplicates instead of filing again. Upvotes and missed deadlines raise priority, while public maps and ticket history show progress. Workers upload repair proof, camera rescans check the fix, and residents can confirm or reopen tickets. Field evidence feeds future model training.",
			tech: [
				"YOLOv8",
				"ONNX",
				"OpenCV",
				"FastAPI",
				"PostgreSQL/PostGIS",
				"Gemini 2.5",
			],

			highlights: [
				"Model & Inference: Trained YOLOv8 on 4,783 images with 30% engineered negatives and FN-bucketing for recall diagnosis; achieved 20ms ONNX inference on a FastAPI microservice deployed via GCP Cloud Run.",
				"Auto-Ticketing & Reliability: Engineered a burst-frame extraction pipeline feeding a 4-tier reliability engine and DIGIPIN-based deduplication, processing 256 end-to-end complaints in 0.36s per ticket.",
				"Verification & Active Learning: Enforced automated post-repair rescans to verify fixes before ticket closure; bucketed field data into labeled classes for continuous baseline-gated retraining.",
				"LLM Routing (Seva): Integrated Gemini 2.5 Flash using a 4-step Chain-of-Thought to autonomously route complaints across 42 civic categories, auto-routing 125/256 tickets with zero manual input.",
			],
			links: {
				live: "https://jansamadhan.perkkk.dev/",
				github: "https://github.com/Medhansh-741/ps-crmdev1",
				demo: "https://youtu.be/JvkJd1MAV3M",
			},
			mentionsSummary: "JanSamadhan won the Digital Democracy track at India Innovates 2026.",
			mentions: [
				{
					title: "India Innovates '26 winner announcement on LinkedIn",
					url: "https://www.linkedin.com/posts/manipal-university-jaipur_manipaluniversityjaipur-indiainnovates2026-activity-7450213113913692161-Gl9T",
					publisher: { name: "Manipal University Jaipur", type: "Organization" },
				},
				{
					title: "India Innovates '26 winner announcement on X",
					url: "https://x.com/Jaipur_Manipal/status/2044447854195015735",
					publisher: { name: "Manipal University Jaipur", type: "Organization" },
				},
				{
					title: "India Innovates '26 winner announcement on Instagram",
					url: "https://www.instagram.com/p/DXKI99jjxyx/",
					publisher: { name: "Manipal University Jaipur", type: "Organization" },
				},
			] as ProjectMention[],
		},
		{
			title: "NyayaAI",
			subtitle: "Multi-Agent Legal Intelligence Platform",
			seoTitle: "NyayaAI: Legal Research and Document Drafting",
			period: "Mar 2026 (36-hr Sprint)",
			description:
				"NyayaAI helps research legal cases, propose strategies, and draft documents, with sources and explanations for its recommendations. It reads scanned files, searches Indian laws, and falls back to another model or offline rules when needed. Citizens and lawyers can discuss cases in real time, and lawyers can manage cases through a dedicated portal.",
			tech: [
				"LangGraph",
				"FastAPI",
				"Qdrant",
				"Neo4j",
				"Redis",
				"WebSockets",
				"Celery",
				"Groq",
				"Gemini",
			],

			highlights: [
				"Orchestration & Intake: Built a stateful 5-stage LangGraph pipeline (Intake → Research → Strategy → Drafting → Explainability) with OCR-aware processing and SHA-256 caching to mitigate LLM hallucinations.",
				"RAG & Determinism: Indexed 4,582 chunks (7 legal acts) in Qdrant via Sentence Transformers; engineered a diagnostic harness to catch retrieval drift and OCR instability across N-run tests.",
				"Reliability & Graph: Implemented a triple-engine fallback (Groq → Gemini → offline rules) for zero-downtime generation; built a Neo4j legal knowledge graph (1,410 nodes, 1,837 relationships) for explainable document drafting.",
				"Realtime Infrastructure: Developed an event-driven custom Redis Pub/Sub, WebSockets, and Celery backend for live citizen-lawyer negotiation chat, bypassing third-party APIs.",
			],
			links: {
				live: "https://nyay-ai-liard.vercel.app/",
				github: "https://github.com/Medhansh-741/NyayAI",
				demo: "https://youtu.be/YwgooAeuRmo",
			},
		},
	],
	achievements,
	education: [
		{
			institution: "Manipal University Jaipur",
			degree: "Bachelor of Technology in Computer Science & Engineering",
			period: "Aug 2025 – 2029",
		},
		{
			institution: "VVDAV Public School, New Delhi",
			degree: "CBSE Class XII, PCM + Computer Science",
			period: "2024",
		},
	],
};

/** Completed internship organizations, in the same order as the visible experience timeline. */
export function getExperienceCompanies(): string {
	return profile.experience.map(({ company }) => company).join(", ");
}

export type Project = (typeof profile)["projects"][number];

export const projectsUpdatedAt = profile.projects.reduce(
	(latest, project) => project.lastModified && project.lastModified > latest ? project.lastModified : latest,
	profile.contentUpdatedAt,
);

/**
 * Canonical helper to derive consistent project URL slugs from titles.
 */
export function getProjectSlug(title: string): string {
	return title.toLowerCase().replace(/\s+/g, "-");
}

export interface NavRoute {
	name: string;
	path: string;
	description: string;
	/** Set only when this route's own content changed; other routes inherit profile.contentUpdatedAt. */
	lastModified?: string;
}

/**
 * Centralized static navigation routes derived for Sitelinks, Sitemaps, and Breadcrumbs.
 */
export const staticRoutes: NavRoute[] = [
	{
		name: "Projects",
		path: "/projects",
		description:
			`Explore ${profile.name}’s engineering work, including ${profile.projects.map((project) => project.title).join(", ")}.`,
	},
	{
		name: "Experience",
		path: "/experience",
		description:
			`Engineering internships at ${getExperienceCompanies()}.`,
	},
	{
		name: "Open Source",
		path: "/open-source",
		description:
			"Medhansh Kapoor’s merged and in-review pull requests to upstream projects including Wikimedia Commons, OWASP, Hiero, Sugar Labs, Kubescape and Meshery.",
		lastModified: "2026-12-14",
	},
	{
		name: "About",
		path: "/about",
		description:
			"About Medhansh Kapoor, including his engineering background, first prize at Claude Impact Lab Bhopal, and Student Excellence award at Manipal University Jaipur.",
	},
	{
		name: "Resume",
		path: profile.resumeUrl,
		description:
			"Official Curriculum Vitae & Resume of Medhansh Kapoor (PDF).",
	},
];

/**
 * Dynamically synthesizes the canonical disambiguation description from profile data.
 */
export function getDisambiguatingDescription(p = profile): string {
	const projectsList = p.projects.map((proj) => proj.title).join(", ");
	const companiesList = p.experience.map((exp) => exp.company).join(", ");
	const role = p.tagline.replace(/\s*\|\s*/, " and ");
	return `${role} based in ${p.location}, with projects including ${projectsList} and engineering internships at ${companiesList}. ${p.disambiguation || ""}`.trim();
}
