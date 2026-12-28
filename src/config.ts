export const siteConfig = {
  name: "Ido Pinto",
  title: "AI/ML Research Engineer",
  availability: [
    { text: "🎤 Watch my AI Maven talk on WONDA", href: "https://ai.code-maven.com/accelerating-program-verification-with-small-language-models" },
    "Looking for my next role as an AI/ML research engineer. Let's talk!",
  ],
  description: "Portfolio website of Ido Pinto",
  accentColor: "#475569",
  profileImage: "ido_pinto_profile.png",
  resume: "ido_pinto_cv.pdf",
  social: {
    email: "idop89@gmail.com",
    linkedin: "https://linkedin.com/in/ido-pinto",
    github: "https://github.com/idopinto",
    huggingface: "https://huggingface.co/idopinto",
  },
  aboutMe: [
    "M.Sc. in CS from HUJI, advised by Prof. Guy Katz. My thesis was about getting small language models to help verify programs faster, and it turned into an ICML 2026 paper.",
    "Along the way I built the whole loop myself: data pipelines, training and evals.",
    "These days I'm into RL, evals and fast inference, and building agents reliable enough to actually ship. Looking for my next role, so if that sounds like your team, reach out.",
  ],
  skillCategories: [
    {
      label: "AI / ML",
      subcategories: [
        {
          label: "ML & Data",
          skills: [
            "NumPy",
            "Pandas",
            "SciPy",
            "scikit-learn",
          ],
        },
        {
          label: "NLP & Retrieval",
          skills: [
            "spaCy",
            "SciSpaCy",
            "sentence-transformers",
            "NLTK",
            "FAISS",
          ],
        },
        {
          label: "LLMs & Inference",
          skills: [
            "Transformers",
            "vLLM",
            "OpenAI API",
            "Hugging Face Hub",
          ],
        },
        {
          label: "Training & Fine-Tuning",
          skills: ["PyTorch", "TRL", "PEFT", "Unsloth"],
        },
        {
          label: "Agents",
          skills: ["OpenAI Agents SDK", "DSPy"],
        },
        {
          label: "Experiment Tracking",
          skills: ["W&B", "Weave"],
        },
        {
          label: "Computer Vision",
          skills: ["OpenCV", "Image Processing"],
        },
      ],
    },
    {
      label: "Languages",
      skills: ["Python", "C", "C++", "Java", "SQL"],
    },
    {
      label: "Tools",
      skills: [
        "Git",
        "Linux",
        "Bash",
        "Docker",
        "Slurm",
        "Hydra",
        "Jupyter",
        "Z3",
      ],
    },
  ],
  talks: [
    {
      title: "Accelerating Program Verification with Small Language Models",
      venue: "Code-Maven (online, Zoom)",
      date: "Dec 2026",
      type: "Recorded talk",
      links: [{ label: "Watch talk", href: "https://ai.code-maven.com/accelerating-program-verification-with-small-language-models" }],
    },
    {
      title: "Thesis research: LLMs for program verification",
      venue: "RobustifAI Consortium meeting, hosted by Siemens, Belgium",
      date: "Feb 2026",
      type: "Oral presentation",
      image: "talk_robustifai_belgium.jpg",
      imageAlt: "Ido Pinto presenting his thesis research at the RobustifAI meeting in Belgium",
      links: [],
    },
  ],
  publications: [
    {
      title:
        "Not All Invariants Are Equal: Curating Training Data to Accelerate Program Verification with SLMs",
      authors:
        "Ido Pinto, Yizhak Yisrael Elboher, Haoze Wu, Nina Narodytska, Guy Katz",
      venue: "ICML 2026 (Poster)",
      links: {
        paper: "https://proceedings.mlr.press/v306/pinto26a.html",
        projectPage: "https://idopinto.github.io/wonda-project-page/",
        code: "https://github.com/idopinto/wonda",
        models: "https://huggingface.co/collections/idopinto/wonda-models",
        data: "https://huggingface.co/collections/idopinto/wonda-datasets",
      },
      video: {
        src: "invariant_called_wonda.mp4",
        poster: "invariant_called_wonda.jpg",
        captions: "invariant_called_wonda.vtt",
        title: "An Invariant Called Wonda",
        caption: "The paper as a four-minute cartoon built with Claude Opus 5.6",
      },
    },
  ],
  projects: [
    {
      name: "Verifier-in-the-Loop LLM Agents for Code Repair",
      description:
        "Designed an iterative repair agent pairing a reasoning LLM with a formal verifier on 497 unverified Dafny programs from DafnyBench. Found counterexamples alone did not improve overall repair rates, but combining runs with and without them reached 62.4% (+8 points over either approach).",
      links: {
        report: "https://idopinto.github.io/dafny_agent_lab_report.pdf",
        data: "https://huggingface.co/datasets/idopinto/filtered-dafnybench",
      },
    },
    {
      name: "BioAspire",
      description:
        "Extended the ASPIRE document similarity framework on biomedical retrieval benchmarks. Fine-tuned ModernBERT and gte-Qwen2-1.5B with co-citation contrastive learning and BioNER-based augmentation via ScispaCy and UMLS entity linking.",
      links: {
        code: "https://github.com/idopinto/BioAspire",
        report: "https://idopinto.github.io/BioAspire-NLP-Lab-Report.pdf",
        models: "https://huggingface.co/collections/idopinto/bioaspire",
      },
    },
    {
      name: "DM-ICCL",
      description:
        "Novel in-context learning framework combining curriculum learning with semantic similarity retrieval. Categorized demonstrations by difficulty via a diagnostic pipeline, achieving 5.5% accuracy gains on MCQA benchmarks across Llama-3, Gemma-2, and Phi-3.5.",
      links: {
        code: "https://github.com/imri-sh/DM-ICCL",
        report: "https://github.com/imri-sh/DM-ICCL/blob/main/report.pdf",
      },
    },
  ],
  experience: [
    {
      company: "The Hebrew University of Jerusalem · with VMware Research",
      title: "Graduate Researcher (M.Sc. Thesis), Prof. Guy Katz's lab",
      dateRange: "2024 - 2026",
      bullets: [
        "Led an LLMs-for-program-verification project with VMware Research end-to-end: data curation pipeline, fine-tuning, evaluation, and an ICML 2026 paper (see Publications).",
        "Fine-tuned small language models that matched much larger ones in end-to-end verification time on hard cases (Qwen3-14B vs. GPT-5.2, Qwen3-4B vs. GPT-OSS-120B).",
      ],
    },
    {
      company: "The Hebrew University of Jerusalem",
      title: "Teaching Assistant (Grader)",
      dateRange: "2024 - 2026",
      bullets: [
        {
          text: "Evaluated student assignments and exams and handled grade rebuttals across three semesters",
          subbullets: [
            "Object-Oriented Programming (Fall 2024)",
            "Machine Learning (Spring 2025)",
            "Software Engineering & Communication Networks (Fall 2025)",
          ],
        },
      ],
    },
  ],
  education: [
    {
      school: "The Hebrew University of Jerusalem",
      degree: "Master of Science in Computer Science",
      dateRange: "2024 - 2026",
      achievements: [
        "Advised by Prof. Guy Katz; GPA 97.7 (Cum Laude)",
      ],
      coursework: [
        "Advanced Machine Learning",
        "Bayesian Machine Learning",
        "Advanced Natural Language Processing",
        "Information Theory",
        "Deep Learning & NLP for Accelerating Science "
      ],
    },
    {
      school: "The Hebrew University of Jerusalem",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2020 - 2024",
      achievements: ["GPA 87.2"],
      coursework: [
        "Probability & Statistics",
        "Data Structures & Algorithms",
        "Operating Systems",
        "Communication Networks",
        "Object-Oriented Programming",
        "Machine Learning",
        "Natural Language Processing",
        "Image Processing",
      ],
    },
  ],
};
