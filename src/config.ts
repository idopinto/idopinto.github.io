export const siteConfig = {
  name: "Ido Pinto",
  title: "AI/ML Research Engineer",
  availability: [
    "I'll be at ICML 2026 in Seoul 🇰🇷. If you're there too, let's connect!",
    "btw, I'm open to work :)",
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
    "M.Sc. in CS from HUJI, advised by Prof. Guy Katz. Interested in LLMs and their applications to formal methods and program verification.",
    "Through my research I've gotten hands-on with the full ML lifecycle. I built a scalable data pipeline for loop invariant generation (accepted @ ICML 2026!). I care a lot about evals, observability, and reproducibility.",
    "These days I'm into RL, LLM inference optimization, and building reliable and useful AI agents. I like bridging research to production, turning ideas that work in a notebook into systems that actually ship. If anything interests you, reach out!",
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
  publications: [
    {
      title:
        "Not All Invariants Are Equal: Curating Training Data to Accelerate Program Verification with SLMs",
      authors:
        "Ido Pinto, Yizhak Yisrael Elboher, Haoze Wu, Nina Narodytska, Guy Katz",
      venue: "ICML 2026 (Poster)",
      description:
        "Introduces WONDA, a data curation pipeline that refines noisy verifier-generated invariants via AST-based normalization and LLM-driven rewriting. Fine-tuning SLMs on this curated data doubles invariant correctness and verified speedup rates; a 4B model matches GPT-OSS-120B utility and approaches GPT-5.2.",
      links: {
        paper: "https://arxiv.org/abs/2603.15510",
        projectPage: "https://idopinto.github.io/wonda-project-page/",
        code: "https://github.com/idopinto/wonda",
        models: "https://huggingface.co/collections/idopinto/wonda-models",
        data: "https://huggingface.co/collections/idopinto/wonda-datasets",
      },
    },
  ],
  projects: [
    {
      name: "Verifier-in-the-Loop LLM Agents for Code Repair",
      description:
        "Designed an iterative repair agent pairing a reasoning LLM with a formal verifier on 497 unverified Dafny programs from DafnyBench. Found counterexamples alone did not improve overall repair rates, but combining runs with and without them reached 62.4% (+8 points over either approach).",
      links: {
        code: "https://github.com/idopinto/dafny-agent",
        report:
          "https://github.com/idopinto/dafny-agent/blob/master/dafny_agent_lab_report.pdf",
        data: "https://huggingface.co/datasets/idopinto/filtered-dafnybench",
      },
    },
    {
      name: "BioAspire",
      description:
        "Extended the ASPIRE document similarity framework on biomedical retrieval benchmarks. Fine-tuned ModernBERT and gte-Qwen2-1.5B with co-citation contrastive learning and BioNER-based augmentation via ScispaCy and UMLS entity linking.",
      links: {
        code: "https://github.com/idopinto/BioAspire",
        report: "https://github.com/idopinto/BioAspire-paper",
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
        "First author of \"Not All Invariants Are Equal\" accepted for poster presentation @ ICML (Seoul, July 2026)",
        "Delivered oral presentation of thesis research @ the RobustifAI Consortium (Siemens, Belgium, Feb 2026)",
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
