export const projects = [
  {
    id: "ai-website-generator",
    slug: "ai-website-generator",
    title: "AI Website Generator",
    description:
      "Full-stack AI-powered SaaS platform that generates complete websites from natural-language prompts and enables one-click deployment.",
    longDescription:
      "A scalable MERN-based platform where users describe the website they want in plain language and receive a generated, deployable site. Built the full product surface: authentication, protected routes, a credit-based usage system, and Stripe-powered billing, then shipped both frontend and backend to production on Render.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Tailwind CSS",
      "Render",
    ],
    features: [
      "AI-powered website generation from natural-language prompts",
      "Authentication and protected routes",
      "Credit-based usage management and user-specific workflows",
      "Stripe Checkout and webhook integration for secure payments",
      "Automated payment verification tied to the credit system",
      "Production deployment on Render (frontend + backend)",
      "Responsive UI with smooth Tailwind CSS and Motion animations",
    ],
    architecture:
      "React frontend communicating with an Express REST API; MongoDB/Mongoose for user, credit and generation records; Stripe webhooks confirm payments server-side before credits are applied.",
    challenges:
      "Keeping the credit ledger consistent when Stripe webhook events arrive out of order or are retried, and structuring protected routes so generation access is always gated by up-to-date credit state.",
    learnings:
      "Hands-on experience wiring a production payment flow end-to-end (Checkout → webhook → database → UI) and deploying a full MERN app to a live environment.",
    image: "",
    gallery: [],
    github: "https://github.com/raunaaaakkk/AI-website-Builder",
    liveDemo: "ADD_LIVE_DEMO_URL",
    featured: true,
  },
  {
    id: "ai-resume-scorer",
    slug: "ai-resume-scorer",
    title: "AI Resume Scorer",
    description:
      "Full-stack AI-powered resume analysis platform that lets users upload PDF resumes and receive automated scores with personalized feedback.",
    longDescription:
      "Users upload a PDF resume, which is processed on the backend and passed to an AI API for analysis. The platform returns a structured score alongside actionable, personalized feedback, with results and history persisted in MongoDB.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AI API", "Multer"],
    features: [
      "PDF resume upload and processing",
      "Multer-based file handling on the backend",
      "AI-driven analysis, scoring and personalized feedback",
      "RESTful backend API built with Node.js and Express.js",
      "MongoDB storage for resume-related data",
      "React frontend for a smooth upload-to-analysis flow",
    ],
    architecture:
      "React frontend uploads PDFs via multipart form data to an Express API; Multer handles file parsing, the file content is sent to an AI API for analysis, and results are persisted in MongoDB and returned to the client.",
    challenges:
      "Reliably extracting and structuring resume content before sending it to the AI API, and shaping the response into a consistent score-plus-feedback format the UI can render.",
    learnings:
      "Practical experience with file upload pipelines, integrating a third-party AI API into a product workflow, and designing REST endpoints around an asynchronous analysis step.",
    image: "",
    gallery: [],
    github: "https://github.com/raunaaaakkk/AI-Resume-Scorer",
    liveDemo: "ADD_LIVE_DEMO_URL",
    featured: true,
  },
  {
    id: "business-website",
    slug: "business-website",
    title: "Business Website",
    description:
      "Responsive website developed for a local business using modern web technologies.",
    longDescription:
      "A responsive, production-ready website built for a local business, focused on clean structure, fast load times and a straightforward experience for the business's customers.",
    technologies: ["React.js", "Tailwind CSS"],
    features: ["Responsive layout across devices", "Modern, fast-loading front end"],
    architecture: "",
    challenges: "",
    learnings: "",
    image: "",
    gallery: [],
    github: "ADD_GITHUB_REPO_URL",
    liveDemo: "ADD_LIVE_DEMO_URL",
    featured: false,
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

export default projects;
