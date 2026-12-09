import {
  CaseStudy,
  EventItem,
  ExpertiseDomain,
  FrameworkItem,
  PartnerItem,
  PolicyDoc,
  ProductItem,
  ServiceOffering,
  Testimonial,
} from '../types/bapon';

export const COMPANY_INFO = {
  brandName: 'BAPON Technologies',
  legalName: 'BAPON IT Services Ltd',
  indiaLegalName: 'Bapon IT Services India Private Limited',
  companyNumber: '14795862',
  vatNumber: '450818102',
  managingDirector: 'Neeththe Inbaraj',
  mdQuote:
    'As a diligent consulting firm, we take it upon ourselves to work closely with our partners and clients, offering guidance on the ethical and efficient implementation of solutions.',
  logoUrl:
    'https://lirp.cdn-website.com/d6b32392/dms3rep/multi/opt/Color+logo+-+no+background-1920w.png',
  phone: '+44 20 8103 1890',
  email: 'contact@bapon.net',
  privacyEmail: 'dataprotection@bapon.net',
  ukOffice: {
    label: 'United Kingdom Headquarters',
    city: 'Northampton, UK',
    address: 'Victory House, 400 Pavilion Drive, Northampton Business Park, Northampton, NN4 7PA',
  },
  indiaOffice: {
    label: 'India Engineering Centre',
    city: 'Chennai, India',
    address:
      'Plot No. 38, Navasakthi Nagar, Meppur, Nazarethpettai, Tiruvallur, Poonamallee, Chennai, Tamil Nadu, 600123',
  },
  certifications: [
    {
      name: 'Cyber Essentials Plus',
      badge: 'UK Government Backed',
      imageUrl: 'https://irp.cdn-website.com/d6b32392/dms3rep/multi/opt/Asset-4-1920w.png',
    },
    {
      name: 'ISO 27001:2022',
      badge: 'Information Security',
      imageUrl: 'https://irp.cdn-website.com/d6b32392/dms3rep/multi/opt/iso+27001+2022-1920w.webp',
    },
    {
      name: 'ISO 9001',
      badge: 'Quality Management',
      imageUrl: '',
    },
  ],
};

export const SERVICES: ServiceOffering[] = [
  {
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    tagline: 'Portable, high-scalability application engineering',
    headline: 'Comprehensive Application Development, Maintenance, and Support',
    summary:
      'BAPON delivers cutting-edge custom software built for portability, scalability, and faster release cycles across B2B, B2C, and internal operations—backed by value assurance practices from discovery to production.',
    highlights: [
      { title: 'Elevating Your Edge', subtitle: 'Uniting knowledge and quality for competitive advantage' },
      { title: 'Pioneering Niche Solutions', subtitle: 'Unmatched portability and cloud-native scalability' },
      { title: 'Unlocking Innovation', subtitle: 'Differentiated architectures for strategic growth' },
    ],
    capabilities: [
      {
        number: '01',
        title: 'Application Development',
        description:
          'Custom web, mobile, and enterprise applications engineered for rapid feature velocity and exceptional user experience across B2B, B2C, and internal portals.',
      },
      {
        number: '02',
        title: 'CI/CD, DevOps & MLOps',
        description:
          'Automated build, test, and deployment pipelines covering modern DevOps and MLOps workflows for reliable, repeatable software releases.',
      },
      {
        number: '03',
        title: 'Transitioning & Re-Platforming',
        description:
          'End-to-end modernization of legacy software, structured data migration, and re-platforming onto resilient cloud-native stacks.',
      },
      {
        number: '04',
        title: 'Production Support',
        description:
          'Proactive SLA-backed maintenance, observability, and continuous performance optimization for mission-critical production systems.',
      },
    ],
  },
  {
    slug: 'data-analytics-ai',
    title: 'Data Analytics & AI',
    tagline: 'Empowering IT for the Ethical AI Era',
    headline: 'Facilitating Improved, Swifter, Data-Driven Decision Making',
    summary:
      'Enhance enterprise IT with a secure data core, flexible AI model selection, and strict ethical AI standards that govern responsible design, deployment, and continuous operation.',
    highlights: [
      { title: 'Empowering IT for AI', subtitle: 'Secure core, modern data, and smart model selection' },
      { title: 'Ethical AI Implementation', subtitle: 'Responsible governance across design and deployment' },
      { title: 'Hyper-Personalized BI', subtitle: 'Contextual intelligence for tangible business outcomes' },
    ],
    capabilities: [
      {
        number: '01',
        title: 'Generative AI & LLMs',
        description:
          'Drive breakthrough innovation with secure, responsible, and sustainable utilization of Large Language Models and bespoke agentic workflows.',
      },
      {
        number: '02',
        title: 'Business Intelligence',
        description:
          'Enable rapid, precise decisions derived from contextual, hyper-personalized telemetry and executive dashboards.',
      },
      {
        number: '03',
        title: 'Artificial Intelligence',
        description:
          'Establish AI as a core operational pillar—automating routine cognitive tasks and enabling prescriptive decision-making.',
      },
      {
        number: '04',
        title: 'Data Strategy',
        description:
          'Tailored data roadmaps aligned to commercial goals—advancing innovation while minimizing operational risk and protecting client trust.',
      },
    ],
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering',
    tagline: 'Real-time scalability & robust governance',
    headline: 'Empowering Resilient, High-Throughput Data Platforms',
    summary:
      'We architect governed, low-latency data ecosystems that resolve real-time scaling bottlenecks and enable seamless adoption of modern lakehouse and streaming technologies.',
    highlights: [
      { title: 'Robust Data Governance', subtitle: 'Balancing enterprise security with self-service access' },
      { title: 'Real-Time Scale', subtitle: 'Overcoming throughput and low-latency streaming demands' },
      { title: 'Modern Adoption', subtitle: 'Integrating emerging tech into existing data infrastructure' },
    ],
    capabilities: [
      {
        number: '01',
        title: 'Efficient Data Migration',
        description:
          'Transition enterprise datasets from legacy stores to modern platforms while safeguarding integrity and minimizing operational disruption.',
      },
      {
        number: '02',
        title: 'Enhanced Data Accessibility',
        description:
          'Eliminate data silos, enable governed self-service analytics, and unify sources for organization-wide decision-making.',
      },
      {
        number: '03',
        title: 'Modernize Data Platforms',
        description:
          'Re-architect pipelines for elastic scalability, integrating diverse structured and semi-structured feeds into analytical engines.',
      },
      {
        number: '04',
        title: 'Data Quality & Integrity',
        description:
          'Continuous monitoring, automated validation, and anomaly remediation to guarantee trustworthy analytics.',
      },
    ],
  },
  {
    slug: 'quality-assurance',
    title: 'Quality Assurance',
    tagline: 'Manual, automated & total quality management',
    headline: 'Delivering Flawless Performance Across Platforms and Channels',
    summary:
      'Accelerate release velocity without compromising reliability. BAPON combines managed manual and automated testing with holistic Digital Assurance and QA Advisory.',
    highlights: [
      { title: 'Flawless Performance', subtitle: 'Cross-platform verification across web, API, and cloud' },
      { title: 'Accelerated Releases', subtitle: 'Automated regression suites integrated into CI/CD' },
      { title: 'Total Quality Management', subtitle: 'Holistic quality governance tailored to your domain' },
    ],
    capabilities: [
      {
        number: '01',
        title: 'Managed Testing Services',
        description:
          'Comprehensive functional, regression, performance, and security testing to ensure applications excel under real-world conditions.',
      },
      {
        number: '02',
        title: 'Digital Assurance Services',
        description:
          'End-to-end verification across your digital value chain so transformation initiatives align cleanly with business outcomes.',
      },
      {
        number: '03',
        title: 'QA Advisory Services',
        description:
          'Strategic test-process modernization, tooling selection, and shift-left governance to elevate engineering quality organization-wide.',
      },
    ],
  },
  {
    slug: 'consulting',
    title: 'Strategic Consulting',
    tagline: 'Maximize ROI across the business value chain',
    headline: 'Seasoned Architects Guiding Enterprise Transformation',
    summary:
      'Our global consultants bring hands-on business transformation experience across six core domains—providing clear, ethical, ROI-driven recommendations.',
    highlights: [
      { title: 'Seasoned Experts', subtitle: 'Comprehensive perspective across the value chain' },
      { title: 'Expert Guidance', subtitle: 'Informed recommendations from transformation delivery' },
      { title: 'Global Delivery', subtitle: 'UK & India specialist teams aligned to your roadmap' },
    ],
    capabilities: [
      {
        number: '01',
        title: 'Enterprise & Cloud Architecture',
        description: 'Designing resilient multi-cloud blueprints and modular system topologies built for long-term agility.',
      },
      {
        number: '02',
        title: 'Low-Code & Digital Integration',
        description: 'Platform selection and implementation governance across Pega, Appian, ServiceNow, Boomi, and MuleSoft.',
      },
      {
        number: '03',
        title: 'Data Science & Quality Services',
        description: 'Practical AI readiness assessments, governance models, and enterprise QA transformation.',
      },
    ],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'intelligent-automations',
    title: 'Intelligent Automations',
    shortTitle: 'Automation',
    summary:
      'Streamlining processes, maximizing productivity, and powering digital transformation with Generative AI, low-code platforms, RPA, and our Digital Desk solution.',
    bullets: [
      'Generative AI-enhanced intelligent automations for high-productivity app delivery',
      'Digital Desk solution uniting low-code orchestration with RPA and AI/ML',
      'Seamless replacement of legacy systems with agile enterprise low-code platforms',
      'End-to-end ServiceNow HR, employee management, customer service & SAP/GCP integrations',
    ],
    platforms: [
      {
        name: 'Pega',
        slug: 'pega',
        tagline: 'AI-Powered Decisioning & BPM',
        description: 'Scalable cloud case management, real-time customer decisioning, and complex workflow orchestration.',
      },
      {
        name: 'Comidor',
        slug: 'comidor',
        tagline: 'Cloud No-Code/Low-Code & Hyper-Automation',
        description: 'Official partner delivering intelligent BPM, custom workflow apps, and automated UK enterprise integrations.',
      },
      {
        name: 'Newgen',
        slug: 'newgen',
        tagline: 'Unified Digital Transformation',
        description: 'Process automation, content services, and communication management from onboarding to lending.',
      },
      {
        name: 'Appian',
        slug: 'appian',
        tagline: 'Process Automation & Data Fabric',
        description: 'Unifying enterprise data and accelerating mission-critical operational workflows.',
      },
      {
        name: 'Camunda',
        slug: 'camunda',
        tagline: 'Developer-Friendly Process Orchestration',
        description: 'BPMN/DMN workflow orchestration connecting microservices, APIs, and human tasks.',
      },
      {
        name: 'ServiceNow',
        slug: 'service-now',
        tagline: 'Enterprise Workflows, HR & CSM',
        description: 'Consulting, design, implementation, and integrations with SAP and Google Cloud.',
      },
      {
        name: 'Mendix',
        slug: 'mendix',
        tagline: 'Enterprise Low-Code App Delivery',
        description: 'Rapid visual model-driven development for web, mobile, and core system extensions.',
      },
    ],
  },
  {
    id: 'digital-integration',
    title: 'Digital Integration',
    shortTitle: 'Integration',
    summary:
      'Redefining possibilities through omnichannel enablement, full-lifecycle API management, hybrid cloud interoperability, and resilient SOA/ESB/B2B-EDI backbones.',
    bullets: [
      'Full-lifecycle API management, API security, and monetization across hybrid clouds',
      'Hybrid iPaaS interoperability connecting cloud SaaS and on-premises ERPs',
      'SOA enablement, enterprise middleware, ESB, event messaging, and B2B-EDI',
      'Accelerated automated migrations to Boomi via Bapon Migration Studio',
    ],
    platforms: [
      {
        name: 'Boomi',
        slug: 'boomi',
        tagline: 'Leading Cloud-Native iPaaS',
        description: 'Connecting apps, Master Data Hub, and APIs—supercharged by Bapon Migration Studio.',
      },
      {
        name: 'MuleSoft',
        slug: 'mulesoft',
        tagline: 'API-Led Anypoint Connectivity',
        description: 'Enterprise API networks, Mule runtime engineering, and structured migration pathways.',
      },
      {
        name: 'SnapLogic',
        slug: 'snaplogic',
        tagline: 'Generative Integration & Pipelines',
        description: 'Self-service application and data integration at enterprise velocity.',
      },
      {
        name: 'Kong',
        slug: 'kong',
        tagline: 'Cloud-Native API Gateway',
        description: 'High-throughput API gateways, service mesh governance, and developer portals.',
      },
      {
        name: 'WSO2',
        slug: 'wso2',
        tagline: 'Open-Source API & IAM Platform',
        description: 'Flexible API management, enterprise integration, and identity & access management.',
      },
      {
        name: 'Java Integrations',
        slug: 'java-integrations',
        tagline: 'Bespoke JVM Microservices & Connectors',
        description: 'High-performance Spring Boot, Apache Camel, and custom enterprise adapters.',
      },
    ],
  },
  {
    id: 'cloud-transformation',
    title: 'Cloud Transformation',
    shortTitle: 'Cloud',
    summary:
      'Comprehensive multi-cloud consulting tailored to unlock performance, resilience, and cost efficiency across AWS, Microsoft Azure, and Google Cloud.',
    bullets: [
      'Multi-cloud workload placement to optimize performance and reduce cloud spend',
      'Cloud-native modernization with containers, serverless, and IaC automation',
      'ISO 27001:2022 & Cyber Essentials Plus aligned security posture and IAM',
      'Zero-downtime migration from legacy on-premises infrastructure',
    ],
    platforms: [
      {
        name: 'Amazon (AWS)',
        slug: 'aws',
        tagline: 'Official AWS Partner Delivery',
        description: 'High-availability VPC architectures, ECS/EKS, Lambda, secure data lakes, and ML workloads.',
      },
      {
        name: 'Microsoft (Azure)',
        slug: 'azure',
        tagline: 'Enterprise Cloud & Hybrid Identity',
        description: 'Azure Kubernetes Service, Integration Services, Entra ID, and enterprise landing zones.',
      },
      {
        name: 'Google (GCP)',
        slug: 'gcp',
        tagline: 'Data, Kubernetes & Vertex AI',
        description: 'GKE, BigQuery, Cloud Run, and seamless Vertex AI and ServiceNow integrations.',
      },
    ],
  },
  {
    id: 'content-management',
    title: 'Content Management',
    shortTitle: 'CMS & DXP',
    summary:
      'Deliver powerful digital experiences with enterprise CMS platforms engineered for headless, decoupled, and omnichannel B2B/B2C delivery.',
    bullets: [
      'Headless, decoupled, and omnichannel digital experience architectures',
      'Enterprise intranet, partner portal, and high-traffic public web delivery',
      'Seamless CMS re-platforming and legacy migration with minimal disruption',
      'Ongoing production support and performance optimization',
    ],
    platforms: [
      {
        name: 'Liferay',
        slug: 'liferay',
        tagline: 'Enterprise Digital Experience Platform',
        description: 'Robust B2B portals, customer self-service hubs, and role-governed intranets.',
      },
      {
        name: 'Umbraco',
        slug: 'umbraco',
        tagline: 'Flexible Open-Source .NET CMS',
        description: 'Editorial-friendly content management with modern headless API delivery.',
      },
      {
        name: 'Drupal',
        slug: 'drupal',
        tagline: 'Modular High-Traffic Web Architecture',
        description: 'Accessible, multilingual, government-grade digital platforms built for scale.',
      },
    ],
  },
  {
    id: 'data-intelligence',
    title: 'Data Intelligence',
    shortTitle: 'Data & AI',
    summary:
      'Supporting a culture of data-driven decision making with real-time event streaming, scalable lakehouses, cloud warehousing, and managed generative AI.',
    bullets: [
      'Scalable structured and semi-structured cloud data warehousing',
      'Lakehouse analytics and collaborative Spark data engineering',
      'Fault-tolerant, low-latency real-time event streaming architectures',
      'Enterprise LLM deployment, RAG pipelines, and custom ML via Google Vertex AI',
    ],
    platforms: [
      {
        name: 'Snowflake',
        slug: 'data-engineering',
        tagline: 'Cloud Data Warehousing',
        description: 'Elastic, cost-efficient storage and analytics across structured and semi-structured data.',
      },
      {
        name: 'Databricks',
        slug: 'databricks',
        tagline: 'Lakehouse & Spark Analytics',
        description: 'Unified Apache Spark data engineering, collaborative notebooks, and MLflow pipelines.',
      },
      {
        name: 'Apache Kafka',
        slug: 'kafka',
        tagline: 'Real-Time Event Streaming',
        description: 'Fault-tolerant, low-latency event backbones powering real-time analytics.',
      },
      {
        name: 'Google Vertex AI',
        slug: 'DataAndAI',
        tagline: 'Enterprise Generative AI & ML',
        description: 'Production-grade model hosting, fine-tuning, and grounded enterprise AI agents.',
      },
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'bapon-migration-studio',
    name: 'Bapon Migration Studio',
    badge: 'Boomi Accelerator',
    headline: 'Automate Your Migration to Boomi',
    tagline: 'Convert MuleSoft and TIBCO BW6 projects into deployable Boomi components automatically.',
    description:
      'Bapon Migration Studio is a deterministic, rule-based and AI-assisted Boomi Accelerator that eliminates months of manual integration rebuilding. It ingests exported MuleSoft and TIBCO BW6 packages, extracts flows, connectors, and schemas into a canonical intermediate model, and pushes deployable processes, maps, and APIs directly via the Boomi Platform API.',
    pillars: [
      {
        title: 'Analyze & Extract',
        points: [
          'Parses exported MuleSoft & TIBCO BW6 packages to discover flows, connectors, and dependencies',
          'Automated ingestion and structured storage of legacy integration metadata',
        ],
      },
      {
        title: 'Transform Logic',
        points: [
          'Maps legacy projects into a canonical intermediate integration model',
          'Shape-level transformation preserves complex routing and mapping logic',
        ],
      },
      {
        title: 'Generate & Deploy',
        points: [
          'Generates native deployable Boomi processes, maps, connections, and APIs',
          'Direct automated provisioning using Boomi Platform APIs',
        ],
      },
    ],
    outcomes: [
      'Automated Component Generation',
      'Deterministic Rule-Based Pipelines',
      'Shape-Level Transformation',
      'End-to-End Migration Workflow',
    ],
    demoLabel: 'Explore Migration Pipeline',
    accentFrom: 'from-cyan-400',
    accentTo: 'to-blue-600',
  },
  {
    slug: 'skillfulsense',
    name: 'SkillfulSense',
    badge: 'AI Upskilling Platform',
    headline: 'Enhance Your Skillset with SkillfulSense',
    tagline: 'AI-powered skill assessment, personalized learning paths, and integrated Udemy & DataCamp courses.',
    description:
      'SkillfulSense evaluates individual competencies with high accuracy, identifies skill gaps, and builds personalized upskilling tracks. Through strategic integrations with Udemy Business and DataCamp, learners unlock thousands of expert-led courses and hands-on coding labs in a single unified dashboard.',
    pillars: [
      {
        title: 'Develop Essential Skills',
        points: [
          'AI-powered coaching for language fluency, speech clarity, coding proficiency, and cybersecurity',
          'Interactive simulations for leadership, decision-making, and public speaking',
        ],
      },
      {
        title: 'AI-Based Skill Assessment',
        points: [
          'Evaluates technical and communication competencies with structured diagnostics',
          'Dynamically adapts learning tracks based on real-time assessment data',
        ],
      },
      {
        title: 'Udemy & DataCamp Integration',
        points: [
          'Curated access to thousands of Udemy Business & DataCamp courses in one environment',
          'Unified progress tracking and verified certification showcases',
        ],
      },
    ],
    outcomes: [
      'Curated Udemy & DataCamp Access',
      'Unified Progress Telemetry',
      'Verified Skill Certifications',
      'Personalized Team Learning Tracks',
    ],
    demoLabel: 'Explore SkillfulSense',
    accentFrom: 'from-indigo-400',
    accentTo: 'to-violet-600',
  },
  {
    slug: 'skillfulsense-pharmaconsult',
    name: 'SkillfulSense PharmaConsult',
    badge: 'Healthcare AI Simulation',
    headline: 'AI-Powered Simulations for Real-World Pharmacy Consultations',
    tagline: 'Interactive AI patient avatars for clinical communication, safeguarding, and compliance training.',
    description:
      'Built for education providers, healthcare regulators, and pharmacy training bodies, SkillfulSense PharmaConsult lets pharmacists and pharmacy technicians practice realistic consultations with adaptive AI avatars—no scripts, no passive videos, just real conversations safely simulated.',
    pillars: [
      {
        title: 'Scenario Management for Educators',
        points: [
          'Create and customize consultation scenarios aligned to clinical curriculum goals',
          'Adapt complexity across community, hospital, and regulatory settings',
        ],
      },
      {
        title: 'AI Consultation Simulations',
        points: [
          'Covers medicines counselling, safeguarding conversations, conflict handling, and sensitive news',
          'Real-time voice and conversational adaptation from lifelike AI patient avatars',
        ],
      },
      {
        title: 'Automated Feedback & Assessment',
        points: [
          'Structured AI rubrics grading communication clarity, empathy, tone, and conduct',
          'Clinical appropriateness scoring after every simulated interaction',
        ],
      },
    ],
    outcomes: [
      'Real Conversations, Not Role-Play Theatre',
      'Measurable Communication Rubrics',
      'Safe Practice for Difficult Scenarios',
      'Built for Compliance & Public Sector Scale',
    ],
    demoLabel: 'Launch Simulation Preview',
    accentFrom: 'from-emerald-400',
    accentTo: 'to-teal-600',
  },
  {
    slug: 'hyrsense',
    name: 'HyrSense',
    badge: 'AI Talent & Interview Intelligence',
    headline: 'Enhance Your Interview Readiness with HyrSense',
    tagline: 'Realistic AI interview simulations, automated resume parsing, candidate scoring, and instant feedback.',
    description:
      'HyrSense empowers candidates to build interview confidence and helps organizations scale fair, consistent hiring. From automated resume parsing and candidate scoring (deployed for AI4Being) to technical, HR, and behavioural interview simulations, HyrSense delivers objective talent intelligence.',
    pillars: [
      {
        title: 'Practice Real Interviews',
        points: [
          'Role-specific simulations across technical, HR, behavioural, and scenario formats',
          'Tailored to industry, seniority, and job description requirements',
        ],
      },
      {
        title: 'Instant Performance Insights',
        points: [
          'Immediate structured feedback highlighting strengths and targeted growth areas',
          'Track readiness progression across multiple mock interview sessions',
        ],
      },
      {
        title: 'AI Interview Intelligence',
        points: [
          'Evaluates communication clarity, confidence, problem-solving, and role fit',
          'Automated resume parsing, candidate scoring, and seamless interview scheduling',
        ],
      },
    ],
    outcomes: [
      'Realistic Multi-Format Simulations',
      'Instant AI Performance Reports',
      'Automated Resume Parsing & Scoring',
      'Consistent, Objective Talent Evaluation',
    ],
    demoLabel: 'Explore HyrSense',
    accentFrom: 'from-sky-400',
    accentTo: 'to-indigo-600',
  },
  {
    slug: 'sensescript',
    name: 'SenseScript',
    badge: 'AI Conversation Intelligence',
    headline: 'Your Smarter Solution for Transcription & Actionable Insights',
    tagline: 'Real-time meeting transcription, speaker diarisation, context-aware summaries, and smart template autofill.',
    description:
      'SenseScript transforms how teams capture Microsoft Teams meetings and complex consultations. Beyond high-accuracy multilingual transcription and speaker diarisation, it extracts key decisions, action items, and populates structured Word/PDF templates automatically.',
    pillars: [
      {
        title: 'Intelligent Transcription',
        points: [
          'High-accuracy real-time speech-to-text with automatic speaker diarisation',
          'Multilingual support engineered for clear, organized meeting records',
        ],
      },
      {
        title: 'Context-Aware Summarisation',
        points: [
          'Distills decisions, risks, action owners, and key insights automatically',
          'Customizable summary formats tailored to executive, clinical, or agile teams',
        ],
      },
      {
        title: 'Smart Template Autofill',
        points: [
          'Automatically populates pre-designed assessments, reports, and meeting minutes',
          'Seamless Teams meeting capture and downloadable template exports',
        ],
      },
    ],
    outcomes: [
      'Speaker Diarisation & Real-Time Capture',
      'Custom Executive Summary Formats',
      'Automated Document Template Autofill',
      'Seamless Microsoft Teams Integration',
    ],
    demoLabel: 'Explore SenseScript',
    accentFrom: 'from-fuchsia-400',
    accentTo: 'to-purple-600',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kings-trust',
    client: "The King's Trust",
    sector: 'Social Impact & Youth Employability',
    title: 'Responsible Generative AI for National Youth Innovation',
    summary:
      "BAPON partnered with The King's Trust on a Generative AI initiative supporting digital innovation and employability for young people aged 16–30—embedding ethical AI standards, accessibility, and national scalability across delivery environments.",
    impactTags: ['Generative AI', 'Ethical Governance', 'National Scale', 'Accessibility'],
  },
  {
    id: 'ai4being',
    client: 'AI4Being',
    sector: 'AI Recruitment & HR Tech',
    title: 'Scaling HyrSense for Automated Talent Acquisition',
    summary:
      'BAPON engineered and deployed the AI4Being HyrSense platform—combining automated resume parsing, intelligent candidate scoring, and seamless interview scheduling to accelerate hiring cycles and improve match precision.',
    impactTags: ['HyrSense', 'Resume Parsing', 'Candidate Scoring', 'Full Stack AI'],
  },
  {
    id: 'comidor',
    client: 'Comidor',
    sector: 'Enterprise Hyper-Automation SaaS',
    title: 'Expanding Low-Code Platform Architecture & UK Integrations',
    summary:
      'BAPON collaborated closely with Comidor to engineer enhanced platform capabilities, scalable integrations, performance optimizations, and UK enterprise onboarding with minimal operational disruption.',
    impactTags: ['Comidor Low-Code', 'Scalable Architecture', 'Enterprise Integration', 'Support'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'shikha',
    quote:
      "BAPON's innovative approach to AI solutions and their technical expertise set them apart as a leader in the field, driving real business value through intelligent automation and data-driven insights.",
    author: 'Shikha Sharma',
    role: 'Director',
    company: 'AI4being Ltd',
    logoUrl: 'https://irp.cdn-website.com/d6b32392/dms3rep/multi/opt/Ai4being-12f36c61-121h.png',
  },
  {
    id: 'george',
    quote:
      "BAPON's deep knowledge of the Comidor platform and their strategic execution have enabled seamless integration and enhanced business efficiency for our UK clients.",
    author: 'George Fylaktopoulos',
    role: 'CTO',
    company: 'Comidor Ltd',
    logoUrl: 'https://irp.cdn-website.com/d6b32392/dms3rep/multi/opt/Comidor-18f0a04a-4bd8b8fa-115w.png',
  },
  {
    id: 'ashish',
    quote:
      "BAPON's deep understanding of technology and commitment to delivering tailored solutions make them a valuable partner for any business looking to thrive in the digital age.",
    author: 'Ashish Kumar',
    role: 'Director',
    company: 'Web Alliance Limited',
    logoUrl: 'https://irp.cdn-website.com/d6b32392/dms3rep/multi/opt/web-alliance-14363a75-130h.png',
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    name: 'Boomi',
    category: 'iPaaS & Integration',
    description:
      'Leading low-code Integration Platform as a Service connecting cloud and on-premises apps, APIs, and Master Data Hub—accelerated by Bapon Migration Studio.',
  },
  {
    name: 'Comidor SA',
    category: 'Hyper-Automation',
    description:
      'Advanced Cloud No-Code/Low-Code, BPM, and Hyper-Automation technologies for building scalable business apps and intelligent workflows.',
  },
  {
    name: 'Pegasystems (Pega)',
    category: 'AI Decisioning & BPM',
    description:
      'Official technology partner leveraging Pega cloud architecture to streamline end-to-end operations, real-time AI decisioning, and legacy unification.',
  },
  {
    name: 'Amazon Web Services (AWS)',
    category: 'Cloud Infrastructure',
    description:
      'Secure, high-performance enterprise cloud deployments, data lakes, analytics, and machine learning infrastructure with optimized cloud economics.',
  },
  {
    name: 'Newgen Software',
    category: 'Digital Transformation',
    description:
      'Unified low-code platform combining native process automation, content services, and omnichannel communication management.',
  },
  {
    name: 'WSO2',
    category: 'Open-Source API & IAM',
    description:
      'Enterprise-grade API management, integration, and identity & access management across cloud-native and on-premises environments.',
  },
  {
    name: 'DataCamp',
    category: 'Data & AI Upskilling',
    description:
      'Integrated with SkillfulSense to deliver interactive hands-on learning in Python, R, SQL, and modern data science.',
  },
  {
    name: 'Udemy Business',
    category: 'Workforce Learning',
    description:
      'Integrated directly into SkillfulSense to power continuous self-paced technology, leadership, and professional development.',
  },
];

export const FRAMEWORKS: FrameworkItem[] = [
  {
    id: 'cpc-lot-7',
    code: 'CPC Lot 7 · #1 Ranked',
    title: 'CPC Education Professional Services Framework',
    badge: 'Number 1 Ranked Supplier',
    summary:
      'BAPON is the #1 ranked supplier on the CPC Education Professional Services framework under Lot 7: Technology and Integration Services—giving education sector buyers a fast, compliant procurement route.',
    benefits: [
      'Faster access to specialist technology & integration delivery',
      'Fully compliant and recognized UK education procurement route',
      'Reduced procurement overhead for colleges, trusts, and universities',
      'Confidence working with an independently top-ranked supplier',
    ],
    capabilities: [
      'Technology advisory and architectural planning',
      'Systems integration and iPaaS implementation',
      'Digital transformation and cloud modernization',
      'Solution design, technical delivery, and ongoing optimization',
    ],
  },
  {
    id: 'ccs-rm6200',
    code: 'CCS / GCA RM6200',
    title: 'Artificial Intelligence Dynamic Purchasing System',
    badge: 'UK Public Sector AI DPS',
    summary:
      'Supports eligible UK public sector bodies through the Artificial Intelligence DPS (RM6200), covering every stage from early AI discovery and governance readiness to production ML and virtual assistants.',
    benefits: [
      'Structured, compliant public sector buying route for AI',
      'Supports early discovery through full production implementation',
      'Ethical AI governance aligned to UK public sector standards',
    ],
    capabilities: [
      'AI discovery, readiness & data governance consultancy',
      'End-to-end machine learning and virtual assistant implementation',
      'Data, analytics, and intelligent automation delivery',
    ],
  },
  {
    id: 'dwp-fsf-dps2',
    code: 'DWP FSF DPS 2',
    title: 'DWP Flexible Support Fund DPS 2',
    badge: 'Employability & Skills DPS',
    summary:
      'Enables Jobcentre Plus districts and public sector buyers across England, Scotland, and Wales to procure employability, digital skills, and AI-enabled career readiness programmes.',
    benefits: [
      'Compliant commissioning across England, Scotland, and Wales',
      'Combines AI learning platforms (SkillfulSense & HyrSense) with delivery',
      'Focused on measurable workforce and career progression outcomes',
    ],
    capabilities: [
      'Digital skills and employability training programmes',
      'AI-enabled learning, interview readiness & career support',
      'Learner engagement telemetry and community workforce projects',
    ],
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'boomi-world-tour-2026',
    category: 'Technology Conference & Exhibition',
    title: 'Boomi World Tour London 2026',
    location: 'Park Plaza Westminster Bridge, London, UK',
    year: '2026',
    summary:
      'Showcasing Bapon Migration Studio and enterprise iPaaS modernization strategies alongside global Boomi integration leaders.',
  },
  {
    id: 'cpc-awards-2026',
    category: 'Exhibition & Awards',
    title: 'CPC Excellence Awards 2026',
    location: 'The Lowry Hotel, Manchester, UK',
    year: '2026',
    summary:
      'Connecting with UK education procurement leaders and celebrating #1 ranked Lot 7 technology integration partnerships.',
  },
  {
    id: 'creative-careers-2026',
    category: 'Careers Fair & Industry Engagements',
    title: 'Creative Careers Fair 2026',
    location: 'University of West London (UWL), Ealing Campus, London, UK',
    year: '2026',
    summary:
      'Demonstrating HyrSense interview readiness and mentoring emerging talent entering AI, cloud, and software careers.',
  },
  {
    id: 'northants-biz-expo',
    category: 'Business Exhibition & Networking',
    title: 'Northamptonshire Business Exhibition',
    location: 'Wicksteed Park, Kettering, UK',
    year: '2026',
    summary:
      'Engaging regional enterprises from our Northampton headquarters on intelligent automation, cyber resilience, and digital transformation.',
  },
];

export const POLICIES: PolicyDoc[] = [
  {
    slug: 'terms-conditions',
    title: 'Terms & Conditions',
    updated: '2026',
    summary: 'Governing commercial engagements, intellectual property, and digital service usage with BAPON IT Services Ltd.',
    clauses: [
      'Services are delivered by BAPON IT Services Ltd (Registered in England & Wales No. 14795862, VAT No. 450818102).',
      'All project deliverables, SLAs, and licensing terms for proprietary platforms (Bapon Migration Studio, SkillfulSense, HyrSense, SenseScript) are governed by executed Statements of Work.',
      'Site content is provided for informational purposes; unauthorized reproduction of BAPON trademarks or software assets is prohibited.',
    ],
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: '2026',
    summary: 'How BAPON IT Services Ltd collects, safeguards, and processes personal data across our website and AI products.',
    clauses: [
      'We collect only the minimum personal information necessary to respond to client enquiries, deliver contracted services, or process recruitment applications.',
      'All systems operate under ISO 27001:2022 and Cyber Essentials Plus information security controls.',
      'For privacy requests or data subject rights, contact dataprotection@bapon.net.',
    ],
  },
  {
    slug: 'gdpr-policy',
    title: 'GDPR Policy',
    updated: '2026',
    summary: 'Full compliance with UK GDPR and EU GDPR principles regarding lawful processing, transparency, and data security.',
    clauses: [
      'Personal data is processed lawfully, fairly, and transparently for explicit business or contracted delivery purposes.',
      'Data subjects retain full rights of access, rectification, erasure, restriction, and portability via dataprotection@bapon.net.',
      'Cross-border engineering collaboration between our UK HQ and India operations strictly enforces approved data protection safeguards.',
    ],
  },
  {
    slug: 'environmental-policy',
    title: 'Environmental Policy',
    updated: '2026',
    summary: 'Commitment to sustainable software engineering, low-carbon cloud operations, and responsible business practices.',
    clauses: [
      'Prioritizing energy-efficient cloud architectures, right-sized compute workloads, and remote-first collaboration to minimize travel emissions.',
      'Partnering with hyperscalers (AWS, Azure, GCP) committed to renewable-powered data centres.',
      'Continuous review of supplier sustainability and paperless digital workflows.',
    ],
  },
  {
    slug: 'net-zero',
    title: 'Net Zero Policy',
    updated: '2026',
    summary: 'BAPON IT Services Ltd roadmap aligned to UK Government PPN 06/21 carbon reduction commitments.',
    clauses: [
      'Measuring and reporting Scope 1, 2, and key Scope 3 operational emissions across UK and global delivery teams.',
      'Active carbon reduction targets prioritizing green cloud optimization, hybrid working, and sustainable procurement.',
      'Annual progress review overseen by Managing Director Neeththe Inbaraj.',
    ],
  },
];
