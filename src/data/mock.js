// src/data/mock.js - Kirti Bajaj Portfolio Data
export const portfolioData = {
  // Personal Information
  personal: {
    name: "Kirti Bajaj",
    title: "Data Scientist & AI Engineer",
    email: "kirtibajaj333@gmail.com",
    phone: "7261933566",
    location: "Pune, India",
    linkedin: "linkedin.com/in/kirti-bajaj1224",
    github: "KIRTIBAJAJ2002@github.com",
    website: "aspyllp.com"
  },

  // About Section
  about: {
    title: "ABOUT",
    mainText: "I am a Data Scientist with hands-on experience in building AI-powered solutions, including chatbots and ETL pipelines. My expertise in Python, Machine Learning, and cloud technologies like AWS allows me to create efficient and scalable data-driven applications. I am passionate about using technology to solve real-world problems and continuously improving my skills in the field of data science.",
    subText: "My expertise in Python, Machine Learning, and cloud technologies like AWS allows me to create efficient and scalable data-driven applications. I am passionate about using technology to solve real-world problems.",
    highlights: [
      "Data Scientist",
      "AI-powered solutions"
    ]
  },

  experience: {
  title: "EXPERIENCE",
  jobs: [
    {
      id: 1,
      period: "Jan 2025 – Present",
      title: "Technical Content Writer",
      company: "Freelancer, Pune",
      responsibilities: [
        "Collaborated with a Germany-based educational institute to develop customized learning content for a 16-week program.",
        "Designed and created technical project activities and weekly assignments tailored to students’ learning outcomes.",
        "Structured content delivered over a 4-week segment, ensuring alignment with program goals and industry-relevant skills.",
        "Worked closely with instructors to refine content based on feedback, ensuring clarity and applicability."
      ]
    },
    {
      id: 2,
      period: "April 2023 – Oct 2024",
      title: "Jr. Data Scientist",
      company: "Biyani Technologies Pvt. Ltd., Pune",
      responsibilities: [
        "Designed an AI chatbot for answering PDF-based queries using OpenAI embeddings stored in FAISS for fast search.",
        "Built retrieval-augmented generation (RAG) pipelines to deliver accurate and contextual responses.",
        "Developed ETL pipelines for aggregating and processing school-focused news articles.",
        "Implemented ML filters for inappropriate content, stored structured data in SQL, and deployed Docker-based orchestration."
      ]
    },
    {
      id: 3,
      period: "Freelance Project",
      title: "Full-Stack Developer",
      company: "ASPY Website",
      responsibilities: [
        "Developed a responsive website for a Chartered Accountancy LLP using React and Firebase.",
        "Integrated chatbot assistance and a blog section with database connectivity.",
        "Enabled client inquiries and resume submissions through automated form handling.",
        "Deployed website ensuring mobile-friendly navigation and dynamic content updates."
      ]
    }
  ]
}
,

  // Certifications Section
  certifications: {
    title: "CERTIFICATIONS",
    certs: [
      {
        id: 1,
        title: "Full-Stack Data Science",
        issuer: "iNeuron.AI",
        year: "2023",
        credentialId: "INEURON-DS-2023"
      },
      
      {
        id: 2,
        title: "AWS Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2023",
        credentialId: "AWS-CP-2023"
      },
      
    ]
  },

skills: {
  title: "SKILLS",
  categories: [
    {
      id: 1,
      category: "Programming & ML",
      skills: [
        { name: "Python", level: "Expert" },
        { name: "TensorFlow", level: "Intermediate" },
        { name: "Machine Learning", level: "Expert" },
        { name: "NLP", level: "Intermediate" },
        { name: "OpenAI", level: "Intermediate" },
        { name: "FAISS", level: "Intermediate" }
      ]
    },
    {
      id: 2,
      category: "Frameworks & Tools",
      skills: [
        { name: "FastAPI", level: "Intermediate" },
        { name: "Flutter", level: "Beginner" },
        { name: "Flask", level: "Intermediate" },
        { name: "Streamlit", level: "Intermediate" },
        { name: "React", level: "Expert" },
        { name: "Docker", level: "Intermediate" }
      ]
    },
    {
      id: 3,
      category: "Cloud & Database",
      skills: [
        { name: "AWS", level: "Intermediate" },
        { name: "Google Cloud", level: "Intermediate" },
        { name: "Firebase", level: "Intermediate" },
        { name: "SQL", level: "Intermediate" },
        { name: "MongoDB", level: "Intermediate" },
        { name: "PostgreSQL", level: "Intermediate" }
      ]
    },
    {
      id: 4,
      category: "Data & Analytics",
      skills: [
        { name: "Power BI", level: "Intermediate" },
        { name: "MS Excel", level: "Intermediate" },
        { name: "ETL Pipelines", level: "Intermediate" },
        { name: "Web Scraping", level: "Expert" },
        { name: "Pydantic", level: "Intermediate" }
      ]
    }
  ]
}
,

  // Projects Section
  projects: {
  title: "PROJECTS",
  items: [
    {
      id: 1,
      title: "Voice Agent – Varta",
      description: "Real-time voice AI platform with Retrieval-Augmented Generation (RAG).",
      details: [
        "Designed and developed a real-time voice AI platform with RAG using LiveKit Cloud.",
        "Built scalable serverless workflows with AWS Lambda Function URL.",
        "Integrated Flutter frontend hosted on Firebase for cross-platform support.",
        "Managed token-based authentication, API routing, and permissions across AWS, Firebase, and LiveKit.",
        "Enabled end-to-end conversational AI experiences with context-aware responses."
      ],
      tech: "FastAPI • AWS Lambda • Flutter • Firebase • LiveKit • RAG",
      githubUrl: "https://github.com/KIRTIBAJAJ2002/varta",
    },
    {
      id: 2,
      title: "ASPY Website",
      description: "Responsive website for Chartered Accountancy LLP.",
      details: [
        "Developed using React and Firebase, deployed end-to-end.",
        "Integrated a chatbot to assist clients and a blog section for resume capture.",
        "Implemented dynamic content updates and mobile-friendly navigation."
      ],
      tech: "React • Firebase • Chatbot • Database",
      demoUrl: "http://aspyllp.com",
      githubUrl: "https://github.com/KIRTIBAJAJ2002/aspy-website",
      imageUrl: "/images/aspy.jpg"
    },
    {
      id: 3,
      title: "AI Chatbot with RAG",
      description: "PDF-based chatbot using FAISS + OpenAI embeddings.",
      details: [
        "Implemented retrieval-augmented generation pipeline for contextual responses.",
        "Stored embeddings in FAISS for fast semantic search.",
        "Processed PDF content dynamically for query answering."
      ],
      tech: "Python • OpenAI • FAISS • RAG • PDF Processing",
      githubUrl: "https://github.com/KIRTIBAJAJ2002/rag-chatbot",
      imageUrl: "/images/chatbot.jpg"
    },
    {
      id: 4,
      title: "News Feed Aggregator",
      description: "ETL pipeline for school-focused news aggregation.",
      details: [
        "Designed ETL pipelines with web scraping and ML filters.",
        "Validated structured data with Pydantic and stored in SQL.",
        "Deployed Docker-based orchestration for automated updates."
      ],
      tech: "Python • ETL • Web Scraping • Docker • SQL • ML",
      githubUrl: "https://github.com/KIRTIBAJAJ2002/news-aggregator",
      imageUrl: "/images/news.jpg"
    }
  ]
}
,
  // Contact Section
  contact: {
    title: "CONTACT",
    subtitle: "Let's build innovative AI solutions together.",
    highlighted: "innovative",
    methods: [
      {
        id: 1,
        label: "Email",
        value: "kirtibajaj333@gmail.com",
        href: "mailto:kirtibajaj333@gmail.com"
      },
      {
        id: 2,
        label: "LinkedIn",
        value: "linkedin.com/in/kirti-bajaj1224",
        href: "https://linkedin.com/in/kirti-bajaj1224"
      },
      {
        id: 3,
        label: "GitHub",
        value: "KIRTIBAJAJ2002@github.com",
        href: "https://github.com/KIRTIBAJAJ2002"
      },
      
    ]
  },

  // Navigation
  navigation: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certification' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ]
};