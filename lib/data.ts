export const site = {
  name: "Poorna Chandar Poloju",
  firstName: "Poorna",
  role: "Machine Learning Engineer",
  taglineWords: [
    "Machine Learning Engineer",
    "Generative AI Engineer",
    "LLM & RAG Specialist",
    "Retrieval Systems Builder",
  ],
  email: "poloju.p19@gmail.com",
  phone: "+1 (510) 972-3126",
  location: "Sunnyvale, CA",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  resumeUrl: "#",
  summary:
    "Machine Learning Engineer with 3+ years of experience designing, deploying, and scaling production AI systems across Generative AI, LLMs, Retrieval-Augmented Generation, search, ranking, and recommendation systems. I build enterprise-scale AI applications, experimentation frameworks, and production ML infrastructure that power reliable, secure, and continuously improving customer experiences.",
  bio: [
    "I'm a Machine Learning Engineer specializing in Generative AI, Large Language Models, and Retrieval-Augmented Generation. Over the past three years I've designed and shipped production AI systems that serve millions of customer interactions every month.",
    "My work spans the full ML lifecycle — from embedding-based retrieval architectures and vector search pipelines to fine-tuning transformer models and optimizing inference latency in production. I care deeply about building systems that are not just accurate, but reliable, observable, and fast.",
    "Recently, I've focused on agentic AI workflows, evaluation frameworks for groundedness and hallucination, and cloud-native MLOps that let teams ship and monitor models with confidence.",
  ],
};

export const stats = [
  { label: "Years of Experience", value: 3, suffix: "+" },
  { label: "Latency Reduction", value: 50, suffix: "%" },
  { label: "Engagement Increase", value: 35, suffix: "%" },
  { label: "Manual Ops Reduced", value: 70, suffix: "%" },
];

export const achievements = [
  {
    title: "Production-Scale RAG Systems",
    description:
      "Built embedding-based retrieval and vector search pipelines with FAISS that increased engagement by 35% across large-scale commerce platforms.",
  },
  {
    title: "Inference Optimization",
    description:
      "Optimized transformer inference using ONNX, TorchServe, and NVIDIA Triton, cutting production latency by 50%.",
  },
  {
    title: "MLOps & Observability",
    description:
      "Designed monitoring frameworks with MLflow and drift detection, reducing manual maintenance effort by 60%.",
  },
  {
    title: "High-Availability ML Services",
    description:
      "Delivered real-time inference services with 99.999% uptime under strict latency requirements at eBay scale.",
  },
];

export const timeline = [
  { year: "2024", label: "M.S. Computer Science, William Jessup University" },
  { year: "2023", label: "Joined Shopify — Search & Discovery ML" },
  { year: "2022", label: "B.Tech, Electronics & Communication Engineering" },
  { year: "2021", label: "Machine Learning Engineer at eBay" },
];

export const experience = [
  {
    company: "Shopify",
    role: "Machine Learning Engineer – Search & Discovery",
    period: "Sep 2023 – Present",
    logo: "SH",
    description:
      "Designing and deploying production-grade AI systems supporting search relevance, ranking, recommendation, and retrieval workflows serving millions of customer interactions per month.",
    highlights: [
      "Built Azure-hosted multimodal and LLM-powered applications (GPT-family, LLaMA) for enterprise-scale retrieval and QA, cutting manual operational effort by 70%",
      "Developed embedding-based retrieval architectures and FAISS vector search pipelines, increasing engagement by 35%",
      "Built evaluation frameworks combining semantic similarity, retrieval quality, and groundedness analysis, improving evaluation accuracy by 40%",
      "Implemented agent-style AI workflows integrating retrieval, ranking, and tool-augmented LLM interactions",
      "Optimized transformer inference using ONNX, TorchServe, and NVIDIA Triton, reducing latency by 50%",
    ],
    tech: ["Azure OpenAI", "GPT / LLaMA", "FAISS", "PySpark", "MLflow", "AKS", "ONNX", "Triton"],
  },
  {
    company: "eBay",
    role: "Machine Learning Engineer",
    period: "Jan 2021 – Jun 2022",
    logo: "eB",
    description:
      "Designed and deployed multimodal machine learning systems combining NLP and Computer Vision to improve product understanding and search quality at scale.",
    highlights: [
      "Developed transformer-based embedding, classification, and retrieval models using BERT architectures",
      "Engineered distributed training pipelines with Apache Spark and Hadoop for billion-scale ML workloads",
      "Built feature engineering and ETL pipelines with Databricks and PySpark, improving training throughput",
      "Delivered high-availability inference services with 99.999% uptime under strict latency requirements",
      "Automated feature extraction and data pipelines with Apache Airflow, reducing manual overhead",
    ],
    tech: ["PyTorch", "BERT", "Spark", "Hadoop", "Databricks", "Airflow"],
  },
];

export const skills = [
  { name: "Python", level: 95 },
  { name: "PyTorch", level: 90 },
  { name: "LLMs / GenAI", level: 92 },
  { name: "RAG Systems", level: 90 },
  { name: "Vector Search / FAISS", level: 88 },
  { name: "Azure / AWS", level: 85 },
  { name: "MLOps", level: 87 },
  { name: "Spark / PySpark", level: 83 },
  { name: "Kubernetes / Docker", level: 80 },
  { name: "SQL", level: 88 },
  { name: "NLP", level: 89 },
  { name: "TensorFlow", level: 78 },
];

export const projects = [
  {
    title: "LLM-Powered RAG Assistant",
    description:
      "A Retrieval-Augmented Generation system built on Azure OpenAI and FAISS with hybrid retrieval combining vector search and metadata filtering. Includes a custom evaluation framework measuring groundedness, relevance, and hallucination rate.",
    tags: ["Azure OpenAI", "FAISS", "RAG", "Python", "Evaluation"],
    github: "#",
    demo: "#",
    accent: "from-blue-500/20 to-violet-500/20",
  },
  {
    title: "Agentic Knowledge Assistant",
    description:
      "Multi-step AI agent workflows integrating vector retrieval and tool-augmented LLM reasoning to automate information discovery and generate grounded, contextual responses.",
    tags: ["AI Agents", "LangChain-style Orchestration", "Vector Retrieval", "LLMs"],
    github: "#",
    demo: "#",
    accent: "from-violet-500/20 to-fuchsia-500/20",
  },
  {
    title: "Semantic Search & Ranking Engine",
    description:
      "An embedding-based retrieval and ranking pipeline for e-commerce search, blending dense vector retrieval with traditional ranking signals to improve relevance at scale.",
    tags: ["FAISS", "Ranking", "PySpark", "Recommendation Systems"],
    github: "#",
    demo: "#",
    accent: "from-emerald-500/20 to-blue-500/20",
  },
  {
    title: "Model Monitoring & Drift Detection",
    description:
      "A production observability stack for ML models using MLflow, custom drift detectors, and automated alerting, cutting manual monitoring effort by 60%.",
    tags: ["MLflow", "Observability", "MLOps", "Python"],
    github: "#",
    demo: "#",
    accent: "from-amber-500/20 to-rose-500/20",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Email", href: "mailto:poloju.p19@gmail.com", icon: "mail" },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
