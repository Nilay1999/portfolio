import type {
  Experience,
  ProfileCard,
  SocialLink,
  TechCategory,
  OpenSourceContribution,
} from "@/types";

export const techStack: TechCategory[] = [
  {
    title: "Languages",
    items: [
      { name: "Java" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Go" },
      { name: "Python" },
      { name: "SQL" }, // New: Essential for your DB list
    ],
  },
  {
    title: "Backend Frameworks",
    items: [
      { name: "Spring Boot" },
      { name: "Hibernate" },
      { name: "NestJS" },
      { name: "Express.js" },
      { name: "Serverless Framework" },
      { name: "JUnit / Mockito" }, // New: Shows coding quality
      { name: "Node.js" }, // New: Good to list explicitly
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS Lambda" },
      { name: "Step Functions" },
      { name: "EventBridge" },
      { name: "S3" },
      { name: "SQS" },
      { name: "SNS" },
      { name: "ECS Fargate" },
      { name: "Kinesis" },
      { name: "CloudWatch" }, // New: Essential for monitoring AWS
      { name: "IAM" }, // New: Shows security awareness
      { name: "Docker" },
      { name: "Kubernetes (EKS)" },
      { name: "ArgoCD" },
      { name: "Terraform" },
      { name: "GitLab CI/CD" },
      { name: "LocalStack" }, // New: Great for testing AWS locally
    ],
  },
  {
    title: "Databases & Messaging",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "DynamoDB" },
      { name: "Redis" },
      { name: "RabbitMQ" },
      { name: "Elasticsearch" }, // New: Pairs well with Kinesis/Log processing
    ],
  },
  {
    title: "Engineering Culture", // Renamed from "Other" for more impact
    items: [
      { name: "REST / GraphQL" }, // New: API standards
      { name: "Microservices" }, // New: Architectural pattern
      { name: "Event-Driven Design" }, // New: Crucial for your Kinesis exp
      { name: "Domain-Driven Design" },
      { name: "Saga & CDC Patterns" },
      { name: "Unit & Integration Testing" }, // New: Shows code reliability
      { name: "Grafana" },
      { name: "Prometheus" },
      { name: "Swagger API" },
      { name: "Git" },
      { name: "Agile / Scrum" }, // New: Workflow
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: "Elevation Services",
    role: "Senior Software Engineer",
    type: "Full-time",
    duration: "Sep 2023 — Present",
    current: true,
    achievements: [
      "Built an event-driven ingestion pipeline processing 1M+ XML records through EventBridge → SQS → Lambda, using a strategy pattern to route shipment and order events to their respective APIs, with schema validation, S3 archival, and Aurora metadata persistence for auditability.",
      "Designed and implemented serverless event-driven data pipelines on AWS (Lambda, Step Functions, EventBridge, SQS), owning low-level design for data contracts, retry semantics, and fault-tolerance handling while processing 50k+ events daily at 99.9% reliability.",
      "Built and owned Java Spring Boot microservices for core e-commerce domains including Products, Taxonomy, and Inventory, covering API contracts, Hibernate transaction boundaries, and query optimization under 10k+ concurrent users.",
      "Replaced redundant cross-service polling with a CDC-based async messaging flow using Node.js and SQS, cutting sync latency by 35% and reducing database load across 500+ locations.",
      "Designed an ETL pipeline using the Saga pattern for transactional rollback, concurrent SKU resolution through internal APIs, and automated S3 uploads, processing 50k+ rows per run with retry support for failed records.",
      "Established Datadog monitoring standards through a CloudFormation extension, allowing developers to define monitors, filter queries, and email alerts directly in the serverless stack.",
      "Implemented a custom Backstage plugin for service scaffolding that reduced new service setup from 2 days to 2 hours across 15+ teams, and helped adoption through code reviews and engineering support.",
    ],
    skills: [
      "AWS",
      "Java",
      "Spring Boot",
      "Node.js",
      "Serverless",
      "Saga & CDC",
      "Backstage",
    ],
  },
  {
    company: "Kevit.io",
    role: "Software Developer",
    type: "Full-time",
    duration: "Nov 2022 — Sep 2023",
    achievements: [
      "Migrated authentication from basic JWT to Ory Kratos across 6 NestJS microservices in an NX monorepo on AWS EKS, covering session management, identity flows, and token lifecycle with RabbitMQ for inter-service messaging.",
      "Built Stripe membership payment integration end-to-end, including webhook handling, subscription lifecycle, and failure recovery for 25k+ users.",
      "Integrated Cal.com scheduling and Directus CMS APIs through dedicated microservices, each with isolated RDS databases and REST endpoints.",
      "Handled full user data migration from the legacy backend, writing migration scripts and validating data integrity across 25k+ user records.",
    ],
    skills: [
      "NestJS",
      "AWS EKS",
      "Ory Kratos",
      "Stripe",
      "RabbitMQ",
      "NX Monorepo",
    ],
  },
  {
    company: "Inexture",
    role: "Software Developer",
    type: "Full-time",
    duration: "Jun 2021 — Jul 2022",
    achievements: [
      "Built backend APIs with NestJS and TypeScript, adding a Redis caching layer with custom TTL invalidation that reduced PostgreSQL load by 70% and improved P95 latency from 300ms to 80ms.",
      "Built an internal resource management tool end-to-end using MongoDB and Express.js, covering schema design, business logic, CI/CD, and deployment, saving 20 engineering hours per week.",
    ],
    skills: ["NestJS", "TypeScript", "Redis", "PostgreSQL", "MongoDB"],
  },
];

export const profiles: ProfileCard[] = [
  {
    platform: "GitHub",
    username: "Nilay1999",
    link: "https://github.com/Nilay1999",
    description: "Code enthusiast",
  },
  {
    platform: "LeetCode",
    username: "Nilay0911",
    link: "https://leetcode.com/u/Nilay0911/",
    description:
      "550+ problems solved focusing on Data Structures & Algorithms, and System Design.",
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Nilay1999",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/nilay-parmar-b8b978178/",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Nilay0911/",
    icon: "leetcode",
  },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: "Backstage",
    description:
      "Contributed to Backstage, an open platform for building developer portals. Authored 6 initial commits to enhance the platform's functionality.",
    prUrl: "https://github.com/backstage/backstage/pull/32874",
    commits: 6,
    role: "Contributor",
  },
];
