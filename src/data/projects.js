export const projects = [
  {
    id: "poisonshieldai",
    path: "/projects/poisonshieldai",
    title: "PoisonShieldAI",
    subtitle: "Secure Enterprise AI Assistant",
    tag: "Security-First",
    github: "https://github.com/SharvaniLekkala/poisonshieldai",
    tech: ["FastAPI", "LangGraph", "React", "ChromaDB", "Ollama"],
    description: "Enterprise AI assistant defending against prompt injection, memory poisoning, and credential exposure threats.",
    result: "Production-grade security controls with threat detection and dynamic policy enforcement.",
    impact: "Enhanced AI safety for enterprise conversational systems with secure retrieval workflows.",
    sections: [
      {
        title: "Problem",
        content: [
          "Modern AI assistants are exposed to prompt injection and memory poisoning attacks.",
          "PoisonShieldAI addresses security risks with research-driven defense pipelines for enterprise LLM applications."
        ]
      },
      {
        title: "Architecture",
        content: [
          "Modular stack combining FastAPI orchestration, LangGraph routing, React UI, and ChromaDB retrieval.",
          "Multi-layer defense routes content through threat detection, query sanitization, and credential protection."
        ]
      },
      {
        title: "Results",
        content: [
          "Delivered a secure assistant capable of detecting injection patterns and preventing data leakage.",
          "Achieved stronger reliability for enterprise use cases requiring safe model interaction."
        ]
      }
    ]
  },
  {
    id: "multi-engine-retrieval",
    path: "/projects/multi-engine-retrieval",
    title: "Multi-Engine FAQ Retrieval",
    subtitle: "Hybrid Retrieval Architecture",
    tag: "92.06% Accuracy",
    github: "https://github.com/SharvaniLekkala/multi-engine-retrieval",
    tech: ["SBERT", "BERT", "TF-IDF", "InferSent", "FastAPI"],
    description: "Hybrid retrieval combining neural embeddings, semantic search, and lexical ranking for precise FAQ answers.",
    result: "92.06% top-1 accuracy across benchmark FAQ sets.",
    impact: "Improved response quality through multi-strategy retrieval and ensemble methods.",
    sections: [
      {
        title: "Problem",
        content: [
          "Single-strategy retrieval fails when knowledge sources vary in style or domain.",
          "Created hybrid approach combining embedding, semantic, and lexical ranking methods."
        ]
      },
      {
        title: "Hybrid Architecture",
        content: [
          "SBERT and BERT embeddings paired with TF-IDF and InferSent for layered relevance scoring.",
          "Ensemble confidence mechanism selects best candidate based on agreement across retrievers."
        ]
      },
      {
        title: "Results",
        content: [
          "92.06% top-1 accuracy on validation benchmarks.",
          "Ablation studies validated each retrieval engine's contribution to overall performance."
        ]
      }
    ]
  },
  {
    id: "carbontwin",
    path: "/projects/carbontwin",
    title: "CarbonTwin",
    subtitle: "Campus Sustainability Digital Twin",
    tag: "Hackathon 3rd",
    github: "https://github.com/SharvaniLekkala/carbontwin",
    tech: ["React", "TensorFlow", "GeoJSON", "FastAPI", "LSTM"],
    description: "Digital twin forecasting campus emissions with geo-enabled visualization and predictive LSTM modeling.",
    result: "Data-driven sustainability dashboard with actionable carbon forecasts.",
    impact: "Supported campus planning with interactive emission insights and sustainability metrics. GDG Hackathon 3rd Place.",
    sections: [
      {
        title: "Problem",
        content: [
          "Campuses need transparent emission forecasting for sustainable infrastructure decisions.",
          "CarbonTwin models emissions and visualizes results on campus geography in real-time."
        ]
      },
      {
        title: "Forecasting Pipeline",
        content: [
          "LSTM models trained on historical usage data for short-term carbon projections.",
          "Feature engineering handled seasonal variations and consumption patterns."
        ]
      },
      {
        title: "Results",
        content: [
          "Interactive React dashboard with campus maps and emission indicators.",
          "Stakeholders explore carbon reduction scenarios through data-driven planning."
        ]
      }
    ]
  },
  {
    id: "parkinsons-analysis",
    path: "/projects/parkinsons-analysis",
    title: "Parkinson's Disease Analysis",
    subtitle: "Sensor-Based Healthcare ML",
    tag: "Healthcare ML",
    github: "https://github.com/SharvaniLekkala/parkinsons-analysis",
    tech: ["Python", "Time-Series ML", "Signal Processing", "Scikit-Learn"],
    description: "Time-series ML for Parkinson's gait analysis using IMU sensor analytics and clinical feature extraction.",
    result: "Research-grade modeling workflow for healthcare analytics and disease monitoring.",
    impact: "Advanced early detection potential with sensor-driven features and rigorous ML evaluation.",
    sections: [
      {
        title: "Problem",
        content: [
          "Sensor-based analytics provide objective measures for Parkinson's disease motor symptoms.",
          "Developed pipeline translating IMU signals into clinically relevant gait insights."
        ]
      },
      {
        title: "Feature Engineering",
        content: [
          "Temporal and frequency features extracted from each gait cycle including stride and stability markers.",
          "Engineered interpretable measures correlating with disease progression."
        ]
      },
      {
        title: "Results",
        content: [
          "Classification models identify Parkinsonian gait patterns with strong metrics.",
          "Validated model behavior with healthcare analytics best practices."
        ]
      }
    ]
  }

  // PLACEHOLDER: Future Project #5
  // Uncomment and fill in your next project
  // {
  //   id: "project-5",
  //   path: "/projects/project-5",
  //   title: "[Project Name]",
  //   subtitle: "[Project Subtitle]",
  //   tag: "[Achievement/Metric]",
  //   github: "https://github.com/SharvaniLekkala/[repo]",
  //   tech: ["Tech1", "Tech2", "Tech3", "Tech4"],
  //   description: "[Brief description of the project and its technical significance].",
  //   result: "[Quantifiable result or key deliverable].",
  //   impact: "[Business or research impact achieved].",
  //   sections: [
  //     {
  //       title: "Problem",
  //       content: ["[Problem statement]", "[Context and motivation]"]
  //     },
  //     {
  //       title: "Solution",
  //       content: ["[Your approach]", "[Technical details]"]
  //     },
  //     {
  //       title: "Results",
  //       content: ["[Quantitative results]", "[Qualitative outcomes]"]
  //     }
  //   ]
  // }
];