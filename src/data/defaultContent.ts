export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  period: string;
  gpa: string | null;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  desc: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface KimiProject {
  title: string;
  description: string;
  url: string;
  tags: string[];
  image: string | null;
}

export interface SiteContent {
  hero: {
    name: string;
    tagline: string;
    description: string;
    description2: string;
    location: string;
    availability: string;
    profilePhoto: string;
    stats: { value: string; label: string }[];
  };
  about: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    coreCompetencies: string[];
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: Certification[];
  research: {
    title: string;
    subtitle: string;
    publicationTitle: string;
    publicationMeta: string;
    publicationPresented: string;
    researchInterests: string[];
    teachingInterests: string[];
  };
  skills: {
    technicalSkills: string[];
    languages: Language[];
    researchMethods: string[];
  };
  kimiPortfolio: KimiProject[];
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    heading: string;
    description: string;
    availability: string;
  };
}

export const defaultContent: SiteContent = {
  hero: {
    name: "Keiday Ali",
    tagline: "Communications and community engagement professional with 10+ years of experience in nonprofit, research, and advocacy settings, specializing in immigration and refugee issues.",
    description: "Proven ability to translate complex research and policy into clear, engaging content across digital and community platforms.",
    description2: "Strong commitment to anti-racism, anti-oppression (ARAO) principles.",
    location: "Toronto, ON",
    availability: "Available for collaborations",
    profilePhoto: "/profile-photo.jpg",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "5", label: "Languages" },
      { value: "2", label: "Degrees" },
      { value: "1", label: "Publication" },
    ],
  },
  about: {
    title: "Researcher, Communicator, and Community Advocate",
    subtitle: "Professional Profile",
    paragraph1: "Experienced in communications strategy support, content development, stakeholder engagement, and program coordination. I bring a unique interdisciplinary perspective to understanding the intersection of technology, migration, and community building.",
    paragraph2: "With a Master's in Immigration & Settlement Studies from Toronto Metropolitan University and a Bachelor's in Communications from Reichman University, my work bridges the gap between academic research and practical community impact.",
    coreCompetencies: [
      "Communications Strategy Implementation",
      "Content Development & Storytelling",
      "Social Media & Digital Communications",
      "Stakeholder Engagement & Community Outreach",
      "Media & Advocacy Communications",
      "Brand Consistency & Messaging",
      "Research Translation & Knowledge Mobilization",
      "Program Coordination & Cross-team Collaboration",
    ],
  },
  experience: [
    {
      id: "research-assistant-cerc",
      role: "Research Assistant",
      org: "Toronto Metropolitan University — Canada Excellence Research Chair (CERC) in Migration",
      location: "Toronto, ON",
      period: "May 2024 – September 2025",
      type: "Full-time",
      bullets: [
        "Contributed to the Highly Skilled Migrants in Global Cities (SKIM) research project examining mobility trajectories of highly skilled migrants",
        "Conducted quantitative and qualitative research including survey design, online ethnography, and digital data collection",
        "Collected and analyzed data from 1,000+ professionals across global cities, focusing on migration patterns and sectoral mobility trends",
        "Performed LinkedIn-based migration network analysis to map professional mobility across multiple continents",
        "Produced written materials supporting dissemination and stakeholder engagement",
      ],
    },
    {
      id: "research-placement-tmcis",
      role: "Graduate Research Placement",
      org: "Toronto Metropolitan Centre for Immigration and Settlement (TMCIS)",
      location: "Toronto, ON",
      period: "May 2024 – September 2024",
      type: "Placement",
      bullets: [
        "Conducted background research and grant preparation for the Metropolis Conference 2025",
        "Designed a prototype framework for TMCIS website redesign, improving accessibility and user experience",
        "Assisted in drafting reports, grant proposals ($50K successful), and promotional materials",
        "Supported planning and promotion of International Refugee Day programming",
        "Contributed to organizational research on workforce evaluation and program development",
      ],
    },
    {
      id: "ccvt",
      role: "Volunteer Counsellor / Program Support & Teaching Assistant (ESL & Digital Literacy)",
      org: "Canadian Centre for Victims of Torture (CCVT)",
      location: "Toronto, ON",
      period: "February 2023 – April 2025",
      type: "Volunteer",
      bullets: [
        "Interpreted and facilitated communication between Arabic, Hebrew, Sudanese languages, and English for survivors of torture",
        "Provided support to 50+ clients through counseling referrals and mentoring programs",
        "Assisted newcomer students in preparing for Canadian Language Benchmark (CLB) and LINC programs",
        "Delivered introductory computer literacy workshops for newcomers",
        "Supported research and evaluation of pilot questionnaires and program assessments",
      ],
    },
    {
      id: "ux-tester",
      role: "UX Tester & User Research Evaluator",
      org: "Independent Platforms",
      location: "Remote",
      period: "September 2023 – Present",
      type: "Contract",
      bullets: [
        "Conduct usability testing and evaluate digital platforms for accessibility and engagement",
        "Evaluate user journeys, accessibility, and interface design using UX and UI evaluation frameworks",
        "Provide structured feedback for Minimum Viable Product (MVP) development and digital optimization",
        "Provide recommendations to improve user experience and content clarity",
      ],
    },
    {
      id: "aso",
      role: "Counsellor & Project Coordinator",
      org: "African Student Organization (ASO)",
      location: "Tel Aviv, Israel",
      period: "2020 – 2022",
      type: "Full-time",
      bullets: [
        "Designed and delivered 20+ workshops and community programs for immigrant youth",
        "Developed outreach strategies and built partnerships with community stakeholders",
        "Led communications efforts for programs, including promotion and participant engagement",
        "Mentored 30+ participants, improving education and employment outcomes",
      ],
    },
    {
      id: "sudanese-centre",
      role: "Facilitator / Media & Community Coordinator",
      org: "Sudanese Community Centre",
      location: "Israel",
      period: "2021 – 2022",
      type: "Part-time",
      bullets: [
        "Coordinated community events and contributed to social media content planning",
        "Delivered public information sessions and facilitated group engagement",
        "Supported communications efforts to increase awareness of community programs",
      ],
    },
    {
      id: "ardc",
      role: "Chair of the Board and Co-Treasurer",
      org: "African Refugees Development Center (ARDC)",
      location: "Israel",
      period: "2014 – 2021",
      type: "Board",
      bullets: [
        "Led Board meetings, monitored and allocated organization's funds with the Audit Committee",
        "Reached out to donors to bring in new and increased funds to support the organization",
        "Developed and implemented training programs on cultural competence and diversity",
        "Supervised the implementation of various projects, including English language training courses for refugees",
        "Completed RSDs (Refugee Status Determination) forms for thousands of clients",
      ],
    },
    {
      id: "amnesty",
      role: "Campaign Advocate and Translator",
      org: "Amnesty International Israel",
      location: "Israel",
      period: "2013 – 2019",
      type: "Volunteer",
      bullets: [
        "Assisted campaigns to raise awareness of refugee rights and issues",
        "Provided intake to assess refugee's eligibility to apply for resettlement to a different country",
        "Assisted applicants in filling out resettlement documentation",
        "Translated weekly newsletters from English to Arabic for publication",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Arts, Immigration and Settlement Studies",
      school: "Toronto Metropolitan University",
      location: "Toronto, Canada",
      period: "2024 – 2025",
      gpa: "3.57 / 4.0",
      details: [
        "Major Research Paper: Housing and Employment Implications in Canada: The Experience of Recent Refugees in the Greater Toronto Area (GTA)",
        "Presented at Immigration and Settlement Studies Graduate Research Forum, 2025",
      ],
    },
    {
      degree: "Bachelor of Arts, Communication (Interactive Communication, Design & Analysis)",
      school: "Reichman University (IDC Herzliya)",
      location: "Herzliya, Israel",
      period: "2020 – 2023",
      gpa: "84.25 / 100",
      details: [
        "Specialization in Interactive Communication Design & Analysis",
      ],
    },
    {
      degree: "Bachelor of Science in Environmental Studies",
      school: "Juba University",
      location: "South Sudan",
      period: "2009 – 2011",
      gpa: null,
      details: [
        "Interrupted due to the breaking up of the country in Sudan",
      ],
    },
  ],
  certifications: [
    { name: "TCPS2: Research Ethics", issuer: "The Tri-Council Policy Statement / Canadian Panel on Research Ethics", year: "2024", desc: "Certification for research involving humans" },
    { name: "International Women's Health & Human Rights", issuer: "Stanford University", year: "2019", desc: "Online course on women's health and human rights globally" },
    { name: "Freedom of Expression in the Age of Globalization", issuer: "Columbia University", year: "2018", desc: "Course on freedom of expression and global media" },
    { name: "Citizen Journalism & Digital Media", issuer: "YaLa Academy for Citizen Journalism, Tel Aviv", year: "2016", desc: "Courses in citizen journalism, social media, video production, and blog writing" },
  ],
  research: {
    title: "Academic Research",
    subtitle: "Research & Scholarship",
    publicationTitle: "Housing and Employment Implications in Canada: The Experience of Recent Refugees in the Greater Toronto Area (GTA)",
    publicationMeta: "Ali, K. (2025). Major Research Paper, Toronto Metropolitan University.",
    publicationPresented: "Presented at Immigration and Settlement Studies Graduate Research Forum, Toronto Metropolitan University, 2025.",
    researchInterests: [
      "Migration and transnational mobility",
      "Refugee integration and settlement",
      "Migration and labour markets",
      "Housing precarity among immigrants and refugees",
      "Digital migration studies and online ethnography",
      "Communication and migration narratives",
      "Migration policy and global cities",
    ],
    teachingInterests: [
      "Migration and diaspora studies",
      "Refugee and settlement policy",
      "Communication and cultural studies",
      "Digital media and migration",
      "Qualitative and mixed-methods research methods",
      "Migration and urban sociology",
    ],
  },
  skills: {
    technicalSkills: [
      "Qualitative & mixed-methods research",
      "Data analysis & policy research",
      "UX/UI design & usability testing",
      "Social media strategy",
      "Canva, AI tools & Mailchimp",
      "Google Analytics",
      "Content management systems",
      "LinkedIn engagement tools",
    ],
    languages: [
      { name: "English", level: "Fluent" },
      { name: "Arabic", level: "Fluent" },
      { name: "Fur", level: "Fluent" },
      { name: "Hebrew", level: "Advanced" },
      { name: "Beria / Zaghawa", level: "Native" },
    ],
    researchMethods: [
      "Qualitative interviews",
      "Survey design",
      "Online ethnography",
      "Digital migration mapping",
      "Literature review & academic writing",
      "Quantitative and thematic analysis",
    ],
  },
  kimiPortfolio: [
    {
      title: "Africa Digital Finance (ADF)",
      description: "A comprehensive pan-African digital finance platform website featuring brand identity, multi-page architecture, 3D interactive tool wall, and legal policy pages. Built with React, TypeScript, and Tailwind CSS.",
      url: "https://5bjmbpfb2uetw.kimi.page/",
      tags: ["React", "TypeScript", "Tailwind CSS", "Multi-Page", "Brand Design"],
      image: "/adf-logo.png",
    },
    {
      title: "Personal Academic Portfolio V3",
      description: "A professional academic portfolio showcasing research experience, education, publications, and community engagement work. Features responsive design and interactive sections.",
      url: "https://2dqofqvb5hw5i.kimi.page/",
      tags: ["Portfolio", "Academic", "Responsive", "Interactive"],
      image: null,
    },
    {
      title: "Interactive Web Experience",
      description: "An interactive web application demonstrating advanced frontend development skills with dynamic user interactions and modern UI/UX patterns.",
      url: "https://gis3vii773b5e.kimi.pro/",
      tags: ["Interactive", "JavaScript", "UI/UX"],
      image: null,
    },
    {
      title: "Creative Web Project",
      description: "A creative web development project showcasing visual design capabilities and frontend engineering with modern web technologies.",
      url: "https://strong-mandazi-318f45.netlify.app/",
      tags: ["Creative", "Visual Design", "Frontend"],
      image: null,
    },
    {
      title: "Web Application Project",
      description: "A fully functional web application demonstrating end-to-end development skills from design to deployment.",
      url: "https://sparkly-zabaione-845fc7.netlify.app/",
      tags: ["Web App", "Full-Stack", "Deployment"],
      image: null,
    },
  ],
  contact: {
    email: "kedy2221@gmail.com",
    phone: "(437) 987-3771",
    location: "Toronto, ON",
    linkedin: "https://linkedin.com/in/keiday2221",
    heading: "Let's Work Together",
    description: "I'm always interested in research collaborations, community projects, consulting opportunities, and roles in migration and settlement sectors.",
    availability: "Available for collaborations",
  },
};
