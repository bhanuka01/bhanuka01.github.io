export const portfolioData = {
  profile: {
    name: "Bhanuka Dilshan",
    avatar: "/my.jpg",
    role: "Financial Mathematics & Industrial Statistics, University of Ruhuna",
    headline: "Quantitative finance tools and Flutter mobile apps",
    bio: "Final-year Financial Mathematics & Industrial Statistics undergraduate at the University of Ruhuna. I build leakage-controlled ML pipelines, market risk dashboards, and cross-platform Flutter apps.",
    focusAreas: [
      "Financial Mathematics",
      "Industrial Statistics",
      "Machine Learning",
      "Flutter & Dart",
      "Python"
    ],
    stats: [
      { value: "2,000+", label: "Sri Exam downloads" },
      { value: "13", label: "Technical certifications" }
    ]
  },
  socials: {
    github: "https://github.com/bhanuka01",
    linkedin: "https://www.linkedin.com/in/bhanuka2001/",
    youtube: "https://www.youtube.com/@bhanuka_dilsha"
  },
  projects: [
    {
      id: "cse-sl20",
      featured: true,
      title: "CSE S&P SL20 Forecast & Risk Dashboard",
      metric: "11 SL20 equities",
      category: "Quantitative Finance",
      desc: "Interactive Streamlit and Plotly dashboard backed by a pre-registered, leakage-controlled machine learning pipeline studying 11 Colombo Stock Exchange (S&P SL20) equities.",
      tags: ["Python", "Streamlit", "Plotly", "Machine Learning"],
      link: "https://cse-sl20-dashboard.streamlit.app",
      actions: [
        {
          label: "Live dashboard",
          type: "site",
          url: "https://cse-sl20-dashboard.streamlit.app"
        },
        {
          label: "GitHub",
          type: "github",
          url: "https://github.com/bhanuka01/cse-sl20-forecast-dashboard"
        }
      ],
      previewSeries: [
        { ticker: "COMB", returnPct: "+4.2%", risk: "Low", points: [38, 42, 40, 46, 51, 49, 56, 61] },
        { ticker: "JKH", returnPct: "+2.8%", risk: "Moderate", points: [44, 41, 45, 43, 48, 50, 49, 54] },
        { ticker: "HNB", returnPct: "+3.5%", risk: "Low", points: [32, 35, 34, 39, 41, 44, 46, 50] },
        { ticker: "SAMP", returnPct: "-0.9%", risk: "Moderate", points: [52, 50, 53, 49, 48, 47, 49, 46] }
      ]
    },
    {
      id: "sri-exam",
      featured: false,
      title: "Sri Exam — Mobile Exam App",
      metric: "2,000+ downloads",
      category: "Mobile App",
      desc: "Mobile examination platform built with Flutter, enabling institutions to run timed online exams with real-time analytics, auto-grading, and offline support.",
      tags: ["Flutter", "Dart", "REST API", "Play Store Console"],
      link: "https://sriexam.pages.dev/",
      actions: [
        {
          label: "Live site",
          type: "site",
          url: "https://sriexam.pages.dev/"
        },
        {
          label: "Play Store",
          type: "playstore",
          url: "https://play.google.com/store/apps/details?id=com.bhanu.sriexam"
        }
      ]
    },
    {
      id: "adss-platform",
      featured: false,
      title: "ADSS Community Platform",
      metric: "200+ students",
      category: "Web Platform",
      desc: "Web platform used by students at the Actuarial & Data Science Society, University of Ruhuna, for event management, resource sharing, and member dashboards.",
      tags: ["React", "Vite", "Supabase", "GitHub Actions"],
      link: "https://adssruhuna.vercel.app/",
      actions: [
        {
          label: "Live site",
          type: "site",
          url: "https://adssruhuna.vercel.app/"
        },
        {
          label: "GitHub",
          type: "github",
          url: "https://github.com/bhanuka01/society-management"
        }
      ]
    }
  ],
  experiences: [
    {
      company: "ADSS Ruhuna — Actuarial & Data Science Society, University of Ruhuna",
      location: "Matara, Sri Lanka",
      type: "Part-time",
      duration: "2 yrs",
      roles: [
        {
          title: "Vice President, Marketing",
          period: "Nov 2025 – Nov 2026",
          duration: "1 yr",
          skills: ["Leadership", "Marketing Strategy", "Social Media Marketing", "Content Strategy"]
        },
        {
          title: "Marketing Team Member",
          period: "Dec 2024 – Nov 2025",
          duration: "1 yr",
          skills: ["Team Collaboration", "Social Media Marketing", "Content Creation"]
        }
      ]
    }
  ],
  education: [
    {
      institution: "University of Ruhuna",
      degree: "BSc (Hons) in Financial Mathematics and Industrial Statistics",
      period: "2023 – 2027",
      skills: ["Microsoft Excel", "R", "Financial Mathematics"]
    }
  ],
  certifications: [
    {
      title: "KodeKloud Engineer — Git (Level 1)",
      issuer: "KodeKloud",
      date: "Dec 2025",
      credentialId: "b3cb6f66-557d-4fd2-8165-8ec161504a19",
      skills: ["Git", "Version Control"]
    },
    {
      title: "Neo4j Fundamentals",
      issuer: "Neo4j",
      date: "Oct 2025",
      credentialId: "250363cb-557f-42a6-818d-a1ac45650547",
      skills: ["Neo4j", "Cypher", "Graph Databases"]
    },
    {
      title: "Astronomer Certification: DAG Authoring for Apache Airflow 3",
      issuer: "Astronomer",
      date: "Oct 2025",
      credentialId: "9cf685d8-2f24-40d0-82da-844dd15d53d2",
      skills: ["Apache Airflow", "DAG Authoring", "Data Orchestration"]
    },
    {
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI",
      date: "Jul 2025",
      skills: ["Machine Learning", "Regression Analysis", "Classification"]
    },
    {
      title: "Introduction to Containerization",
      issuer: "CoDeKu DevOps Academy",
      date: "Jun 2025",
      credentialId: "WGm0kkHzyz8SVWiWMmMG",
      skills: ["Containerization", "Docker"]
    },
    {
      title: "AWS Educate Introduction to Cloud 101",
      issuer: "Amazon Web Services",
      date: "Jun 2025",
      skills: ["Cloud Computing", "AWS"]
    },
    {
      title: "Navigate the Linux File System",
      issuer: "Udemy",
      date: "Jun 2025",
      skills: ["Linux"]
    },
    {
      title: "Analyze and Visualize Looker Data",
      issuer: "Google",
      date: "Jun 2025",
      skills: ["Google Cloud", "Looker"]
    },
    {
      title: "BigQuery for Data Analysts",
      issuer: "Google Cloud Skills Boost",
      date: "May 2025",
      credentialId: "16188880",
      skills: ["BigQuery", "SQL"]
    },
    {
      title: "Prepare to maintain SQL Server-based databases on Azure",
      issuer: "Microsoft",
      date: "May 2025",
      skills: ["Azure", "SQL Server"]
    },
    {
      title: "Learning AI Through Visualization",
      issuer: "Columbia+",
      date: "May 2025",
      credentialId: "143948140",
      skills: ["Data Visualization", "Machine Learning"]
    },
    {
      title: "Intro to Programming",
      issuer: "Kaggle",
      date: "May 2025",
      skills: ["Python"]
    },
    {
      title: "Introduction to Data Analytics on Google Cloud",
      issuer: "Google",
      date: "May 2025",
      credentialId: "15841167",
      skills: ["Google Cloud", "Data Analytics", "SQL"]
    }
  ],
  videos: [
    {
      title: "විනාඩි 4න් මුල්ම Machine Learning Model එක හදමු! (Python)",
      duration: "3:57",
      language: "Sinhala",
      tag: "Machine Learning",
      link: "https://www.youtube.com/watch?v=a5ZNAAGxtfs"
    },
    {
      title: "GitHub for Beginners: Complete Setup Guide (Sinhala)",
      duration: "9:28",
      language: "Sinhala",
      tag: "GitHub",
      link: "https://www.youtube.com/watch?v=azi8fQiy9k0"
    },
    {
      title: "නොමිලේ ChatGPT ඔයගෙ PC /Laptop එකෙ install කරමු. ollama sinhala",
      duration: "2:37",
      language: "Sinhala",
      tag: "Local AI",
      link: "https://www.youtube.com/watch?v=OjXTsL1TQRg"
    }
  ],
  contact: {
    email: "hello@bhanukadilshan.me",
    linkedin: "https://www.linkedin.com/in/bhanuka2001/",
    github: "https://github.com/bhanuka01",
    headline: "Start a conversation",
    desc: "Open to data science internships, quantitative research collaborations, and Flutter development work."
  }
};
