// Shared data across variations
window.PORTFOLIO = {
  name: "Rajan Surani",
  role: "Founding Software Engineer & Engineering Manager",
  location: "Surat, Gujarat, India",
  email: "rajansurani14@gmail.com",
  phone: "+91 74056 04341",
  linkedin: "linkedin.com/in/rajan-surani",
  tagline: "Real-time audio/video infrastructure. WebRTC at scale.",
  intro: "I build systems that move pixels and packets across the world in under a quarter of a second. Currently scaling real-time communication at videosdk.live and exploring voice AI — SIP telephony, agent pipelines and TTS deployment. Before that, mobile and frontend work on fintech and fitness products.",
  available: "Selectively available for consulting — WebRTC, scaling, SDK design",

  metrics: [
    { value: "<250ms", label: "end-to-end media latency" },
    { value: "70%", label: "infra cost reduction" },
    { value: "30%", label: "signalling cost reduction" },
    { value: "5", label: "engineers managed" },
  ],

  nowWorking: [
    { kicker: "Voice AI", title: "SIP-native AI agents", desc: "Wiring conversational agents into the phone network — SIP trunk integration, call-handling pipelines, low-latency STT → LLM → TTS loops." },
    { kicker: "Infrastructure", title: "Agent deployment infra", desc: "Self-hostable deployment substrate for voice agents — autoscaling, session routing, and observability for real-time audio workloads." },
    { kicker: "Speech", title: "TTS model integration", desc: "Evaluating and deploying neural TTS (streaming, sub-300ms first-byte) inside the agent stack for natural-feeling phone conversations." },
    { kicker: "Side project", title: "IES ESE Civil — Android app", desc: "Exam-prep Android app for civil engineering aspirants: practice bank, curated PYQs, timed mock tests, handwritten notes. Live on Google Play.", link: "https://play.google.com/store/apps/details?id=com.upscrks.iesesecivil" },
  ],

  experience: [
    {
      company: "videosdk.live",
      role: "Engineering Manager",
      period: "Apr 2024 — Present",
      duration: "2 yrs 1 mo",
      location: "Surat, IN",
      current: true,
      summary: "Lead a team of five engineers across SDK and infrastructure. Own architectural direction for signalling, observability, and bandwidth adaptation.",
      highlights: [
        { metric: "30%", text: "reduced signalling cost by re-architecting the join pipeline; faster call starts, auto-recovery on failure" },
        { metric: "WebRTC", text: "built deeper observability into client metrics, surfacing actionable diagnostics for customers" },
        { metric: "low-BW", text: "designing adaptive algorithms that preserve call quality on constrained networks" },
      ],
    },
    {
      company: "videosdk.live",
      role: "Software Developer — Founding Team",
      period: "Jul 2022 — Mar 2024",
      duration: "1 yr 9 mo",
      location: "Surat, IN",
      summary: "From zero-to-one on a real-time media SDK. Owned stability, observability, and the rebuild of the global media layer.",
      highlights: [
        { metric: "<250ms", text: "distributed media globally; rebuilt the RTC path to keep latency under a quarter-second" },
        { metric: "70%", text: "reduced compute cost through smarter routing and auto-healing recovery" },
        { metric: "DX", text: "cleaned up integration ergonomics — docs, examples, consistent API surface" },
      ],
    },
    {
      company: "videosdk.live",
      role: "Software Engineer Intern",
      period: "Jan 2022 — Jun 2022",
      duration: "6 mo",
      location: "Surat, IN",
      summary: "Cut my teeth on the stack that would become the SDK — Android, React, Next, mediasoup, WebRTC, Tailwind.",
      highlights: [],
    },
    {
      company: "Getactyv",
      role: "Frontend Web Developer",
      period: "May 2022 — Feb 2023",
      duration: "10 mo",
      location: "Bengaluru, IN",
      summary: "Built the customer-facing interface for an AI-driven fitness platform. React, Tailwind, Axios — shipped responsive and accessible UI across cross-functional teams.",
      highlights: [],
    },
    {
      company: "Keeto",
      role: "Android Developer",
      period: "Jul 2020 — Jan 2022",
      duration: "1 yr 7 mo",
      location: "India",
      summary: "Shipped a personal-finance Android app end-to-end — transaction tracking, spend analytics, and payments.",
      highlights: [
        { metric: "Java", text: "native Android with Firebase-backed secure storage and Volley networking" },
        { metric: "₹", text: "integrated Cashfree Payments for in-app transactions" },
        { metric: "UX", text: "built the insight layer — charts, categorization, and rule-based financial advice" },
      ],
    },
    {
      company: "Sankalpsoft",
      role: "Android Developer",
      period: "Jun 2020",
      duration: "1 mo",
      location: "India",
      summary: "Short engagement on a quiz app — wireframes, schema, and co-developed the Android build.",
      highlights: [],
    },
  ],

  skills: {
    "Real-time media": ["WebRTC", "mediasoup", "WebSocket", "Signalling", "SFU", "Observability"],
    "Voice AI": ["SIP", "Conversational agents", "TTS / STT", "LLM orchestration", "Deployment infra"],
    "Backend & infra": ["Node", "Go", "Rust", "Stripe", "MongoDB", "Redis", "Postgresql", "Kubernetes", "Auto-healing systems", "Global distribution"],
    "Cloud": ["AWS", "GCP", "Azure", "Digital Ocean"],
    "Mobile": ["Flutter", "Android SDK", "Java", "Kotlin", "Firebase"],
    "Web": ["React", "Next.js", "TailwindCSS", "TypeScript"],
    "No-code & CMS": ["WordPress", "Webflow", "Custom themes", "Headless integrations"],
    "Practice": ["SDK design", "Developer experience", "Team leadership", "Architecture"],
  },

  projects: [
    {
      name: "videosdk.live — Real-time media platform",
      years: "2022 — present",
      role: "Founding engineer → Engineering Manager",
      stack: ["WebRTC", "mediasoup", "Node", "Go", "Rust", "Global edge"],
      blurb: "A developer-facing SDK for live audio, video and streaming. I own the server-side media path and the client observability surface — everything from the first handshake to how a dropped packet becomes a graph on a dashboard.",
      wins: ["<250ms global latency", "70% compute cost reduction", "Auto-healing recovery"],
    },
    {
      name: "Keeto — Personal finance Android app",
      years: "2020 — 2022",
      role: "Android developer",
      stack: ["Java", "Android", "Firebase", "Cashfree"],
      blurb: "Live consumer product for budgeting and spend analysis. Built the transaction, categorization and insight pipeline — plus secure storage and in-app payments.",
      wins: ["Daily active tracking", "Rule-based advice engine", "Integrated payments"],
    },
    {
      name: "Getactyv — AI fitness platform",
      years: "2022 — 2023",
      role: "Frontend developer",
      stack: ["React", "Tailwind", "Axios", "NextJS"],
      blurb: "UI for an AI-driven training product. Focused on responsive, accessible flows that made an ML-heavy backend feel approachable.",
      wins: ["Responsive & accessible", "Cross-functional delivery", "Shipped to production"],
    },
  ],

  education: {
    school: "P P Savani University",
    degree: "B.Tech, Computer Engineering",
    years: "2018 — 2022",
  },

  certifications: ["HackerRank — Java (Basic)"],
};
