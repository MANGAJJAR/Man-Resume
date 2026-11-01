export interface Project {
  name: string;
  description: string;
  features: string[];
  tech: string[];
  source?: string;
  link?: string;
  image: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  link: string;
  icon: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  about: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  skills: SkillCategory[];
  projects: Project[];
  socials: SocialLink[];
  resume: string;
}

export const portfolioData: PortfolioData = {
  name: "Man Gajjar",
  title: "AI/ML Engineer (Fresher)",
  tagline: "I build retrieval-augmented generation systems, computer vision pipelines, and deep learning models, seeking an entry-level AI/ML engineer role.",
  location: "Ahmedabad, India",
  about: [
    "I am a Computer Science Engineering student at Lok Jagruti University in Ahmedabad, pursuing my B.Tech after completing a Diploma in Computer Engineering at Government Polytechnic Ahmedabad.",
    "My practical work centers on applied machine learning, natural language processing, and computer vision. I have built a domain-knowledge RAG assistant indexing 8,000+ vector embeddings, a real-time ALPR pipeline using YOLOv8 and EasyOCR, and an image classification system with ResNet50 transfer learning.",
    "I am looking for an entry-level AI/ML engineer role where I can contribute to model development, evaluation, and data pipeline implementation."
  ],
  experience: [
    {
      period: "Jul 2023 — Aug 2023",
      role: "Android Application Development Intern",
      company: "Snapfix",
      description: "Built a responsive product browsing and purchasing app. Optimized loading speed and navigation flow, and tested interface consistency across multiple device form factors and screen sizes.",
      skills: ["Java", "Android UI", "Responsive Design"]
    }
  ],
  education: [
    {
      period: "Jun 2024 — Jun 2027",
      degree: "B.Tech in Computer Science Engineering",
      institution: "Lok Jagruti University",
      location: "Ahmedabad, India"
    },
    {
      period: "Jun 2021 — Jul 2024",
      degree: "Diploma in Computer Engineering",
      institution: "Government Polytechnic Ahmedabad",
      location: "Ahmedabad, India"
    }
  ],
  certifications: [
    "Exploratory Data Analysis for Machine Learning (IBM)",
    "Back-End Development with .NET (Microsoft)",
    "Introduction to HTML, CSS and JavaScript (IBM)"
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "Java"]
    },
    {
      category: "ML/AI",
      items: [
        "TensorFlow",
        "PyTorch",
        "YOLOv8",
        "EasyOCR",
        "Keras",
        "Scikit-learn",
        "XGBoost",
        "LangChain",
        "FAISS",
        "SentenceTransformers",
        "OpenCV",
        "Prompt Engineering"
      ]
    },
    {
      category: "Backend and Apps",
      items: ["FastAPI", "Django", "Streamlit", "Web Scraping"]
    },
    {
      category: "Data and Tools",
      items: ["NumPy", "Pandas", "Matplotlib", "Power BI", "Jupyter"]
    }
  ],
  projects: [
    {
      name: "Domain Knowledge RAG Assistant",
      description: "Domain-specific question answering system that indexes heterogeneous documents into vector embeddings for grounded retrieval with citations.",
      features: [
        "Built document ingestion pipeline processing PDF, MD, and CSV files into 8,000+ vector embeddings using SentenceTransformers and FAISS.",
        "Integrated Gemini and Groq APIs with LangChain for grounded retrieval with document source citations and confidence-score ranking.",
        "Developed a real-time FastAPI querying interface exposing vector store indexing status and low-latency document search."
      ],
      tech: ["LangChain", "FAISS", "SentenceTransformers", "FastAPI", "Python", "Gemini API", "Groq API"],
      source: "https://github.com/MANGAJJAR/RAG",
      image: "/projects/analytics.png"
    },
    {
      name: "Real-Time Automatic License Plate Recognition (ALPR)",
      description: "Real-time computer vision pipeline engineered to accurately detect, preprocess, and transcribe vehicle license plates from live camera feeds.",
      features: [
        "Engineered a real-time ALPR pipeline processing live camera feeds using fine-tuned YOLOv8 plate detection and EasyOCR text extraction.",
        "Implemented an advanced OpenCV preprocessing pipeline (bilateral filtering, Otsu thresholding, and smart padding) to improve character recognition accuracy on noisy, angled plates.",
        "Developed multi-segment spatial reading-order text assembly to accurately stitch split Indian/international registration plates.",
        "Built edge-case resilience including duplicate cooldown filtering, window-close lifecycle management, and failover CSV logging under file-lock conditions."
      ],
      tech: ["Python", "YOLOv8", "EasyOCR", "OpenCV", "PyTorch", "Pandas"],
      source: "https://github.com/MANGAJJAR/Real-Time-Automatic-License-Plate-Recognition-ALPR-",
      image: "/projects/alpr.png"
    },
    {
      name: "Image Classification System",
      description: "Deep learning image classification pipeline utilizing CNN architectures and ResNet50 transfer learning for multi-category recognition.",
      features: [
        "Built CNN architectures and applied ResNet50 transfer learning in TensorFlow and Keras for multi-category image classification.",
        "Implemented data augmentation and hyperparameter tuning pipelines to improve generalization across diverse visual classes.",
        "Integrated OpenCV preprocessing and built an inference workflow with real-time confidence scores."
      ],
      tech: ["TensorFlow", "Keras", "Python", "OpenCV", "NumPy", "Matplotlib"],
      image: "/projects/classification.png"
    },
    {
      name: "Music Player Web Application",
      description: "Web-based streaming application providing responsive audio playback, real-time synchronized lyrics display, and media library management.",
      features: [
        "Developed a responsive audio streaming platform using Django, HTML, CSS, and JavaScript.",
        "Implemented lyric synchronization that aligns displayed lyrics with active audio playback in real time.",
        "Built media management and admin workflows for cataloging tracks, album artwork, and audio assets."
      ],
      tech: ["Django", "Python", "JavaScript", "HTML", "CSS"],
      source: "https://github.com/MANGAJJAR/MusicPlayer-Django",
      image: "/projects/music.png"
    }
  ],
  socials: [
    { name: "GitHub", link: "https://github.com/MANGAJJAR", icon: "github" },
    { name: "LinkedIn", link: "https://www.linkedin.com/in/man-gajjar28/", icon: "linkedin" },
    { name: "Email", link: "mailto:mangajjar44@gmail.com", icon: "email" }
  ],
  resume: "/resume.pdf"
};
