export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'indigo' | 'cyan' | 'emerald';
  items: SkillItem[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'source' | 'process' | 'storage' | 'orchestrate';
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  category: 'Data Analytics' | 'Data Engineering' | 'Streaming & Cloud' | 'AI & Computer Vision';
  role: string;
  period: string;
  shortDescription: string;
  problemStatement: string;
  myContribution: string;
  technicalApproach: string;
  implementationDetails: string[];
  technologies: string[];
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  has3DTopology?: boolean;
  topologyKind?: 'medallion' | 'streaming' | 'vision';
  links: {
    label: string;
    url: string;
    kind: 'github' | 'paper';
  }[];
  documentedOutcome: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface EngineeringStep {
  step: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Mujahid Ghouse Mohamed',
  initials: 'MGM',
  role: 'Data Analyst & Data Engineer',
  headline: 'Data Analyst & Data Engineer | Power BI · SQL · Python · PySpark',
  location: 'Abu Dhabi, UAE',
  email: 'gmmujahid2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mujahid-ghouse-mohamed',
  github: 'https://github.com/MujahidGhouseMohamed/',
  cvPath: '/Mujahid_Ghouse_Mohamed_CV.pdf',
  cvFileName: 'Mujahid_Ghouse_Mohamed_CV.pdf',
  photoPath: '/profile.jpeg',
  heroIntro:
    'B.Tech graduate in Artificial Intelligence and Data Science (Pondicherry University, 8.63 CGPA, First Class with Distinction) with hands-on experience analyzing data and building interactive Power BI dashboards, alongside ETL pipelines, streaming architectures, and cloud data workflows using SQL, Excel, DAX, Python, PySpark, Databricks, Apache Airflow, Kafka, and Microsoft Azure.',
  availability: 'Open to entry-level & graduate roles in Data Analytics, Data Engineering, Business Intelligence, and Cloud Data',
} as const;

export const ABOUT = {
  paragraphs: [
    'I hold a B.Tech in Artificial Intelligence and Data Science from Pondicherry University (SMVEC), graduating with a CGPA of 8.63 and First Class with Distinction. Based in Abu Dhabi, UAE, I am pursuing opportunities in both Data Analytics and Data Engineering.',
    'My project work spans interactive Power BI reporting, data modeling, and business-focused analysis as well as batch ETL pipelines, distributed processing, cloud warehousing, and real-time event streaming. I use Power BI, DAX, Excel, SQL, and Python for analytics, alongside PySpark, Databricks, Delta Lake, Apache Airflow, Kafka, PostgreSQL, Snowflake, and Microsoft Azure for data engineering.',
    'I approach data work by first understanding the question and source data, then validating and modeling it carefully. I build dashboards that make operational trends clear and pipelines that produce reliable, reusable data. Alongside analytics and engineering projects, I led the AI-powered smart parking research project and authored a paper published in Springer Nature’s AISR series.',
    'I am looking to contribute to a team that turns data into useful insights and dependable data products, while continuing to grow across analytics, business intelligence, and modern data platforms.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech AI & Data Science' },
    { label: 'University', value: 'Pondicherry University (SMVEC)' },
    { label: 'Standing', value: '8.63 CGPA · First Class with Distinction' },
    { label: 'Location', value: 'Abu Dhabi, UAE' },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Querying',
    subtitle: 'Core languages for analysis, data transformations, and relational querying',
    accent: 'sky',
    items: [
      { name: 'Python', note: 'ETL scripting, PySpark jobs & API services' },
      { name: 'SQL', note: 'Data analysis, transformations & relational queries' },
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering & Streaming',
    subtitle: 'Distributed processing, medallion lakehouse, workflow orchestration & live ingestion',
    accent: 'cyan',
    items: [
      { name: 'PySpark', note: 'JDBC ingestion, joins & cleaning' },
      { name: 'Databricks', note: 'Bronze / Silver / Gold Delta workflows' },
      { name: 'Delta Lake', note: 'Layered Lakehouse tables' },
      { name: 'Apache Airflow', note: 'DAG orchestration & scheduling' },
      { name: 'Apache Kafka', note: 'Real-time event streaming' },
      { name: 'Azure Event Hubs', note: 'Managed cloud event ingestion' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Transactional stores, cloud data warehousing, and data lake storage',
    accent: 'indigo',
    items: [
      { name: 'PostgreSQL', note: 'Relational source via JDBC' },
      { name: 'MySQL', note: 'Relational database querying' },
      { name: 'Snowflake', note: 'Cloud analytical target warehouse' },
      { name: 'Azure ADLS Gen2', note: 'Scalable cloud data lake storage' },
    ],
  },
  {
    id: 'analytics-cloud',
    title: 'Analytics, BI & Project Libraries',
    subtitle: 'Business intelligence, statistical analysis, cloud, and project tools',
    accent: 'emerald',
    items: [
      { name: 'Power BI', note: 'Interactive dashboards & data modeling' },
      { name: 'DAX', note: 'Measures for delivery and fulfillment analysis' },
      { name: 'Excel', note: 'Spreadsheet-based analysis and reporting' },
      { name: 'Microsoft Azure', note: 'Event Hubs & ADLS Gen2 integration' },
      { name: 'Pandas & NumPy', note: 'Data manipulation & numerical computing' },
      { name: 'EDA & Data Cleaning', note: 'Profiling, null handling & validation' },
      { name: 'Statistical Analysis & Visualization', note: 'Quantitative analysis & reporting' },
      { name: 'FastAPI & Logistic Regression', note: 'Real-time prediction service' },
      { name: 'YOLOv8 · OpenCV · EasyOCR · DeepSORT', note: 'Real-time computer vision pipeline' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'supply-chain-dashboard',
    slug: 'supply-chain-performance-dashboard',
    title: 'Supply Chain Performance Dashboard',
    category: 'Data Analytics',
    role: 'Power BI Developer',
    period: 'Independent Project',
    shortDescription:
      'Interactive Power BI dashboard analysing 100 orders to track on-time, in-full, and OTIF delivery performance and compare fulfillment trends across warehouses, transport modes, and months.',
    problemStatement:
      'Supply chain teams need a clear view of delivery reliability, delays, and quantity fulfillment to identify where orders are falling short and compare performance across operational dimensions.',
    myContribution:
      'Built an interactive dashboard using a modeled order dataset of 100 orders, with views for on-time, in-full, and OTIF performance, delivery delays, and ordered versus delivered quantity.',
    technicalApproach:
      'Structured the data model with fact, material, and date tables, then used DAX measures and interactive filters to explore delivery performance by region, warehouse, transport mode, and month.',
    implementationDetails: [
      'Analyzed 100 orders and tracked on-time, in-full, and OTIF delivery performance.',
      'Compared delivery delays across warehouses and transport modes.',
      'Visualized ordered versus delivered quantity by month to highlight fulfillment patterns.',
      'Modeled the data with fact, material, and date tables and added filters for region, warehouse, transport mode, and month.',
    ],
    technologies: ['Power BI', 'DAX', 'Excel'],
    architectureNodes: [
      { id: 'orders', label: 'Order Data', sublabel: '100 orders · delivery & quantity fields', layer: 'source' },
      { id: 'model', label: 'Data Model', sublabel: 'Fact · Material · Date tables', layer: 'process' },
      { id: 'measures', label: 'DAX Measures', sublabel: 'On-time · In-full · OTIF', layer: 'process' },
      { id: 'report', label: 'Power BI Dashboard', sublabel: 'Warehouse, mode, region & month filters', layer: 'process' },
    ],
    architectureSummary:
      'Order Data → Fact, Material & Date Model → DAX Delivery Measures → Interactive Power BI Dashboard with Region, Warehouse, Transport Mode & Month Filters',
    links: [
      {
        label: 'GitHub Profile',
        url: 'https://github.com/MujahidGhouseMohamed/',
        kind: 'github',
      },
    ],
    documentedOutcome:
      'Delivered an interactive view of OTIF and fulfillment performance across 100 orders, making delay, warehouse, transport-mode, and monthly quantity trends easy to compare.',
  },
  {
    id: 'garden-shop-etl',
    slug: 'garden-shop-revenue-etl',
    title: 'Garden Shop Revenue ETL Pipeline',
    category: 'Data Engineering',
    role: 'ETL Developer',
    period: 'December 2026',
    shortDescription:
      'End-to-end batch ETL and Databricks Medallion Lakehouse pipeline extracting retail entities from PostgreSQL over JDBC, cleansing and joining records in PySpark, and loading Snowflake under Apache Airflow orchestration.',
    problemStatement:
      'Transactional retail data split across normalized relational tables (customers, products, orders) needed to be extracted cleanly, validated for missing values and relational integrity, and structured into analytical layers for downstream revenue reporting.',
    myContribution:
      'Designed and implemented the ETL jobs as ETL Developer: built the Databricks Bronze, Silver, and Gold Delta tables in SQL, wrote the PySpark JDBC ingestion and join pipeline to Snowflake, and configured Apache Airflow DAGs to orchestrate execution.',
    technicalApproach:
      'Combined a PySpark extraction and transformation stage (handling JDBC reads from PostgreSQL, null filtering, and semi/anti joins for referential checks) with a multi-hop Medallion architecture (Bronze, Silver, Gold Delta tables) on Databricks, orchestrated end-to-end via Apache Airflow DAGs.',
    implementationDetails: [
      'Built Bronze, Silver, and Gold Delta tables on Databricks for a retail dataset using structured SQL transformations.',
      'Developed a PySpark job that reads customers, products, and orders tables from PostgreSQL over JDBC.',
      'Cleaned null values and applied semi and anti joins in PySpark to isolate valid and unmatched records before writing curated results to Snowflake.',
      'Orchestrated pipeline execution with Apache Airflow DAGs and triggered and monitored runs through the Airflow UI.',
    ],
    technologies: [
      'Python',
      'SQL',
      'PySpark',
      'Databricks',
      'Delta Lake',
      'PostgreSQL',
      'Snowflake',
      'Apache Airflow',
    ],
    architectureNodes: [
      { id: 'pg', label: 'PostgreSQL', sublabel: 'Customers, Products, Orders (JDBC)', layer: 'source' },
      { id: 'spark', label: 'PySpark Engine', sublabel: 'Null Cleaning · Semi & Anti Joins', layer: 'process' },
      { id: 'delta', label: 'Databricks Delta', sublabel: 'Bronze → Silver → Gold SQL', layer: 'storage' },
      { id: 'sf', label: 'Snowflake', sublabel: 'Curated Analytical Output', layer: 'storage' },
      { id: 'af', label: 'Apache Airflow', sublabel: 'DAG Orchestration & UI Monitoring', layer: 'orchestrate' },
    ],
    architectureSummary:
      'PostgreSQL (JDBC) → PySpark (Null Cleaning, Semi/Anti Joins) → Databricks Medallion Delta Tables (Bronze/Silver/Gold) & Snowflake ← Orchestrated by Apache Airflow DAGs',
    has3DTopology: true,
    topologyKind: 'medallion',
    links: [
      {
        label: 'GitHub Profile',
        url: 'https://github.com/MujahidGhouseMohamed/',
        kind: 'github',
      },
    ],
    documentedOutcome:
      'Delivered an automated, DAG-orchestrated batch ETL workflow linking transactional PostgreSQL storage, Databricks Delta Lake medallion tables, and Snowflake analytical tables.',
  },
  {
    id: 'telecom-drop-prediction',
    slug: 'telecom-realtime-drop-prediction',
    title: 'Telecom Real-Time Drop Prediction System',
    category: 'Streaming & Cloud',
    role: 'Data Engineer',
    period: 'Oct 2025 – Nov 2025',
    shortDescription:
      'Live telecom telemetry streaming and monitoring system integrating Apache Kafka, Azure Event Hubs, Azure Data Lake Storage Gen2, and a FastAPI prediction service to assess call-drop probability in real time.',
    problemStatement:
      'Telecom network telemetry arrives continuously and requires low-latency ingestion, reliable event routing, durable cloud data lake persistence, and real-time inference to identify call-drop risk before service quality degrades.',
    myContribution:
      'Served as Data Engineer responsible for setting up the live streaming pipeline using Kafka and Azure Event Hubs, integrating Azure Data Lake Storage Gen2 (ADLS Gen2), and connecting incoming network event streams with the FastAPI / Logistic Regression prediction workflow.',
    technicalApproach:
      'Built an event-driven architecture separating real-time stream ingestion (Apache Kafka + Azure Event Hubs), real-time scoring (FastAPI serving a Logistic Regression model), and persistent cloud lake storage (ADLS Gen2) for historical analysis.',
    implementationDetails: [
      'Built a real-time telecom monitoring system to predict call-drop probability using live network data.',
      'Set up a live data streaming pipeline using Apache Kafka and Azure Event Hubs to stream, process, and store incoming telemetry events.',
      'Integrated Azure Data Lake Storage Gen2 (ADLS Gen2) to retain streamed data for durable storage and downstream analytics.',
      'Paired the Python streaming workflow with FastAPI and Logistic Regression for real-time drop probability inference.',
    ],
    technologies: [
      'Python',
      'Apache Kafka',
      'Azure Event Hubs',
      'Azure ADLS Gen2',
      'FastAPI',
      'Logistic Regression',
    ],
    architectureNodes: [
      { id: 'net', label: 'Network Telemetry', sublabel: 'Live Telecom Event Stream', layer: 'source' },
      { id: 'kafka', label: 'Kafka & Event Hubs', sublabel: 'Real-Time Stream Ingestion', layer: 'process' },
      { id: 'api', label: 'FastAPI + ML', sublabel: 'Logistic Regression Drop Scoring', layer: 'process' },
      { id: 'adls', label: 'Azure ADLS Gen2', sublabel: 'Durable Cloud Storage & Analysis', layer: 'storage' },
    ],
    architectureSummary:
      'Network Telemetry → Apache Kafka & Azure Event Hubs → Stream Processing & FastAPI (Logistic Regression) → Azure Data Lake Storage Gen2 (ADLS Gen2)',
    has3DTopology: true,
    topologyKind: 'streaming',
    links: [
      {
        label: 'GitHub Profile',
        url: 'https://github.com/MujahidGhouseMohamed/',
        kind: 'github',
      },
    ],
    documentedOutcome:
      'Implemented a complete end-to-end streaming ingestion, cloud lake storage, and real-time call-drop prediction workflow on Microsoft Azure technologies.',
  },
  {
    id: 'smart-parking-system',
    slug: 'ai-powered-smart-parking-system',
    title: 'AI-Powered Smart Parking System',
    category: 'AI & Computer Vision',
    role: 'System Engineer and Team Lead',
    period: 'March 2025 – February 2026',
    shortDescription:
      'Real-time computer vision parking occupancy detection, license-plate recognition, and multi-object tracking system backed by a peer-reviewed publication in Springer Nature’s AISR series.',
    problemStatement:
      'Manual parking management struggles to track live slot availability, verify vehicle identities across entry and exit points, calculate accurate parking durations, and flag parking violations in real time.',
    myContribution:
      'Led the research project as System Engineer and Team Lead, overseeing system architecture and integrating YOLOv8 slot/vehicle detection, DeepSORT multi-object tracking, and EasyOCR license-plate extraction.',
    technicalApproach:
      'Combined frame-level object detection (YOLOv8 via OpenCV) for slot occupancy prediction with persistent vehicle ID tracking (DeepSORT) and optical character recognition (EasyOCR) to correlate vehicle trajectories with entry/exit timestamps and rule violations.',
    implementationDetails: [
      'Built real-time parking slot occupancy prediction and monitoring using YOLOv8 object detection.',
      'Implemented license-plate recognition with EasyOCR to identify entering and exiting vehicles.',
      'Integrated DeepSORT multi-object tracking to follow vehicles across frames, log entry/exit events, calculate parking duration, and detect violations.',
      'Research foundation published under “AI-Vision Hybrid Solutions for Parking Occupancy Detection” (Springer Nature AISR series, ICAISDA 2025).',
    ],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'EasyOCR', 'DeepSORT'],
    architectureNodes: [
      { id: 'cam', label: 'Video Stream', sublabel: 'OpenCV Frame Capture', layer: 'source' },
      { id: 'yolo', label: 'YOLOv8 Detection', sublabel: 'Slot Occupancy & Vehicle Bounds', layer: 'process' },
      { id: 'track', label: 'DeepSORT + EasyOCR', sublabel: 'ID Tracking & License Plate OCR', layer: 'process' },
      { id: 'logs', label: 'Event & Violation Log', sublabel: 'Entry/Exit · Duration · Alerts', layer: 'storage' },
    ],
    architectureSummary:
      'Camera Feed (OpenCV) → YOLOv8 Slot & Vehicle Detection → DeepSORT Tracking + EasyOCR Plate Recognition → Entry/Exit Logging, Duration & Violation Detection',
    has3DTopology: true,
    topologyKind: 'vision',
    links: [
      {
        label: 'Read Published Paper',
        url: 'https://www.cureusjournals.com/articles/15730-vision-based-smart-parking-occupancy-detection-using-deep-learning-object-detection-models#!/',
        kind: 'paper',
      },
      {
        label: 'GitHub Profile',
        url: 'https://github.com/MujahidGhouseMohamed/',
        kind: 'github',
      },
    ],
    documentedOutcome:
      'Successfully developed a real-time occupancy, tracking, duration-logging, and violation-detection system and published the accompanying research in Springer Nature’s AISR series (ICAISDA 2025).',
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  university: 'Pondicherry University',
  college: 'Sri Manakula Vinayagar Engineering College (SMVEC)',
  period: '2022 – 2026',
  cgpa: '8.63',
  honors: 'First Class with Distinction',
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Databricks Fundamentals Accreditation',
    issuer: 'Databricks Academy',
    year: '2025',
  },
  {
    title: 'The Complete Python Bootcamp',
    issuer: 'Udemy',
    year: '2025',
  },
  {
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    year: '2024',
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2024',
  },
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    year: '2023',
  },
];

export const PUBLICATION = {
  title: 'AI-Vision Hybrid Solutions for Parking Occupancy Detection',
  role: 'Research Project Lead & Author',
  venue: "Springer Nature's AISR Series — ICAISDA 2025",
  year: '2025',
  topic: 'AI-powered computer vision & deep learning object detection for real-time parking occupancy detection',
  contribution:
    'Led the research project and system engineering for the AI-powered Smart Parking System, and authored the published paper integrating YOLOv8, OpenCV, EasyOCR, and DeepSORT.',
  url: 'https://www.cureusjournals.com/articles/15730-vision-based-smart-parking-occupancy-detection-using-deep-learning-object-detection-models#!/',
} as const;

export const ENGINEERING_APPROACH: EngineeringStep[] = [
  {
    step: '01',
    title: 'Understand the Problem',
    description:
      'Clarify the business or operational question, latency expectations (batch vs. real-time), and downstream analytical consumers before choosing tools.',
  },
  {
    step: '02',
    title: 'Explore Data & Schemas',
    description:
      'Profile incoming sources, inspect nullability, keys, and edge cases using SQL and Python EDA so transformation rules reflect real data behavior.',
  },
  {
    step: '03',
    title: 'Choose the Right Approach',
    description:
      'Select a suitable analytical model or data architecture, from fact and dimension tables for reporting to curated lakehouse layers for downstream use.',
  },
  {
    step: '04',
    title: 'Build, Validate & Orchestrate',
    description:
      'Build clear dashboards and DAX measures or implement PySpark and SQL transformations with explicit validation; orchestrate repeatable pipelines where needed.',
  },
  {
    step: '05',
    title: 'Monitor & Refine',
    description:
      'Review dashboard results with business questions in mind and verify pipeline outputs in target warehouses like Snowflake or ADLS Gen2; refine based on findings.',
  },
];
