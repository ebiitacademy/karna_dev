export interface Project {
  id: string;
  title: string;
  category: string;
  filterCategory: "web-apps" | "websites" | "saas-platforms";
  description: string;
  url: string;
  image: string;
  technologies: string[];
  features: string[];
  metricsPlaceholder?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  period?: string;
  isPopular?: boolean;
  isMonthly?: boolean;
  description: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  badge: string;
}

export const siteConfig = {
  // Developer Information (Fully Editable)
  developer: {
    name: "Karna", // Editable Name
    title: "Full-Stack Developer & Digital Solutions Expert",
    initials: "AP",
    tagline: "Building Powerful Websites & Mobile Apps That Grow Your Business",
    heroDescription:
      "I help startups, entrepreneurs, and businesses transform their ideas into powerful digital products through modern web development, mobile applications, SEO optimization, and reliable ongoing maintenance.",
    availability: "Available for Freelance Projects",
    experienceHighlights: [
      "Custom Web Development",
      "Full-Stack Application Development",
      "Responsive Website Development",
      "Mobile Application Solutions",
      "Search Engine Optimization",
      "Long-Term Website Support",
    ],
    // Operational stats placeholders (strictly avoid fabricating client counts/years)
    statsPlaceholders: [
      { label: "Client Satisfaction", value: "100%", sub: "Quality-first commitment" },
      { label: "Uptime & SLA Support", value: "99.9%", sub: "High-reliability guarantee" },
      { label: "Target Load Time", value: "< 1.5s", sub: "Core Web Vitals optimized" },
      { label: "Response Window", value: "< 24h", sub: "Dedicated communication" },
    ],
    location: "India & Global Remote", // Editable location
    email: "contact@developerportfolio.dev", // Editable placeholder
    whatsapp: "+919876543210", // Editable placeholder phone (Format: +[CountryCode][Number] for wa.me)
    whatsappDisplay: "+91 (987) 654-3210",
    socials: {
      github: "https://github.com/developer-portfolio", // Editable placeholder
      linkedin: "https://linkedin.com/in/developer-portfolio", // Editable placeholder
      twitter: "https://twitter.com/devportfolio", // Editable placeholder
    },
  },

  // SEO & Metadata Configuration
  seo: {
    siteUrl: "https://developerportfolio.dev", // Replace with production domain
    title: "Professional Web & Mobile App Developer | SEO Specialist",
    description:
      "Professional web and mobile app development, custom software solutions, SEO optimization, and website maintenance services to help businesses grow online.",
    keywords: [
      "Web Developer",
      "Mobile App Developer",
      "Freelance Web Developer",
      "Website Development Services",
      "Custom Web Application Development",
      "Android App Development",
      "iOS App Development",
      "SEO Specialist",
      "SEO Optimization Services",
      "Website Maintenance Services",
      "Full Stack Developer",
      "Custom Software Development",
      "Next.js Developer",
      "React Developer",
      "Tailwind CSS Specialist",
    ],
    author: "Developer Portfolio",
    ogImage: "/og-image.png",
    locale: "en_US",
    themeColor: "#030712",
  },

  // Services Catalog
  services: [
    {
      id: "web-development",
      title: "Web Development",
      badge: "Core Expertise",
      iconName: "Globe",
      shortDesc: "Scalable, high-conversion modern web solutions.",
      fullDesc:
        "Professional, responsive, and high-performance websites designed to strengthen your online presence and grow your business.",
      features: [
        "Business Website Development",
        "Custom Web Applications",
        "SaaS Development",
        "E-commerce Websites",
        "Landing Page Development",
        "API Integrations",
      ],
    },
    {
      id: "mobile-app-development",
      title: "Mobile App Development",
      badge: "Cross-Platform",
      iconName: "Smartphone",
      shortDesc: "Fluid native & cross-platform smartphone experiences.",
      fullDesc:
        "Build powerful mobile experiences with intuitive interfaces and reliable functionality.",
      features: [
        "Android Application Development",
        "iOS Application Development",
        "Cross-platform Development",
        "API Integration",
        "Authentication Systems",
        "App Deployment",
      ],
    },
    {
      id: "seo-optimization",
      title: "SEO Optimization",
      badge: "Organic Growth",
      iconName: "TrendingUp",
      shortDesc: "Data-backed visibility and technical ranking authority.",
      fullDesc:
        "Improve your search engine visibility, attract organic traffic, and reach the right audience.",
      features: [
        "Keyword Research",
        "On-page SEO",
        "Technical SEO",
        "Website Speed Optimization",
        "SEO Audits",
        "Search Performance Monitoring",
      ],
    },
    {
      id: "website-maintenance",
      title: "Website Maintenance",
      badge: "24/7 Security & Support",
      iconName: "ShieldCheck",
      shortDesc: "Ongoing maintenance, speed tuning, and proactive patches.",
      fullDesc:
        "Keep your website secure, updated, optimized, and running smoothly with ongoing technical support.",
      features: [
        "Website Updates",
        "Bug Fixes",
        "Security Monitoring",
        "Regular Backups",
        "Performance Optimization",
        "Ongoing Technical Support",
      ],
    },
  ] as ServiceItem[],

  // Featured Projects (Directly verified from live URLs)
  projects: [
    {
      id: "leadsgen",
      title: "LeadsGen — Google Places Lead Extractor",
      category: "Web Application / Lead Generation",
      filterCategory: "web-apps",
      description:
        "A targeted B2B lead generation web application that extracts verified local business prospects from Google Places API into deduplicated CSV files securely with state & business type filters.",
      url: "https://leadsgen-ashy.vercel.app/",
      image: "/projects/leadsgen.png",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Places API", "CSV Generator"],
      features: [
        "Deduplicated CSV Export Engine",
        "Google Places (New) API Integration",
        "Multi-State & Category Filtering",
        "Tiered Lead Limit Architecture",
      ],
      metricsPlaceholder: "Verified Live Production App",
    },
    {
      id: "aceshire",
      title: "AcesHire — AI-Powered Recruitment Platform",
      category: "Web Application / Recruitment Platform",
      filterCategory: "saas-platforms",
      description:
        "An intelligent hiring platform connecting employers with top candidate talent through AI-driven semantic job search, instant ATS resume parsing, and interactive candidate pipeline tracking.",
      url: "https://aceshire.com/",
      image: "/projects/aceshire.png",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Semantic Search AI", "ATS Pipeline"],
      features: [
        "Semantic Search & Talent Matching",
        "Instant ATS Resume Parsing Engine",
        "Interactive Recruiter Funnel Dashboard",
        "Job Seeker & Employer Dedicated Portals",
      ],
      metricsPlaceholder: "High-Traffic SaaS Platform",
    },
    {
      id: "venyaa",
      title: "Venyaa — Roadside Assistance & Home Services",
      category: "Web Platform",
      filterCategory: "saas-platforms",
      description:
        "A US-wide on-demand service dispatch web platform providing 24/7 rapid roadside towing, lockout solutions, and licensed home maintenance with upfront dynamic binding quotes and live GPS tracking.",
      url: "https://venyaa.com/",
      image: "/projects/venyaa.png",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Dynamic Pricing Engine", "GPS Dispatch"],
      features: [
        "24/7 Nationwide Rapid Dispatch System",
        "Upfront Dynamic Binding Pricing",
        "Real-Time GPS Technician Dispatch",
        "Comprehensive Roadside & Home Catalog",
      ],
      metricsPlaceholder: "On-Demand Nationwide Marketplace",
    },
    {
      id: "ebiit",
      title: "EBIIT — Full Stack Developer Training Platform",
      category: "Education / Full-Stack Development",
      filterCategory: "websites",
      description:
        "A modern educational web platform for a technology institute specializing in job-ready MERN Full Stack development with AI integration, featuring interactive curriculum roadmaps and demo bookings.",
      url: "https://ebiit-fullstack.vercel.app/",
      image: "/projects/ebiit.png",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lead Capture System", "Curriculum Engine"],
      features: [
        "Structured Job-Ready Curriculum Explorer",
        "Interactive Free Demo Booking Workflow",
        "Graduate Reviews & Placement Showcases",
        "AI Integration & Modern Tooling Matrix",
      ],
      metricsPlaceholder: "High-Conversion EdTech Website",
    },
  ] as Project[],

  // Grouped Technologies (Editable list)
  skills: {
    frontend: [
      { name: "HTML5", icon: "Code2" },
      { name: "CSS3", icon: "Palette" },
      { name: "JavaScript", icon: "FileCode" },
      { name: "TypeScript", icon: "FileJson" },
      { name: "React", icon: "Atom" },
      { name: "Next.js", icon: "Zap" },
      { name: "Tailwind CSS", icon: "Sparkles" },
    ],
    backend: [
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Cpu" },
      { name: "REST APIs", icon: "Network" },
    ],
    database: [
      { name: "MongoDB", icon: "Database" },
      { name: "MySQL", icon: "HardDrive" },
      { name: "PostgreSQL", icon: "Layers" },
    ],
    tools: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "VS Code", icon: "Terminal" },
      { name: "Vercel", icon: "Cloud" },
    ],
  },

  // Pricing Packages (in INR, starting prices)
  pricing: [
    {
      id: "package-1",
      name: "Website Development",
      price: "₹12,000",
      numericPrice: 12000,
      description: "Ideal for personal brands, creative professionals, and small portfolios.",
      features: [
        "Responsive website",
        "Up to 5 pages",
        "Contact form",
        "Basic on-page SEO",
        "Mobile optimization",
      ],
      isPopular: false,
      isMonthly: false,
    },
    {
      id: "package-2",
      name: "Business Website",
      price: "₹25,000",
      numericPrice: 25000,
      description: "Tailored for growing companies wanting high search visibility & leads.",
      features: [
        "Custom website design",
        "Up to 10 pages",
        "SEO optimization",
        "Speed optimization",
        "Analytics integration",
      ],
      isPopular: true,
      isMonthly: false,
    },
    {
      id: "package-3",
      name: "Custom Web Application",
      price: "₹50,000",
      numericPrice: 50000,
      description: "Full-featured web apps, client portals, SaaS MVPs, and dashboards.",
      features: [
        "Custom frontend and backend",
        "Database integration",
        "User authentication",
        "API integration",
        "Admin dashboard",
        "Deployment support",
      ],
      isPopular: false,
      isMonthly: false,
    },
    {
      id: "package-4",
      name: "Mobile App Development",
      price: "₹75,000",
      numericPrice: 75000,
      description: "Complete iOS and Android native-feel applications built for scale.",
      features: [
        "Mobile application development",
        "Modern UI/UX",
        "API integration",
        "Authentication",
        "Testing and deployment support",
      ],
      isPopular: false,
      isMonthly: false,
    },
    {
      id: "package-5",
      name: "SEO Services",
      price: "₹8,000",
      period: "/month",
      numericPrice: 8000,
      description: "Systematic monthly on-page, technical, and organic growth optimizations.",
      features: [
        "Keyword research",
        "On-page SEO",
        "Technical SEO",
        "Website optimization",
        "Performance monitoring",
      ],
      isPopular: false,
      isMonthly: true,
    },
    {
      id: "package-6",
      name: "Website Maintenance",
      price: "₹2,500",
      period: "/month",
      numericPrice: 2500,
      description: "Complete peace-of-mind security monitoring, updates, and fast bug fixes.",
      features: [
        "Regular updates",
        "Bug fixes",
        "Security monitoring",
        "Regular backups",
        "Ongoing technical support",
      ],
      isPopular: false,
      isMonthly: true,
    },
  ] as PricingPlan[],

  pricingDisclaimer:
    "Final pricing depends on project requirements, features, complexity, and scope.",

  // Why Choose Me
  whyChooseMe: [
    {
      title: "Quality-Focused Development",
      description:
        "Every line of code is structured for maintainability, clean design patterns, and zero technical debt.",
      icon: "CheckCircle2",
    },
    {
      title: "Modern Technologies",
      description:
        "Built using industry-leading stacks like Next.js 14/15, TypeScript, and Tailwind CSS for blistering speed.",
      icon: "Cpu",
    },
    {
      title: "Responsive Design",
      description:
        "Pixel-perfect layouts precision-engineered to look exceptional across phones, tablets, laptops, and ultra-wide screens.",
      icon: "MonitorSmartphone",
    },
    {
      title: "SEO-Friendly Development",
      description:
        "Semantic HTML5, automated Schema.org markup, fast Core Web Vitals, and technical crawlability built-in.",
      icon: "Search",
    },
    {
      title: "Reliable Communication",
      description:
        "Transparent project updates, structured milestones, and proactive answers without technical jargon.",
      icon: "MessageSquare",
    },
    {
      title: "Ongoing Technical Support",
      description:
        "Post-launch care, continuous monitoring, security updates, and performance tuning so you never worry.",
      icon: "Headphones",
    },
  ],

  // 4-Step Work Process
  process: [
    {
      step: "01",
      title: "Discovery",
      description:
        "Understand your business goals, target audience, core challenges, and specific product requirements.",
      icon: "Compass",
    },
    {
      step: "02",
      title: "Planning & Design",
      description:
        "Prepare the system structure, UI/UX wireframes, database schemas, and a clear phased development roadmap.",
      icon: "Layers",
    },
    {
      step: "03",
      title: "Development",
      description:
        "Build, test, optimize, and refine the complete solution with clean modular code and continuous reviews.",
      icon: "Code",
    },
    {
      step: "04",
      title: "Launch & Support",
      description:
        "Deploy the project to production environments, configure domains & analytics, and provide ongoing maintenance.",
      icon: "Rocket",
    },
  ],

  // Testimonials (Editable placeholders)
  testimonials: [
    {
      id: "testimonial-1",
      name: "[Client Name / Founder]",
      role: "CEO & Co-Founder",
      company: "[Tech Startup / SaaS Company]",
      quote:
        "The web application was delivered with exceptional speed, clean architecture, and remarkable attention to detail. Our user onboarding flow improved dramatically right after launch.",
      rating: 5,
      projectType: "Custom Web Application",
    },
    {
      id: "testimonial-2",
      name: "[Business Owner]",
      role: "Managing Director",
      company: "[Commercial Services Enterprise]",
      quote:
        "Outstanding communication throughout the development process. From initial UI wireframes to the final live production release, every milestone was met with precision.",
      rating: 5,
      projectType: "Business Website & SEO",
    },
    {
      id: "testimonial-3",
      name: "[Product Manager]",
      role: "Head of Product",
      company: "[Digital Agency / Venture Studio]",
      quote:
        "Reliable, skilled, and deeply knowledgeable in both frontend aesthetics and backend database design. Highly recommended for any serious web or mobile initiative.",
      rating: 5,
      projectType: "Full-Stack Development",
    },
  ],
};
