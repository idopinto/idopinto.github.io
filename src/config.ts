export type Link = { label: string; href: string };

export type ResearchItem = {
  slug: string;
  /** Short name, used on the home page and in lists. */
  name: string;
  /** Full title of a published paper. Falls back to `name`. */
  title?: string;
  /** Set for published papers. Items without it are listed as technical reports. */
  publication?: { authors: string; venue: string; note: string; bibtex: string };
  /** One line for the home page. Items without it are not listed there. */
  tagline?: string;
  summary: string;
  details: string[];
  links: Link[];
};

export type Project = {
  name: string;
  status?: string;
  description: string;
  tags: string[];
  links?: Link[];
};

const me = "Ido Pinto";

const research: ResearchItem[] = [
  {
    slug: "wonda",
    name: "Wonda",
    title:
      "Not All Invariants Are Equal: Curating Training Data to Accelerate Program Verification with SLMs",
    publication: {
      authors: `${me}, Yizhak Yisrael Elboher, Haoze Wu, Nina Narodytska, Guy Katz`,
      venue: "International Conference on Machine Learning (ICML)",
      note: "2026. Poster.",
      bibtex: `@InProceedings{pmlr-v306-pinto26a,
  title     = {Not All Invariants Are Equal: Curating Training Data to Accelerate Program Verification with {SLM}s},
  author    = {Pinto, Ido and Elboher, Yizhak Yisrael and Wu, Haoze and Narodytska, Nina and Katz, Guy},
  booktitle = {Proceedings of the 43rd International Conference on Machine Learning},
  pages     = {98884--98902},
  year      = {2026},
  volume    = {306},
  series    = {Proceedings of Machine Learning Research},
  publisher = {PMLR},
  url       = {https://proceedings.mlr.press/v306/pinto26a.html}
}`,
    },
    tagline: "Small models that speed up program verification. ICML 2026.",
    summary:
      "Automated verifiers need loop invariants to prove a program correct, and finding good ones is slow. Language models can suggest them, but raw verifier output makes poor training data: true, but bloated.",
    details: [
      "We present Wonda, a pipeline that normalizes that output, simplifies it with an LLM, and keeps only what the verifier confirms. Fine-tuned on the result, a 4B model matches GPT-OSS-120B on end-to-end verification time, and a 14B model matches GPT-5.2.",
    ],
    links: [
      { label: "Paper", href: "https://proceedings.mlr.press/v306/pinto26a.html" },
      { label: "Code", href: "https://github.com/idopinto/wonda" },
      { label: "Hugging Face", href: "https://huggingface.co/papers/2603.15510" },
      { label: "Project page", href: "https://idopinto.github.io/wonda-project-page/" },
      {
        label: "Talk",
        href: "https://ai.code-maven.com/accelerating-program-verification-with-small-language-models",
      },
      { label: "Cartoon Film", href: "/invariant_called_wonda.mp4" },
    ],
  },
  {
    slug: "code-repair",
    name: "Code repair agent",
    tagline: "An LLM and a formal verifier, working in a loop.",
    summary:
      "A reasoning model and a formal verifier repair Dafny programs together. Pooling runs with and without counterexamples fixed 62.4% of 497 programs, 8 points more than either alone.",
    details: [
      "The agent proposes proof annotations, the Dafny verifier reports the first failure, and the agent tries again, up to three times.",
      "Showing it counterexamples did not raise the overall repair rate. It changed which programs got repaired, which is why pooling both runs helps.",
    ],
    links: [
      { label: "Report", href: "/dafny_agent_lab_report.pdf" },
      { label: "Dataset", href: "https://huggingface.co/datasets/idopinto/filtered-dafnybench" },
    ],
  },
  {
    slug: "bioaspire",
    name: "BioAspire",
    tagline: "Better search for related biomedical papers.",
    summary: "Document similarity for biomedical papers, fine-tuned on ModernBERT and Qwen2.",
    details: [
      "This extends ASPIRE, a model for comparing scientific papers, to biomedical search. I trained it on papers that are cited together, and tested adding medical entities to the text.",
      "Modern base models gave clear gains. The added entities mostly did not.",
    ],
    links: [
      { label: "Report", href: "/BioAspire-NLP-Lab-Report.pdf" },
      { label: "Code", href: "https://github.com/idopinto/BioAspire" },
      { label: "Models", href: "https://huggingface.co/collections/idopinto/bioaspire" },
    ],
  },
  {
    slug: "dm-iccl",
    name: "DM-ICCL",
    summary:
      "Orders in-context examples by difficulty. 5.5% accuracy gains across Llama-3, Gemma-2 and Phi-3.5.",
    details: [
      "It first maps how hard each example is for the model: easy, ambiguous or hard. Then it picks examples similar to the question and orders them as a small curriculum.",
    ],
    links: [
      { label: "Report", href: "https://github.com/imri-sh/DM-ICCL/blob/main/report.pdf" },
      { label: "Code", href: "https://github.com/imri-sh/DM-ICCL" },
    ],
  },
];

/** While this is empty, the Portfolio page says "Coming soon". */
const portfolio: Project[] = [];

export const siteConfig = {
  name: me,
  title: "AI Research Engineer",
  description:
    "Ido Pinto, AI research engineer. Small language models, evals, and agents.",
  photo: "ido_pinto_avatar.png",
  /** The CV page is drawn from this file at build time, so replacing the PDF is enough. */
  cv: "ido_pinto_cv.pdf",
  social: {
    email: "idop89@gmail.com",
    scholar: "https://scholar.google.com/citations?user=JSb76cgAAAAJ&hl=en",
    github: "https://github.com/idopinto",
    huggingface: "https://huggingface.co/idopinto",
    linkedin: "https://linkedin.com/in/ido-pinto",
    x: "https://x.com/idopinto3",
  },
  /** Paragraphs of HTML. Internal links start with "/". */
  about: [
    'I have an M.Sc. in Computer Science from the Hebrew University of Jerusalem, advised by <a href="https://www.katz-lab.com/">Prof. Guy Katz</a>. My thesis was about getting small language models to help verify programs faster, and it turned into an <a href="/research/wonda/">ICML 2026 paper</a>.',
    "Along the way I built the whole loop myself: data pipelines, training and evals.",
    "These days I'm into RL, evals and fast inference, and building agents reliable enough to actually ship. I'm looking for my next role as an AI Engineer or Research Engineer, so if that sounds like your team, reach out.",
  ],
  research,
  portfolio,
};
