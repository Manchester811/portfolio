/*
 * �����������������������������������������������������������������������������
 * PROJECT DATA - single source of truth for the Projects section.
 * Edit anything here; nothing below needs to change.
 *
 * �� OPEN TODOs (only unverified facts were left blank, never guessed) ����������
 * 1. Repo URLs: PCPilot confirmed at github.com/Manchester811/PCPilot.
 *    SafeCut repo is at github.com/Manchester811/OtProject.
 *    EvalAI repo not publicly confirmed.
 * 2. Demo URLs: HF account shows 0 public Spaces; no Space URL confirmed.
 * 3. Images: using existing /assets/ images. ResumeIQ added with resumeiq.jpg.
 * 4. SafeCut description completed from repo evidence.
 * �����������������������������������������������������������������������������
 */

export interface ProjectArchitecture {
  modelType: string;
  datasetOrInput: string;
  metrics: string;
  backendStack: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  status?: string;
  category: string;
  description: string;
  longDescription: string[];
  keyHighlights: string[];
  /** omitted until the real stack is confirmed - the chip row hides if empty */
  technologies?: string[];
  /** omitted until confirmed - the dossier spec panel hides if absent */
  architectureDetails?: ProjectArchitecture;
  image?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "pcpilot",
    title: "PCPilot",
    subtitle: "AI File-Management MCP Server",
    badge: "MCP Server",
    category: "Developer Tools",
    description:
      "Secure Windows filesystem server built with Python and Model Context Protocol (MCP), enabling AI assistants to automate local file operations.",
    longDescription: [
      "PCPilot is a secure Windows filesystem server built with Python and Model Context Protocol (MCP). It lets AI assistants automate local file operations over a controlled, safety-checked interface.",
      "The server exposes 10 filesystem tools with directory allow-listing, path-traversal prevention, canonical-path validation, and protected-file guards. Reads are capped at 5 MB per file with file-type limits, and the whole experience ships as a one-click .mcpb extension with structured logging.",
    ],
    keyHighlights: [
      "10 filesystem tools",
      "Directory allow-listing",
      "Path-traversal prevention",
      "Canonical-path validation",
      "Protected-file guards",
      "5 MB read / file-type limits",
      "One-click .mcpb extension",
      "Structured logging",
    ],
    technologies: ["Python", "MCP", "pathlib"],
    image: "/assets/cybersecurity_ot.jpg",
    githubUrl: "https://github.com/Manchester811/PCPilot",
    liveDemoUrl: undefined,
    architectureDetails: {
      modelType: "Python MCP filesystem server",
      datasetOrInput: "Local Windows filesystem",
      metrics: "10 filesystem tools",
      backendStack: "Model Context Protocol (.mcpb)",
    },
  },
  {
    id: "evalai",
    title: "EvalAI",
    subtitle: "AI-Powered Answer Sheet Evaluator",
    badge: "Multimodal AI",
    status: "Deployed",
    category: "Generative AI",
    description:
      "Multimodal AI application using Gemini 2.0 Flash to evaluate typed and handwritten answer sheets through image uploads.",
    longDescription: [
      "EvalAI is a multimodal AI application that uses Gemini 2.0 Flash to evaluate both typed and handwritten answer sheets through image uploads.",
      "It supports 8 subjects and returns structured JSON output covering grade, accuracy, concept coverage, and feedback. The app is deployed on Hugging Face Spaces.",
    ],
    keyHighlights: [
      "8 subjects supported",
      "Evaluates typed & handwritten sheets via image upload",
      "Structured JSON output: grade, accuracy, concept coverage, feedback",
      "Deployed on Hugging Face Spaces",
    ],
    technologies: ["Python", "Google Gemini API", "Streamlit", "Pillow"],
    image: "/assets/caption_generator.jpg",
    githubUrl: undefined,
    liveDemoUrl: undefined,
    architectureDetails: {
      modelType: "Gemini 2.0 Flash (multimodal)",
      datasetOrInput: "Answer-sheet image uploads",
      metrics: "8 subjects evaluated",
      backendStack: "Streamlit + Hugging Face Spaces",
    },
  },
  {
    id: "safecut",
    title: "SafeCut",
    subtitle: "Graph-Based OT Network Isolation Tool",
    badge: "ICS Security",
    category: "Security Research",
    description:
      "Graph-based operational technology (OT) network isolation tool that models industrial control systems as graphs and computes minimum cut sets for network segmentation.",
    longDescription: [
      "SafeCut is a graph-based tool for isolating operational technology (OT) networks. It models the network topology as a graph and simulates a Modbus ICS environment to identify critical attack paths.",
      "The tool computes minimum vertex/edge cut sets to partition the OT network into isolated zones, measuring isolation effectiveness through connectivity metrics and Modbus traffic flow analysis.",
    ],
    keyHighlights: [
      "Graph-based OT network topology modeling",
      "Modbus ICS protocol simulation environment",
      "Minimum cut set computation for network segmentation",
      "Connectivity and isolation effectiveness metrics",
      "Python implementation with NetworkX",
    ],
    technologies: ["Python", "NetworkX", "Modbus", "Graph Theory"],
    architectureDetails: {
      modelType: "Graph-based network isolation algorithm",
      datasetOrInput: "OT network topology + Modbus device mappings",
      metrics: "Minimum cut sets, isolation zones, connectivity scores",
      backendStack: "Python + NetworkX",
    },
    image: "/assets/project_ecommerce.jpg",
    githubUrl: "https://github.com/Manchester811/OtProject",
    liveDemoUrl: undefined,
  },
  {
    id: "resumeiq",
    title: "ResumeIQ",
    subtitle: "AI-Powered Resume Analyzer & Optimizer",
    badge: "Generative AI",
    status: "In Development",
    category: "AI Applications",
    description:
      "Intelligent resume analysis platform using LLMs to extract skills, experience, and provide ATS optimization recommendations.",
    longDescription: [
      "ResumeIQ leverages large language models to parse and analyze resumes, extracting structured data including skills, experience timeline, education, and project highlights.",
      "The system provides ATS compatibility scoring, keyword optimization suggestions, and role-specific tailoring recommendations to improve job application success rates.",
    ],
    keyHighlights: [
      "LLM-based resume parsing and skill extraction",
      "ATS compatibility scoring algorithm",
      "Keyword optimization and gap analysis",
      "Role-specific tailoring recommendations",
      "Structured JSON output for integration",
    ],
    technologies: ["Python", "Google Gemini API", "LangChain", "PDF Processing"],
    architectureDetails: {
      modelType: "Gemini 2.0 Flash (multimodal) + LangChain",
      datasetOrInput: "Resume PDF/DOCX uploads",
      metrics: "Skill extraction accuracy, ATS score correlation",
      backendStack: "Python + LangChain + Google GenAI SDK",
    },
    image: "/assets/resumeiq.jpg",
    githubUrl: "https://github.com/Manchester811/Resume_analyzer",
    liveDemoUrl: undefined,
  },
];