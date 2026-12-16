export const profile = {
  name: "Shashi Ranjan Kumar",
  currentRole: "Senior Software Engineer",
  company: "Delhivery Pvt. Ltd.",
  experience: "5+ years",
  location: "Gurgaon, India",
  targetRoles: ["AI/ML Product Manager", "Technical Product Manager", "Associate Product Manager"],
  email: "shashir160@gmail.com",
  phone: "+91 62836 71721",
  linkedIn: "https://linkedin.com/in/sranjan-s07",
};

export const achievements = [
  {
    id: "route-wise-bag-mapping",
    value: "25",
    label: "reduction in delivery delays",
    context: "Route-Wise Bag Mapping",
    description: "Improved route-wise bag assignment with network stakeholders.",
  },
  {
    id: "waybill-exceptions",
    value: "35",
    label: "reduction in manual operational tasks",
    context: "Waybill Exception Management",
    description: "Automated repetitive exception workflows for support teams.",
  },
  {
    id: "mps-visibility",
    value: "20",
    label: "reduction in scanning and sorting mistakes",
    context: "Shipment Visibility & MPS",
    description: "Improved package scanning and multi-package shipment visibility.",
  },
  {
    id: "shipment-charge-tracking",
    value: "Billing gaps",
    label: "identified; recovery supported",
    context: "Shipment Charge Tracking",
    description: "Improved financial visibility without claiming an unverified recovery amount.",
  },
];

export const professionalProjects = [
  {
    id: "route-wise-bag-mapping",
    type: "Logistics workflow · Route optimization",
    title: "Route-Wise Bag Mapping",
    description: "A smarter sorting workflow that reduced shipment delays across the network.",
    tags: ["Stakeholder research", "Workflow design", "Execution"],
    problem: "Sorting and routing inefficiencies contributed to shipment delays.",
    approach: "Worked with network leads to map the workflow and improve route-wise bag assignment.",
    contribution: "Workflow understanding, stakeholder collaboration and technical implementation.",
    outcome: "25% reduction in delivery delays, as reported in my resume.",
    metric: "25%",
    metricLabel: "fewer shipment delays",
  },
  {
    id: "waybill-exception-management",
    type: "Support automation · Exception management",
    title: "Waybill Exception Management",
    description: "Automated exception handling for support teams and reduced repetitive intervention.",
    tags: ["Problem framing", "Automation"],
    problem: "Manual waybill exception handling created operational overhead.",
    approach: "Gathered requirements with Express Mail Services and support teams, then documented exception workflows.",
    contribution: "Requirement gathering, workflow definition and implementation.",
    outcome: "35% reduction in manual operational tasks.",
    metric: "35%",
    metricLabel: "less manual intervention",
  },
  {
    id: "shipment-charge-tracking",
    type: "Financial operations · Platform visibility",
    title: "Shipment Charge Tracking",
    description: "Surfaced billing gaps and enabled recovery support for previously untracked costs.",
    tags: ["Data analysis", "Financial visibility"],
    problem: "Charge anomalies and tracking gaps obscured operational costs.",
    approach: "Investigated data anomalies and built shipment charge tracking capabilities.",
    contribution: "Business requirement analysis, data investigation and technical implementation.",
    outcome: "Improved financial visibility and supported recovery of previously untracked leakage. No recovery amount is claimed.",
    metric: "Billing",
    metricLabel: "gap visibility",
  },
  {
    id: "shipment-visibility-mps",
    type: "Warehouse workflow · Tracking",
    title: "Scanning & MPS Visibility",
    description: "Improved multi-package shipment tracking and package scanning experiences.",
    tags: ["UX workflow", "Field adoption"],
    problem: "Package scanning and sorting mistakes affected warehouse accuracy.",
    approach: "Implemented workflow changes for Multi-Package Shipment visibility tracking.",
    contribution: "Workflow analysis, engineering implementation and process optimization.",
    outcome: "20% reduction in package scanning and sorting mistakes.",
    metric: "20%",
    metricLabel: "fewer sorting mistakes",
  },
];

export const career = [
  {
    start: "Apr ’21",
    end: "Nov ’21",
    title: "QA Engineer",
    summary: "Built validation scenarios and worked within agile planning cycles to align product behavior with requirements.",
  },
  {
    start: "Nov ’21",
    end: "Jun ’25",
    title: "Software Engineer",
    summary: "Owned core microservices for route bagging, shipment charges, alerts and waybill exception workflows.",
  },
  {
    start: "Jun ’25",
    end: "Present",
    title: "Senior Software Engineer",
    summary: "Partnering with Operations, Support and Engineering to solve business-critical bottlenecks and shape delivery solutions.",
  },
];

export const certificates = [
  {
    title: "NextLeap Product Management Fellowship",
    label: "Fellowship certificate",
    href: "/assets/certificates/fellowship-completion.pdf",
  },
  {
    title: "Prioritisation, Metrics & Growth",
    label: "NextLeap fellowship certificate",
    href: "/assets/certificates/prioritisation-metrics-growth.pdf",
  },
  {
    title: "Systems Thinking",
    label: "NextLeap fellowship certificate",
    href: "/assets/certificates/systems-thinking.pdf",
  },
  {
    title: "User Research & Problem Framing",
    label: "NextLeap fellowship certificate",
    href: "/assets/certificates/user-research-problem-framing.pdf",
  },
];

export const independentProjects: {
  name: string;
  type: string;
  href: string;
  note: string;
  evidence?: string;
}[] = [
  {
    name: "Urban Company Repeat Booking",
    type: "Independent product discovery · 90-day home-care planner",
    href: "https://dist-pink-one-67.vercel.app/",
    note: "A customer-controlled concept that organizes needs users already identified. It is not affiliated with or integrated into Urban Company and does not place bookings.",
    evidence: "Exploratory evidence includes 856 deduplicated Apple App Store and Google Play reviews with AI-generated, non-human-validated labels, plus five user-reported interviews that have not been independently audited. No causal repeat-booking lift or validated usability result is claimed.",
  },
  {
    name: "Zomato Lite",
    type: "Food-ordering interface prototype",
    href: "https://zomato-lite-two.vercel.app/",
    note: "The public preview shows an offer and restaurant-discovery experience.",
  },
  {
    name: "City Weather",
    type: "Weather application",
    href: "https://city-weather-q3a7ft47v-shrivastavasunnys-projects.vercel.app/",
    note: "Vercel requested authentication when checked; preview access may be restricted.",
  },
];

export const technicalSkills = [
  {
    title: "Product management",
    icon: "◎",
    items: "Requirement gathering & analysis · User story writing · Backlog management · Agile & Scrum · Feature prioritization · Stakeholder management · Workflow optimization · KPI tracking · Product analytics · Cross-functional collaboration",
  },
  {
    title: "Technical infrastructure",
    icon: "⌘",
    items: "Python · Java · SQL · AWS Lambda · API Gateway · DynamoDB · S3 · SQS · MSK · Microservices · Distributed systems · Apache Kafka · Kubernetes · Docker · MongoDB · NoSQL · Redis · Elasticsearch",
  },
  {
    title: "AI & analytics",
    icon: "✳",
    items: "Generative AI · Google Gemini · Claude AI · OCR · Cursor AI · Root-cause analysis · Data-driven decision-making",
  },
];

export const simulatedShipments = [
  {
    id: "DLV-20481",
    status: "In transit",
    event: "Shipment departed the origin hub",
    action: "Confirm the next hub scan before escalating.",
  },
  {
    id: "DLV-78106",
    status: "Exception · address clarification",
    event: "Delivery attempt requires customer address confirmation",
    action: "Route to the operations queue for human review.",
  },
  {
    id: "DLV-93520",
    status: "At destination hub",
    event: "Shipment is awaiting the next dispatch scan",
    action: "Check the planned dispatch window with the local team.",
  },
];
