/* Everything shown on the site comes from this file.
   Colors live in _globalColor.scss. */

import splashAnimation from "./assets/lottie/splashAnimation";

// Splash screen (off: it delays the first view by two seconds)
const splashScreen = {
  enabled: false,
  animation: splashAnimation,
  duration: 2000
};

// Name in the header logo
const greeting = {
  username: "Rajesh Perumal"
};

// Hero
const hero = {
  title: "Hi, I'm Rajesh",
  subTitle:
    "I build AI agents that do real work in production. At AWS Marketplace, my agents help buyers find, understand and purchase software: tool-calling over MCP, answers grounded in citations, and a human approving every purchase. 18+ years of engineering behind it, from React front ends to serverless AWS.",
  openTo:
    "Open to Applied AI, Forward Deployed and Senior/Staff Full-Stack roles: building agents and the products around them, in Austin or remote.",
  resumeFileName: "Rajesh_Perumal_Resume.pdf"
};

const socialMediaLinks = {
  github: "https://github.com/v-rajeshperumal",
  linkedin: "https://www.linkedin.com/in/vrajeshperumal/",
  gmail: "v.rajeshperumal@gmail.com",
  display: true
};

// Production work
const productionWork = {
  title: "Production work",
  subtitle:
    "Agentic AI and purchase experiences I built and shipped at AWS Marketplace",
  projects: [
    {
      name: "AI Checkout Agent",
      image: require("./assets/images/checkoutAgent.png"),
      problem:
        "Buying software in AWS Marketplace meant finding, configuring and purchasing the right offer step by step.",
      built: [
        "MCP server on Amazon Bedrock AgentCore that lets AI assistants discover, configure and purchase offers",
        "FastAPI agent service around the LLM, with deterministic, state-driven purchase triggers",
        "Cross-account authorization (FAS, KMS, STS AssumeRole); the buyer approves every purchase with a click"
      ],
      results: [
        "Took it from prototype to production; it now powers the AWS Marketplace Procurement agent"
      ],
      stack: ["MCP", "Bedrock AgentCore", "FastAPI", "Python", "IAM/KMS/STS"]
    },
    {
      name: "EULA Agent",
      image: require("./assets/images/eulaAgent.png"),
      problem:
        "Buyers had to read long license agreements to answer specific questions about their terms.",
      built: [
        "Citation-grounded RAG: OpenSearch hybrid search (BM25 + k-NN, Titan embeddings) and a legal-ontology knowledge graph on Amazon Neptune, merged with Reciprocal Rank Fusion",
        "7-stage ingestion on Step Functions, EventBridge and Lambda: LLM extraction, validation, embeddings and graph loading, with PySpark for scheduled re-indexing",
        "Evals against a golden dataset to measure the quality impact of prompt and model changes",
        "A parallel graph retrieval layer on Neo4j and Stardog, running in production"
      ],
      results: [
        "Answers cite the exact clause, so buyers can check them",
        "Lightweight routing sends only clause extraction to Claude Sonnet: up to 40% faster end-to-end inference",
        "The Neo4j and Stardog graph retrieval layer cut context overhead by 35%"
      ],
      stack: [
        "RAG",
        "OpenSearch",
        "Amazon Neptune",
        "SPARQL",
        "Golden-dataset evals",
        "Step Functions",
        "PySpark",
        "Claude Sonnet",
        "Neo4j",
        "Stardog"
      ]
    },
    {
      name: "Composable Procurement",
      image: require("./assets/images/composableProcurement.png"),
      problem: "Marketplace buyers went through two separate purchase flows.",
      built: [
        "One unified, session-based purchase flow in React, TypeScript and XState",
        "Dualstack (IPv4/IPv6) migration of the procurement React widgets, ahead of the AWS Console IPv6 launch"
      ],
      results: [
        "Shipped to every Marketplace customer as one unified purchase workflow",
        "Widget migration delivered in two weeks and rolled out in stages with zero downtime"
      ],
      stack: ["React", "TypeScript", "XState", "AWS CDK", "IPv6"]
    },
    {
      name: "Procurement APIs & Events",
      image: require("./assets/images/procurementApis.png"),
      problem:
        "The procurement page needed server-side APIs, and work that runs after a purchase completes.",
      built: [
        "Server-side RESTful APIs for the AWS Marketplace procurement page in Java with Spring Boot",
        "An asynchronous post-purchase step in Go on Lambda (chosen for cold-start performance), triggered by the purchase event",
        "Go tooling for multi-region AWS CDK deployments"
      ],
      results: [
        "Buyers see the status in the UI and get an email when their purchase completes"
      ],
      stack: ["Java", "Spring Boot", "Go", "AWS Lambda", "AWS CDK"]
    }
  ]
};

// Open source
const openSourceWork = {
  title: "Open source",
  subtitle: "Agent code you can read and run",
  projects: [
    {
      name: "SpecGuard",
      icon: "fas fa-code-branch",
      problem:
        "AI code reviewers can point at the wrong line or report problems that aren't there.",
      built: [
        "An agentic pull-request reviewer in Python with the Strands Agents SDK that checks diffs against a repo's own Markdown specs",
        "An evidence gate: a finding is posted inline only if its quotes match the diff and the spec word for word",
        "A second agent that challenges serious findings, and secret redaction before any text reaches a model"
      ],
      resultLabel: "Status",
      results: [
        "Tests run in CI, with a 35-case golden dataset for evals; live model benchmarks are still to come",
        "Developed with AI coding assistance"
      ],
      stack: ["Python", "Strands Agents", "Evals", "GitHub Actions"],
      link: {
        text: "View SpecGuard on GitHub",
        url: "https://github.com/v-rajeshperumal/agentic-code-reviewer"
      }
    }
  ]
};

// How I build
const principles = {
  title: "How I build",
  subtitle: "The principles behind every agent I put in front of customers",
  items: [
    {
      title: "Tools, not just prompts",
      text: "Agents act through well-defined MCP tools with clear inputs and outputs, so every action is explicit, testable and logged.",
      image: require("./assets/images/patternMcp.png")
    },
    {
      title: "Humans approve what can't be undone",
      text: "The agent prepares the action; a person reviews it and authorizes it. Automation where it helps, a person where it counts.",
      image: require("./assets/images/patternHitl.png")
    },
    {
      title: "Answers you can verify",
      text: "Every response points back to its source, and prompt and model changes are measured against a golden dataset.",
      image: require("./assets/images/patternGrounded.png")
    },
    {
      title: "Secure by design",
      text: "Least-privilege, cross-account access for agent actions, with encryption and short-lived credentials.",
      image: require("./assets/images/patternSecurity.png")
    },
    {
      title: "Fast and cost-aware",
      text: "Measure latency and cost against a baseline, keep context lean, and use the smallest model that does the job well.",
      image: require("./assets/images/patternSpeed.png")
    },
    {
      title: "Built to operate",
      text: "Spec-driven development, security gates in CI/CD, structured logs, alarms and staged rollouts, so an agent can be trusted day after day.",
      image: require("./assets/images/patternOps.png")
    }
  ]
};

// Experience
const experience = {
  title: "Experience",
  roles: [
    {
      role: "Software Development Engineer II",
      company: "Amazon (AWS)",
      badge: require("./assets/images/awsBadge.png"),
      date: "Jun 2022 – Present",
      desc: "Build agentic AI and the purchase experience for AWS Marketplace: the MCP server behind the AWS Marketplace Procurement agent, the citation-grounded EULA Agent, the unified Composable Procurement flow (React, TypeScript, XState) and the procurement page's RESTful APIs in Java with Spring Boot. Moved the procurement React widgets to IPv4/IPv6 dualstack in two weeks, rolled out in stages to all Marketplace customers with zero downtime. Set the team's ESLint configuration and spec-driven rules for its AI coding assistant, and mentored junior engineers on React patterns and testing. Wrote the design documents for Composable Procurement, the IPv6 migration and the EULA Agent, deliver features through spec-driven development with AI sub-agents, and take part in the team's on-call rotation.",
      linkToWork: true
    },
    {
      role: "Senior Software Engineer",
      company: "The Home Depot",
      badge: require("./assets/images/homeDepotBadge.png"),
      date: "Aug 2021 – Jun 2022",
      desc: "Led a platform modernization initiative, setting CI/CD pipeline standards and building reusable HTTP client libraries adopted across engineering teams, while developing distributed services in Java and C# for retail and e-commerce operations. Worked with Elasticsearch as part of the infrastructure modernization."
    },
    {
      role: "Principal Software Engineer",
      company: "Dell Technologies",
      badge: require("./assets/images/dellBadge.png"),
      date: "Jun 2016 – Aug 2021",
      desc: "Led the migration of monolithic applications to cloud-native microservices on Pivotal Cloud Foundry, and built full-stack e-commerce modules with ASP.NET Core and Angular backed by PostgreSQL and SQL Server, including configurable-product pages and a re-engineered product catalog. Used Kafka to stream product-detail change events to Dell.com and the Dell sales application, and worked with Kubernetes for containerized services."
    },
    {
      role: "Senior .NET Developer",
      company: "Valence Health",
      badge: require("./assets/images/valenceBadge.png"),
      date: "Jun 2014 – May 2016",
      desc: "Built claims-processing and member-enrollment applications with ASP.NET MVC 4 and REST APIs for healthcare operations."
    },
    {
      role: "Lead Software Engineer",
      company: "TCS / Humana",
      badge: require("./assets/images/tcsBadge.png"),
      date: "Nov 2008 – May 2014",
      desc: "Built single-page applications with role-based security and WCF SOAP services for Humana's enterprise healthcare workflows in Louisville, KY, after starting in Chennai, India."
    }
  ]
};

// What I build (illustration + icon grid)
const whatIBuild = {
  title: "What I build",
  subtitle: "Agentic AI on AWS, from the first tool call to production",
  icons: [
    {name: "AI Agents", icon: "fas fa-robot"},
    {name: "MCP / Tool Calling", icon: "fas fa-plug"},
    {name: "Multi-Agent Orchestration", icon: "fas fa-network-wired"},
    {name: "Knowledge Graphs", icon: "fas fa-project-diagram"},
    {name: "Vector & Hybrid Search", icon: "fas fa-search"},
    {name: "AWS", icon: "fab fa-aws"},
    {name: "Serverless", icon: "fas fa-bolt"},
    {name: "Python", icon: "fab fa-python"},
    {name: "React", icon: "fab fa-react"},
    {name: "TypeScript / JavaScript", icon: "fab fa-js-square"},
    {name: "Docker", icon: "fab fa-docker"},
    {name: "Databases", icon: "fas fa-database"},
    {name: "Security in CI/CD", icon: "fas fa-user-shield"},
    {name: "Java", icon: "fab fa-java"},
    {name: "Spring Boot", icon: "fas fa-leaf"},
    {name: "Kubernetes", icon: "fas fa-dharmachakra"},
    {name: "Angular", icon: "fab fa-angular"}
  ]
};

// Skills
const skillGroups = {
  title: "Skills",
  groups: [
    {
      name: "Agentic AI",
      skills: [
        "MCP",
        "Bedrock AgentCore",
        "Strands Agents SDK",
        "Multi-agent orchestration",
        "Human-in-the-loop",
        "Agent evals (golden datasets)",
        "Model routing",
        "LLM-based intent routing"
      ]
    },
    {
      name: "Retrieval",
      skills: [
        "RAG",
        "OpenSearch hybrid search (BM25 + k-NN)",
        "Titan embeddings",
        "Reciprocal Rank Fusion",
        "Elasticsearch",
        "Amazon Neptune",
        "SPARQL",
        "Knowledge graphs"
      ]
    },
    {
      name: "AWS & backend",
      skills: [
        "Lambda",
        "Step Functions",
        "EventBridge",
        "CDK",
        "IAM/KMS/STS",
        "FastAPI",
        "Python",
        "Go",
        "Node.js",
        "Docker",
        "Kubernetes",
        "REST APIs",
        "GraphQL",
        "Event-driven architecture"
      ]
    },
    {
      name: "Languages",
      skills: ["Java", "Spring Boot", "C#", ".NET Core", "ASP.NET Core"]
    },
    {
      name: "Data",
      skills: [
        "PostgreSQL",
        "SQL Server",
        "MongoDB",
        "DynamoDB",
        "Kafka",
        "PySpark"
      ]
    },
    {
      name: "Front end & delivery",
      skills: [
        "React",
        "TypeScript",
        "XState",
        "CI/CD security scanning",
        "CloudWatch",
        "Spec-driven development",
        "Angular",
        "Next.js",
        "Jest",
        "React Testing Library",
        "pytest",
        "Playwright"
      ]
    }
  ]
};

// Education
const education = {
  degree: "B.Tech, Information Technology",
  school: "Anna University, Chennai",
  years: "2004 – 2008"
};

// Contact
const contactInfo = {
  title: "Contact",
  subtitle: "Building agents, or hiring someone who does? My inbox is open.",
  email_address: "v.rajeshperumal@gmail.com"
};

// Template sections that are switched off (kept so their files still build)
const openSource = {showGithubProfile: "false", display: false};
const blogSection = {
  title: "",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};
const talkSection = {title: "", subtitle: "", talks: [], display: false};
const podcastSection = {title: "", subtitle: "", podcast: [], display: false};
const twitterDetails = {userName: "twitter", display: false};
const isHireable = false;

export {
  splashScreen,
  greeting,
  hero,
  socialMediaLinks,
  productionWork,
  openSourceWork,
  principles,
  experience,
  whatIBuild,
  skillGroups,
  education,
  contactInfo,
  openSource,
  blogSection,
  talkSection,
  podcastSection,
  twitterDetails,
  isHireable
};
