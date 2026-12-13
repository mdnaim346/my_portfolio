import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

// OLD: profile and stats before the CV update
// const profile = {
//   name: 'Naim Reza',
//   role: 'Odoo Full Stack Developer',
//   headline: 'I design ERP systems that make complex operations feel clear, fast, and measurable.',
//   location: 'Dhaka, Bangladesh',
//   email: 'naimreza3333@gmail.com',
//   github: 'https://github.com/mdnaim346',
//   linkedin: 'https://www.linkedin.com/in/naim-reza66/',
// };
//
// const stats = [
//   { label: 'ERP modules shipped', value: '24+' },
//   { label: 'Workflow time saved', value: '42%' },
//   { label: 'Core stack depth', value: '7 yrs' },
//   { label: 'Business domains', value: '9' },
// ];

const profile = {
  name: 'Naim Reza',
  role: 'Odoo Developer · Python Backend Engineer',
  headline:
    'I build ERP systems, workflow automation, REST APIs, and real-time apps with Odoo, Python, OWL JS, and PostgreSQL.',
  location: 'Dhaka, Bangladesh',
  email: 'mdnaimreza66@gmail.com',
  phone: '+8801823767935',
  github: 'https://github.com/mdnaim346',
  linkedin: 'https://www.linkedin.com/in/naim-reza66/',
  cv: '/Naim_Reza_CV.pdf',
};

const stats = [
  { label: 'Professional Odoo experience', value: '1+ yr' },
  { label: 'Projects on GitHub', value: '15' },
  { label: 'Algorithm problems solved', value: '900+' },
  { label: 'Odoo versions: 16, 17, 19', value: '3' },
];

// OLD: replaced with the real projects from github.com/mdnaim346 and one standard cover per project (public/projects/*.svg)
/*
const fallbackProjects = [
  {
    id: 'online-training-academy',
    title: 'Online Training Academy',
    category: 'Training',
    desc:
      'Complete Odoo training academy module with courses, trainers, public enrollment, approval workflows, attendance, certificates, portal pages, payments, Stripe Checkout, reports, dashboards, and email automation.',
    image: '/project4.jpg',
    impact: 'Built an end-to-end academy management workflow',
    stack: ['Odoo', 'Python', 'XML', 'Portal', 'Stripe', 'QWeb'],
    role: 'Module architecture, backend models, website portal, payment flow, reports, and dashboard logic',
    repo: 'https://github.com/mdnaim346/Online-Training-Academy',
  },
  {
    id: 'sale-approval',
    title: 'Sale Order Approval Workflow',
    category: 'ERP',
    desc: 'Multi-level approval flows for Odoo sales teams with automated notifications and audit-ready status tracking.',
    image: '/project1.jpg',
    impact: 'Reduced approval delays by 42%',
    stack: ['Odoo', 'Python', 'PostgreSQL', 'XML', 'JavaScript'],
    role: 'Architecture, module development, testing, deployment',
  },
  {
    id: 'inventory-intelligence',
    title: 'AI Powered Inventory System',
    category: 'Automation',
    desc: 'Forecasting-focused inventory planning that helps teams detect demand shifts and reduce stock waste.',
    image: '/project2.jpg',
    impact: 'Improved reorder visibility across SKUs',
    stack: ['Python', 'Odoo', 'ML workflows', 'REST APIs'],
    role: 'Prediction flow, dashboard design, ERP integration',
  },
  {
    id: 'team-operations',
    title: 'Task Management System',
    category: 'Product',
    desc: 'Role-based task operations with permissions, progress visibility, and clean handoffs between teams.',
    image: '/project3.jpg',
    impact: 'Created one source of truth for delivery teams',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Odoo RPC'],
    role: 'Full stack development and workflow modeling',
  },
  {
    id: 'commerce-erp',
    title: 'Ecommerce ERP Integration',
    category: 'Commerce',
    desc: 'Customized garment workflow covering order processing, cloth tracking, and fulfillment automation.',
    image: '/project4.jpg',
    impact: 'Automated repeat manual operation steps',
    stack: ['Odoo', 'Python', 'Website Sale', 'Accounting'],
    role: 'Module customization, integrations, performance tuning',
  },
  {
    id: 'project-control',
    title: 'Project Management System',
    category: 'Product',
    desc: 'Project tracking with assignment flows, milestone status, and manager-level progress monitoring.',
    image: '/project1.jpg',
    impact: 'Improved team planning and delivery clarity',
    stack: ['React', 'Express', 'PostgreSQL', 'Odoo'],
    role: 'Frontend experience, API design, reporting logic',
  },
  {
    id: 'support-chatbot',
    title: 'AI Chat Bot',
    category: 'AI',
    desc: 'Customer support assistant connected to business systems for faster answers and cleaner escalation.',
    image: '/project2.jpg',
    impact: 'Shortened first response time for common queries',
    stack: ['Python', 'NLP', 'REST APIs', 'Odoo'],
    role: 'Conversation flow, integration, admin controls',
  },
];
*/

const fallbackProjects = [
  {
    id: "akboria-erp",
    title: "Akboria ERP",
    category: "ERP",
    desc: "Production Odoo 19 ERP at Betopia Group, focused on sales and manufacturing: multi-step production through sequential stages and work centers, parallel manufacturing orders split and linked from one sales order, real-time stage tracking with planned vs. produced quantity and scrap, automated material reservation and consumption, and full traceability from customer order to finished product.",
    image: "/projects/akboria-erp.svg",
    featured: true,
    impact: "290+ commits and 25 merged pull requests since August 2026",
    stack: [
      "Odoo 19",
      "Python ORM",
      "OWL JS",
      "QWeb",
      "XML Views",
      "PostgreSQL"
    ],
    role: "Sales and manufacturing modules, multi-step production flows, production reports and dashboards for planners and managers"
  },
  {
    id: "smart-manufacturing-control",
    title: "Smart Manufacturing Control",
    category: "Apps",
    desc: "Flutter mobile app (Android, iOS, web) for the factory floor on top of an Odoo 19 manufacturing backend: demand, batch plans with capacity check, semi product orders, manufacturing and work orders, stock by lot, material requisition and quality control decisions.",
    image: "/projects/smart-manufacturing-control.svg",
    impact: "Managers plan and run production from the phone",
    stack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Odoo 19",
      "Python",
      "PostgreSQL"
    ],
    role: "App architecture, Odoo web API integration, unit, widget and end-to-end tests"
  },
  {
    id: "online-training-academy",
    title: "Online Training Academy",
    category: "ERP",
    desc: "Odoo 17 training management platform: courses, trainers, students, enrollment, attendance, payments with Stripe Checkout, certificates, website and student portal. Includes approval workflows, scheduled reminders, QWeb PDF receipts and certificates, an OWL KPI dashboard, and REST APIs with API key authentication.",
    image: "/projects/online-training-academy.svg",
    impact: "End-to-end academy workflow from enrollment to certificate",
    stack: [
      "Odoo 17",
      "Python ORM",
      "OWL JS",
      "QWeb",
      "REST API",
      "Stripe"
    ],
    role: "Module architecture, backend models, website portal, payment flow, reports, and dashboard logic",
    repo: "https://github.com/mdnaim346/Online-Training-Academy"
  },
  {
    id: "smart-inventory",
    title: "AI-Powered Smart Inventory",
    category: "Automation",
    desc: "Odoo 17 inventory module that monitors stock, detects low stock early, creates restock purchase orders from the preferred vendor automatically, and shows predicted demand and risk on a real-time OWL dashboard.",
    image: "/projects/smart-inventory.svg",
    impact: "Restock purchase orders created automatically below threshold",
    stack: [
      "Odoo 17",
      "Python ORM",
      "OWL JS",
      "QWeb",
      "PostgreSQL"
    ],
    role: "Stock rules, procurement automation, AI insight hook, dashboard",
    repo: "https://github.com/mdnaim346/Smart-Inventory-System"
  },
  {
    id: "smart-erp-automation",
    title: "Smart ERP Automation",
    category: "Automation",
    desc: "Odoo 17 module for safe scheduled automation rules: creates (and optionally posts) invoices from confirmed sale orders and creates RFQs (Requests for Quotation) for low-stock products, with duplicate prevention, vendor checks and an execution log per run.",
    image: "/projects/smart-erp-automation.svg",
    impact: "Every rule run logged with success and failure counts",
    stack: [
      "Odoo 17",
      "Python",
      "Sale",
      "Purchase",
      "Cron"
    ],
    role: "Rule engine, invoice and RFQ automation, security groups, logs",
    repo: "https://github.com/mdnaim346/Smart_ERP_Automation"
  },
  {
    id: "enterprise-security-auth",
    title: "Enterprise Security Authentication",
    category: "Security",
    desc: "Odoo 17 security app adding OTP (One-Time Password) login, failed login tracking, active session tracking, an audit log, email alerts and a security test console for administrators.",
    image: "/projects/enterprise-security-auth.svg",
    impact: "Login attempts, sessions and admin actions in one audit trail",
    stack: [
      "Odoo 17",
      "Python",
      "QWeb",
      "SCSS",
      "Mail"
    ],
    role: "Authentication flow, session and audit models, configuration, test wizard",
    repo: "https://github.com/mdnaim346/Enterprise-Security-Authentication"
  },
  {
    id: "sale-approval",
    title: "Sale Order Approval Workflow",
    category: "ERP",
    desc: "Two-level approval for Odoo sale orders: orders above a configurable amount go to a manager, then a director, before they can be confirmed. Rejections need a reason and are recorded with who and when.",
    image: "/projects/sale-approval.svg",
    impact: "Large orders cannot be confirmed without approval",
    stack: [
      "Odoo 17",
      "Python",
      "XML",
      "Sale",
      "Mail"
    ],
    role: "Approval states, security groups, settings, reject wizard",
    repo: "https://github.com/mdnaim346/Sale_Order_Approval"
  },
  {
    id: "copilot-agent",
    title: "AI Copilot Agent",
    category: "AI",
    desc: "Business assistant inside Odoo: the chat screen sends the question to a FastAPI service that detects the intent, then Odoo answers from live data such as customer, product, invoice, quotation and sales counts.",
    image: "/projects/copilot-agent.svg",
    impact: "Plain-language answers from live ERP data",
    stack: [
      "Python",
      "FastAPI",
      "Odoo",
      "REST API"
    ],
    role: "Agent service, intent detection, Odoo integration",
    repo: "https://github.com/mdnaim346/Copilot-Agents"
  },
  {
    id: "ai-chatbot-ollama",
    title: "Local AI Chatbot",
    category: "AI",
    desc: "ChatGPT-style web chat that runs fully on a local machine: a FastAPI backend talks to the Mistral model through Ollama, with a simple browser chat interface.",
    image: "/projects/ai-chatbot-ollama.svg",
    impact: "Runs offline with no API cost",
    stack: [
      "Python",
      "FastAPI",
      "Ollama",
      "Mistral",
      "HTML"
    ],
    role: "Backend API, model integration, chat interface",
    repo: "https://github.com/mdnaim346/AI-ChatBot-ollama-mistral-"
  },
  {
    id: "mini-messenger",
    title: "Real-time Mini Messenger",
    category: "Apps",
    desc: "WhatsApp-style messenger for Odoo 17 with one-to-one and group conversations. New messages are pushed through the Odoo bus, so the OWL chat screen updates without a page refresh.",
    image: "/projects/mini-messenger.svg",
    impact: "Messages appear instantly for every member",
    stack: [
      "Odoo 17",
      "Python",
      "OWL JS",
      "Bus",
      "CSS"
    ],
    role: "Conversation models, real-time bus channel, OWL interface",
    repo: "https://github.com/mdnaim346/Mini-Messenger-App"
  },
  {
    id: "retail-demo-store",
    title: "Retail Demo Store",
    category: "ERP",
    desc: "Odoo 17 module that installs a full retail Point of Sale demo: 6 categories, 29 products with EAN-13 barcodes, prices and costs, opening stock, a ready POS with cash and card payment, and sample customers.",
    image: "/projects/retail-demo-store.svg",
    impact: "A working retail POS right after install",
    stack: [
      "Odoo 17",
      "Python",
      "Point of Sale",
      "XML"
    ],
    role: "Demo data, post-install hook, product images, tests",
    repo: "https://github.com/mdnaim346/Advanced_Retail_Store"
  },
  {
    id: "odoo-technical-assessment",
    title: "Odoo Technical Assessment",
    category: "ERP",
    desc: "Three Odoo 17 modules: automatic payment reconciliation that matches a posted entry to its sale order invoices, a Change Password option in the user menu, and an employee letter wizard that prints appointment, joining, promotion and resignation letters as PDF.",
    image: "/projects/odoo-technical-assessment.svg",
    impact: "Partial payments, multiple invoices and refunds reconciled",
    stack: [
      "Odoo 17",
      "Python",
      "Accounting",
      "QWeb",
      "HR"
    ],
    role: "All three modules, design notes and test steps",
    repo: "https://github.com/mdnaim346/technical-assessment"
  },
  {
    id: "school-management",
    title: "School Management App",
    category: "ERP",
    desc: "Odoo 17 school system for student and teacher records, classes and subjects, with attendance, exams and fees planned as next steps.",
    image: "/projects/school-management.svg",
    impact: "Student and teacher records in one place",
    stack: [
      "Odoo 17",
      "Python",
      "XML",
      "PostgreSQL"
    ],
    role: "Models, views, access rights",
    repo: "https://github.com/mdnaim346/SchoolManagement--ODOO-"
  },
  {
    id: "vegetable-house",
    title: "Vegetable House",
    category: "Apps",
    desc: "Odoo module for a vegetable shop with its own OWL login screen, an admin dashboard and vegetable products linked to sale orders.",
    image: "/projects/vegetable-house.svg",
    impact: "Custom OWL screens on top of Odoo sales",
    stack: [
      "Odoo",
      "Python",
      "OWL JS",
      "CSS",
      "Sale"
    ],
    role: "Models, OWL components, sale integration",
    repo: "https://github.com/mdnaim346/VegetableHouse"
  },
  {
    id: "odoo-task-manager",
    title: "Odoo Task Manager",
    category: "Apps",
    desc: "Simple Odoo 17 app for users to record, track and close their daily tasks.",
    image: "/projects/odoo-task-manager.svg",
    impact: "Daily tasks tracked inside Odoo",
    stack: [
      "Odoo 17",
      "Python",
      "XML"
    ],
    role: "Model, views, access rights",
    repo: "https://github.com/mdnaim346/Odoo_Task_Manager"
  },
];

const capabilities = [
  {
    title: 'Odoo architecture',
    detail: 'Custom modules, approval logic, reporting models, access rules, and maintainable business workflows.',
  },
  {
    title: 'Full stack delivery',
    // OLD: Express is not in the CV stack; replaced with FastAPI and Odoo REST APIs
    // detail: 'React interfaces, Express APIs, PostgreSQL design, integrations, and deployment-ready implementation.',
    detail: 'OWL JS and React interfaces, FastAPI and Odoo REST APIs, PostgreSQL design, integrations, and deployment-ready implementation.',
  },
  {
    title: 'Business automation',
    detail: 'Manual process analysis, role-based systems, notification flows, and operational dashboards.',
  },
  {
    title: 'AI-enabled systems',
    detail: 'Practical AI features for support, forecasting, classification, and internal productivity tools.',
  },
];

// OLD: percentage skill bars
// const skills = [
//   { name: 'Odoo', level: 96 },
//   { name: 'Python', level: 94 },
//   { name: 'PostgreSQL', level: 88 },
//   { name: 'React', level: 84 },
//   { name: 'JavaScript', level: 86 },
//   { name: 'API integration', level: 90 },
// ];

const skillGroups = [
  { title: 'Programming', items: ['Python', 'C++', 'JavaScript'] },
  { title: 'ERP & Backend', items: ['Odoo 16 / 17 / 19', 'Python ORM', 'FastAPI', 'REST API', 'Webhooks'] },
  { title: 'ERP Domains', items: ['Sales', 'Manufacturing (MRP)', 'Inventory', 'Purchase', 'Accounting integration'] },
  { title: 'Frontend', items: ['OWL JS', 'QWeb', 'XML Views'] },
  { title: 'Database', items: ['PostgreSQL', 'MySQL'] },
  { title: 'Tools & Environment', items: ['Git', 'Linux', 'VS Code', 'Odoo Shell'] },
  { title: 'AI-Assisted Development', items: ['GitHub Copilot', 'OpenAI Codex', 'Claude'] },
  { title: 'Problem Solving', items: ['Codeforces', 'LeetCode', 'CodeChef', 'CSES'] },
];

const exploring = [
  'AI-driven ERP systems',
  'SaaS architecture',
  'Payment gateway integration',
  'Docker-based deployment',
  'AI-assisted software engineering',
];

const experience = [
  {
    role: 'Odoo Developer',
    company: 'Betopia Group',
    period: 'Aug 2026 – Present',
    place: 'Dhaka, Bangladesh',
    focus: 'Akboria ERP System · Sales & Manufacturing',
    current: true,
    points: [
      'Develop and customize the Sales and Manufacturing modules, covering the flow from quotation and sales order to production and delivery.',
      'Implement business workflows for sales orders, bills of materials, manufacturing orders, work orders, and material consumption.',
      'Integrate sales and manufacturing with inventory, purchase, and accounting so data stays consistent across the ERP.',
      'Build reports, views, and automation rules with the Odoo ORM, QWeb, XML views, and OWL JS to cut manual work.',
      'Turn business requirements into production-ready Odoo solutions and keep production instances reliable.',
    ],
    stack: ['Odoo 19', 'Python', 'OWL JS', 'QWeb', 'PostgreSQL'],
  },
  {
    role: 'Odoo Developer',
    company: 'IT Scholar',
    period: 'Sep 2025 – Aug 2026',
    place: 'Rajshahi, Bangladesh',
    focus: 'ERP modules on Odoo 17',
    points: [
      'Designed, developed, and maintained scalable ERP modules with Odoo 17, Python, and the Odoo ORM.',
      'Customized complex business workflows and automated enterprise processes to reduce manual operations.',
      'Built interactive frontend components with OWL JS, QWeb, and XML views.',
      'Optimized PostgreSQL queries and backend logic for performance and scalability.',
      'Owned the module lifecycle end to end: requirements, design, development, testing, and deployment.',
    ],
    stack: ['Odoo 17', 'Python', 'OWL JS', 'QWeb', 'PostgreSQL'],
  },
];

// OLD: education listed only the B.Sc.; school exams and scholarships were added
// const education = [
//   {
//     degree: 'B.Sc. in Computer Science and Engineering',
//     school: 'Pabna University of Science and Technology',
//     period: 'Aug 2025',
//     result: 'CGPA 3.62 / 4.00',
//   },
// ];
const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Pabna University of Science and Technology',
    period: 'Aug 2025',
    result: 'CGPA 3.62 / 4.00',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Nachole Govt. College',
    period: '2019',
    result: 'GPA 5.00',
    award: 'Dutch-Bangla Bank Scholarship',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'Nachole Upazilla School',
    period: '2017',
    result: 'GPA 5.00',
    award: 'Dutch-Bangla Bank Scholarship',
  },
  {
    degree: 'Junior School Certificate (JSC)',
    result: 'GPA 5.00',
    award: 'Talent Pool Scholarship',
  },
  {
    degree: 'Primary School Certificate (PSC)',
    result: 'GPA 5.00',
    award: 'Talent Pool Scholarship',
  },
];

const problemSolving = [
  { site: 'Codeforces', solved: '450+', rating: '1083' },
  { site: 'CodeChef', solved: '150+', rating: '1480' },
  { site: 'LeetCode', solved: '220+', rating: '1489' },
  { site: 'UVA, HackerRank, LightOJ, CSES', solved: '300+', rating: null },
];

const honours = [
  { title: 'Champion', event: 'Intra-University Programming Contest', year: '2022' },
  { title: 'Champion', event: 'Solver Green Programming Contest 2.0', year: '2024' },
  { title: '1st Runner-Up', event: 'Solver Green Programming Contest 1.0', year: '2023' },
  { title: '2nd Runner-Up', event: 'IEEE Day Programming Contest', year: '2024' },
  { title: '6th Position', event: 'Rajshahi Math Olympiad', year: '2023' },
  { title: 'Participant', event: 'NCPC JU-2023 (Rank 148)', year: '2023' },
];

const leadership = ['Treasurer, PUST Programming Club', 'Active Member, CSE Programming Club, PUST'];

const timeline = [
  {
    period: 'Discover',
    title: 'Map the business flow',
    detail: 'Clarify actors, rules, exceptions, and reporting needs before a single model is built.',
  },
  {
    period: 'Build',
    title: 'Ship the clean core',
    detail: 'Design modules, views, APIs, tests, and dashboards around the operational reality.',
  },
  {
    period: 'Harden',
    title: 'Measure, refine, deploy',
    detail: 'Tune performance, close edge cases, document handoff points, and prepare teams for use.',
  },
];

function normalizeProject(project, index) {
  const fallback = fallbackProjects[index % fallbackProjects.length];

  return {
    ...fallback,
    ...project,
    id: project.id || fallback.id,
    category: project.category || fallback.category,
    desc: project.desc || fallback.desc,
    image: project.image || project.img || fallback.image,
    impact: project.impact || fallback.impact,
    stack: Array.isArray(project.stack) && project.stack.length ? project.stack : fallback.stack,
    role: project.role || fallback.role,
  };
}

// OLD: large cover image used by the old project cards and case study panel
// function ProjectImage({ project, compact = false }) {
//   return (
//     <div className={`project-image${compact ? ' compact' : ''}`}>
//       <img src={project.image} alt={`${project.title} project screenshot`} loading={compact ? 'lazy' : 'eager'} />
//       <span>{project.category}</span>
//     </div>
//   );
// }

function trackSpotlight(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.5 0h5V5a2.5 2.5 0 0 0-5 0v2Z"
      />
    </svg>
  );
}

function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch (error) {
      ctx = null;
    }
    if (!ctx) return undefined;
    const reduceMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const colors = ['45, 212, 191', '96, 165, 250', '129, 140, 248'];
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    let frame = 0;
    let lastPacket = 0;

    const linkDistance = () => Math.min(170, Math.max(110, width / 9));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, (width * height) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.2 + Math.random() * 1.6,
        color: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2,
      }));
      packets = [];
    };

    const neighbours = (node) => {
      const max = linkDistance();
      return nodes.filter((other) => other !== node && Math.hypot(other.x - node.x, other.y - node.y) < max);
    };

    const spawnPacket = (time) => {
      if (packets.length > 6 || time - lastPacket < 420) return;
      const from = nodes[Math.floor(Math.random() * nodes.length)];
      const options = neighbours(from);
      if (!options.length) return;
      lastPacket = time;
      packets.push({ from, to: options[Math.floor(Math.random() * options.length)], t: 0, hops: 3 + Math.floor(Math.random() * 4) });
    };

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height);
      const max = linkDistance();

      if (!reduceMotion) {
        nodes.forEach((node) => {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        });
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < max) {
            ctx.strokeStyle = `rgba(${a.color}, ${0.24 * (1 - dist / max)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const node = nodes[i];
        const pdist = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        if (pdist < max * 1.3) {
          ctx.strokeStyle = `rgba(45, 212, 191, ${0.35 * (1 - pdist / (max * 1.3))})`;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      nodes.forEach((node) => {
        const glow = 0.55 + 0.35 * Math.sin(time / 900 + node.phase);
        ctx.fillStyle = `rgba(${node.color}, ${glow})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        spawnPacket(time);
        packets = packets.filter((packet) => {
          packet.t += 0.018;
          if (packet.t >= 1) {
            packet.hops -= 1;
            const next = neighbours(packet.to).filter((n) => n !== packet.from);
            if (!packet.hops || !next.length) return false;
            packet.from = packet.to;
            packet.to = next[Math.floor(Math.random() * next.length)];
            packet.t = 0;
          }
          const x = packet.from.x + (packet.to.x - packet.from.x) * packet.t;
          const y = packet.from.y + (packet.to.y - packet.from.y) * packet.t;
          ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(packet.from.x, packet.from.y);
          ctx.lineTo(x, y);
          ctx.stroke();
          const halo = ctx.createRadialGradient(x, y, 0, x, y, 9);
          halo.addColorStop(0, 'rgba(204, 251, 241, 0.95)');
          halo.addColorStop(1, 'rgba(45, 212, 191, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, 9, 0, Math.PI * 2);
          ctx.fill();
          return true;
        });
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };

    resize();
    draw();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas className="network-bg" ref={canvasRef} aria-hidden="true" />;
}

function App() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  // OLD: one case study panel was always open below the project list
  // const [selectedProjectId, setSelectedProjectId] = useState(fallbackProjects[0].id);
  const [openProjectId, setOpenProjectId] = useState(null);
  // OLD: const [sourceLabel, setSourceLabel] = useState('Curated portfolio');
  // OLD: panel scroll target, replaced by the case study dialog
  // const projectDetailsRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [contact, setContact] = useState({
    name: '',
    email: '',
    scope: 'Odoo workflow automation',
  });

  useEffect(() => {
    if (typeof fetch !== 'function') {
      return undefined;
    }

    const controller = new AbortController();

    fetch('http://localhost:5001/api/projects', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Projects API unavailable');
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) {
          return;
        }

        const normalizedProjects = data.map(normalizeProject);
        setProjects(normalizedProjects);
        // OLD: setSelectedProjectId(normalizedProjects[0].id);
        // OLD: setSourceLabel('Live project API');
      })
      .catch(() => {
        // OLD: setSourceLabel('Curated portfolio');
      });

    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  // OLD: selected project for the always-open case study panel
  // const selectedProject = useMemo(() => {
  //   const fromFiltered = filteredProjects.find((project) => project.id === selectedProjectId);
  //   return fromFiltered || filteredProjects[0] || projects[0];
  // }, [filteredProjects, projects, selectedProjectId]);
  //
  // const handleProjectSelect = (projectId) => {
  //   setSelectedProjectId(projectId);
  //   window.requestAnimationFrame(() => {
  //     projectDetailsRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  //   });
  // };

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const featuredProject = useMemo(
    () => filteredProjects.find((project) => project.featured),
    [filteredProjects]
  );

  const gridProjects = useMemo(
    () => filteredProjects.filter((project) => project !== featuredProject),
    [filteredProjects, featuredProject]
  );

  const openProject = useMemo(
    () => projects.find((project) => project.id === openProjectId) || null,
    [projects, openProjectId]
  );

  const openCaseStudy = (projectId, trigger) => {
    lastTriggerRef.current = trigger || null;
    setOpenProjectId(projectId);
  };

  const closeCaseStudy = () => {
    setOpenProjectId(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  };

  useEffect(() => {
    if (!openProjectId) {
      return undefined;
    }

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpenProjectId(null);
        window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
      }
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openProjectId]);

  const mailSubject = encodeURIComponent(`Portfolio inquiry from ${contact.name || 'a new client'}`);
  const mailBody = encodeURIComponent(
    `Hi Naim,\n\nI would like to discuss: ${contact.scope}\n\nName: ${contact.name}\nEmail: ${contact.email}`
  );
  const mailtoHref = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  // OLD: random floating dots in the background, replaced by NetworkBackground
  // const motionBullets = useMemo(() => {
  //   const colors = ['#0f766e', '#2563eb', '#64748b', '#b7791f'];
  //   const edgePoint = (edge) => {
  //     if (edge === 'left') {
  //       return { x: -8, y: 8 + Math.random() * 84 };
  //     }
  //     if (edge === 'right') {
  //       return { x: 108, y: 8 + Math.random() * 84 };
  //     }
  //     if (edge === 'top') {
  //       return { x: 8 + Math.random() * 84, y: -8 };
  //     }
  //     return { x: 8 + Math.random() * 84, y: 108 };
  //   };
  //
  //   return Array.from({ length: 18 }, (_, index) => {
  //     const edges = ['left', 'right', 'top', 'bottom'];
  //     const startEdge = edges[index % edges.length];
  //     const endEdge = edges[(index + 1 + Math.floor(Math.random() * 3)) % edges.length];
  //     const start = edgePoint(startEdge);
  //     const end = edgePoint(endEdge);
  //     const mid = {
  //       x: (start.x + end.x) / 2 + (Math.random() * 42 - 21),
  //       y: (start.y + end.y) / 2 + (Math.random() * 42 - 21),
  //     };
  //
  //     return {
  //       id: `motion-bullet-${index + 1}`,
  //       style: {
  //         '--from-x': `${start.x}vw`,
  //         '--from-y': `${start.y}vh`,
  //         '--mid-x': `${mid.x}vw`,
  //         '--mid-y': `${mid.y}vh`,
  //         '--to-x': `${end.x}vw`,
  //         '--to-y': `${end.y}vh`,
  //         '--duration': `${7 + Math.random() * 9}s`,
  //         '--delay': `${Math.random() * -12}s`,
  //         '--size': `${7 + Math.random() * 5}px`,
  //         '--bullet-color': colors[index % colors.length],
  //       },
  //     };
  //   });
  // }, []);

  return (
    <div className="portfolio-shell" id="top">
      {/* OLD: random floating dots in the background
      <div className="motion-bullets" aria-hidden="true">
        {motionBullets.map((bullet) => (
          <span className="motion-bullet" key={bullet.id} style={bullet.style} />
        ))}
      </div>
      */}
      <NetworkBackground />
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Naim Reza portfolio home">
          <span>NR</span>
        </a>
        <nav className="site-nav" aria-label="Portfolio sections">
          {/* OLD: Work, Capabilities, Process, Contact */}
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-action" href="#contact">
          Start project
        </a>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* OLD: <p className="eyebrow">Odoo ERP, automation, React dashboards</p> */}
            <p className="eyebrow">Odoo ERP · Python backend · API integration</p>
            <div className="hero-title-area">
              <h1 id="hero-title">{profile.name}</h1>
              <motion.div
                className="robot-greeting"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  x: [0, 5, 0],
                  y: [0, -8, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.55, delay: 0.35 },
                  scale: { duration: 0.55, delay: 0.35 },
                  x: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                  y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                }}
                drag
                dragConstraints={{ top: -24, right: 24, bottom: 24, left: -24 }}
                dragElastic={0.35}
                whileHover={{ scale: 1.03 }}
                whileDrag={{ scale: 1.06 }}
                aria-label="AI assistant greeting"
              >
                <img className="robot-img" src="/robot.png" alt="AI assistant robot avatar" />
                <div className="robot-message">
                  <span>Hi, I am Naim's AI helper.</span>
                </div>
              </motion.div>
            </div>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-lede">{profile.headline}</p>

            <div className="hero-actions" aria-label="Primary actions">
              <a className="primary-action" href="#work">
                View work
              </a>
              <a className="secondary-action" href={profile.cv} target="_blank" rel="noreferrer">
                Download CV
              </a>
              <a className="secondary-action" href={mailtoHref}>
                Email Naim
              </a>
            </div>

            <div className="stats-grid" aria-label="Portfolio metrics">
              {stats.map((stat) => (
                <div className="stat-tile" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.aside
            className="profile-panel"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            aria-label="Profile summary"
          >
            <div className="profile-image-wrap">
              <img src="/profile.png" alt="Naim Reza" />
            </div>
            <div className="profile-details">
              {/* OLD: "Available for selected builds" panel text and source label strip */}
              <span className="availability">Odoo Developer at Betopia Group</span>
              <h2>Sales and manufacturing ERP, built for production.</h2>
              <p>
                Based in {profile.location}. B.Sc. in Computer Science and Engineering from PUST, with a strong
                algorithmic foundation and 900+ solved problems.
              </p>
            </div>
            <div className="system-strip">
              <span>Odoo 16 / 17 / 19</span>
              <span>Python · OWL JS · PostgreSQL</span>
            </div>
          </motion.aside>
        </section>

        <section className="section-band" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading">
            <p className="eyebrow">Capability stack</p>
            <h2 id="capabilities-title">Built for operational software, not decoration.</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <motion.article
                className="capability-card"
                onMouseMove={trackSpotlight}
                key={capability.title}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              >
                <h3>{capability.title}</h3>
                <p>{capability.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* OLD: zigzag cards with large images and an always-open case study panel
        <section className="section-band work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Case studies across ERP, automation, AI, and product systems.</h2>
            </div>
            <div className="filter-bar" role="tablist" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  className={category === activeCategory ? 'filter-button active' : 'filter-button'}
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={category === activeCategory}
                  onClick={() => {
                    setActiveCategory(category);
                    const nextProject =
                      category === 'All'
                        ? projects[0]
                        : projects.find((project) => project.category === category);
                    setSelectedProjectId(nextProject?.id || projects[0].id);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="work-layout">
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <motion.button
                  className={project.id === selectedProject?.id ? 'project-card active' : 'project-card'}
                  key={project.id}
                  type="button"
                  onClick={() => handleProjectSelect(project.id)}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <ProjectImage project={project} compact />
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-card-footer">
                    <strong>{project.impact}</strong>
                    <span>{project.stack.slice(0, 2).join(' + ')}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            <AnimatePresence initial={false}>
              {selectedProject && (
                <motion.aside
                  className="case-study-panel"
                  ref={projectDetailsRef}
                  id="project-details"
                  key={selectedProject.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.12 }}
                  aria-label={`${selectedProject.title} details`}
                >
                  <div className="case-meta">
                    <span>{selectedProject.category}</span>
                    <span>{selectedProject.stack.length} tools</span>
                    <span>{sourceLabel}</span>
                  </div>
                  <ProjectImage project={selectedProject} />
                  <span className="case-label">Focused case study</span>
                  <h3>{selectedProject.title}</h3>
                  <p>{selectedProject.desc}</p>
                  <div className="impact-box">
                    <span>Impact</span>
                    <strong>{selectedProject.impact}</strong>
                  </div>
                  <div className="stack-list" aria-label="Project stack">
                    {selectedProject.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="role-note">
                    <span>Role</span>
                    <p>{selectedProject.role}</p>
                  </div>
                  {selectedProject.repo && (
                    <a className="case-link" href={selectedProject.repo} target="_blank" rel="noreferrer">
                      View repository
                    </a>
                  )}
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </section>
        */}
        <section className="section-band" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <p className="eyebrow">Professional experience</p>
            <h2 id="experience-title">Building production ERP for real operations.</h2>
          </div>
          <ol className="xp-list">
            {experience.map((job) => (
              <li className={job.current ? 'xp-item is-current' : 'xp-item'} key={`${job.company}-${job.period}`}>
                <div className="xp-rail" aria-hidden="true">
                  <span className="xp-dot" />
                </div>
                <article className="xp-card" onMouseMove={trackSpotlight}>
                  <header className="xp-head">
                    <div>
                      <h3>
                        {job.role} <span>@ {job.company}</span>
                      </h3>
                      <p className="xp-focus">{job.focus}</p>
                    </div>
                    <div className="xp-when">
                      {job.current && <span className="pf-badge">Current</span>}
                      <strong>{job.period}</strong>
                      <span>{job.place}</span>
                    </div>
                  </header>
                  <ul className="xp-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="pf-tags" aria-label="Tech stack">
                    {job.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="section-band work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading pf-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Case studies across ERP, automation, AI, and product systems.</h2>
              <p className="pf-sub">
                {projects.length} projects: Odoo modules, REST APIs, AI services, and apps. Open a card for the full
                case study.
              </p>
            </div>
            <div className="pf-filters" role="tablist" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  className={category === activeCategory ? 'pf-filter is-active' : 'pf-filter'}
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={category === activeCategory}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  <span className="pf-count">{categoryCounts[category] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          {featuredProject && (
            <article
              className="pf-featured"
              aria-labelledby={`pf-title-${featuredProject.id}`}
              onMouseMove={trackSpotlight}
            >
              <img className="pf-featured-img" src={featuredProject.image} alt="" width="1600" height="900" />
              <div className="pf-featured-body">
                <div className="pf-meta">
                  <span className="pf-badge">Current work</span>
                  <span className={`pf-cat pf-cat-${featuredProject.category.toLowerCase()}`}>
                    {featuredProject.category}
                  </span>
                </div>
                <h3 id={`pf-title-${featuredProject.id}`}>{featuredProject.title}</h3>
                <p className="pf-desc pf-desc-full">{featuredProject.desc}</p>
                <p className="pf-impact">{featuredProject.impact}</p>
                <ul className="pf-tags" aria-label="Tech stack">
                  {featuredProject.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="pf-actions">
                  <button
                    className="pf-btn"
                    type="button"
                    onClick={(event) => openCaseStudy(featuredProject.id, event.currentTarget)}
                  >
                    View case study
                  </button>
                  {featuredProject.repo ? (
                    <a className="pf-link" href={featuredProject.repo} target="_blank" rel="noreferrer">
                      GitHub &#8599;
                    </a>
                  ) : (
                    <span className="pf-private">Private client repository</span>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* OLD: first version of the compact project cards
          <div className="pf-grid">
            {gridProjects.map((project) => (
              <article className="pf-card" key={project.id} aria-labelledby={`pf-title-${project.id}`}>
                <div className="pf-card-head">
                  <img className="pf-thumb" src={project.image} alt="" loading="lazy" width="1600" height="900" />
                  <div>
                    <span className={`pf-cat pf-cat-${project.category.toLowerCase()}`}>{project.category}</span>
                    <h3 id={`pf-title-${project.id}`}>{project.title}</h3>
                  </div>
                </div>
                <p className="pf-desc">{project.desc}</p>
                <p className="pf-impact">{project.impact}</p>
                <ul className="pf-tags" aria-label="Tech stack">
                  {project.stack.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  {project.stack.length > 4 && <li>+{project.stack.length - 4}</li>}
                </ul>
                <div className="pf-actions">
                  <button
                    className="pf-link"
                    type="button"
                    onClick={(event) => openCaseStudy(project.id, event.currentTarget)}
                  >
                    Case study &#8594;
                  </button>
                  {project.repo ? (
                    <a className="pf-link pf-link-muted" href={project.repo} target="_blank" rel="noreferrer">
                      GitHub &#8599;
                    </a>
                  ) : (
                    <span className="pf-private">Private repository</span>
                  )}
                </div>
              </article>
            ))}
          </div>
          */}
          <div className="pf-grid">
            {gridProjects.map((project) => (
              <article
                className="pf-card"
                key={project.id}
                aria-labelledby={`pf-title-${project.id}`}
                onMouseMove={trackSpotlight}
              >
                <span className="pf-index" aria-hidden="true">
                  {String(filteredProjects.indexOf(project) + 1).padStart(2, '0')}
                </span>
                <div className="pf-card-head">
                  <div className="pf-thumb-frame">
                    <img className="pf-thumb" src={project.image} alt="" loading="lazy" width="1600" height="900" />
                  </div>
                  <div>
                    <span className={`pf-cat pf-cat-${project.category.toLowerCase()}`}>{project.category}</span>
                    <h3 id={`pf-title-${project.id}`}>{project.title}</h3>
                  </div>
                </div>
                <p className="pf-desc">{project.desc}</p>
                <div className="pf-metric">
                  <span>Impact</span>
                  <strong>{project.impact}</strong>
                </div>
                <ul className="pf-tags" aria-label="Tech stack">
                  {project.stack.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  {project.stack.length > 4 && <li>+{project.stack.length - 4}</li>}
                </ul>
                <div className="pf-actions">
                  <button
                    className="pf-cta"
                    type="button"
                    onClick={(event) => openCaseStudy(project.id, event.currentTarget)}
                  >
                    Case study
                    <span className="pf-arrow" aria-hidden="true">
                      &#8594;
                    </span>
                  </button>
                  {project.repo ? (
                    <a
                      className="pf-icon-btn"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      title="View on GitHub"
                    >
                      <GitHubIcon />
                    </a>
                  ) : (
                    <span className="pf-private-chip" title="Client code, not public">
                      <LockIcon />
                      Private
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {openProject && (
            <motion.div
              className="pf-overlay"
              key="case-study"
              onClick={closeCaseStudy}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <motion.div
                className="pf-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pf-modal-title"
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.18 }}
              >
                <button
                  className="pf-close"
                  type="button"
                  ref={closeButtonRef}
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                >
                  &#215;
                </button>
                <div className="pf-modal-head">
                  <img className="pf-modal-img" src={openProject.image} alt="" width="1600" height="900" />
                  <div>
                    <span className={`pf-cat pf-cat-${openProject.category.toLowerCase()}`}>
                      {openProject.category}
                    </span>
                    <h3 id="pf-modal-title">{openProject.title}</h3>
                  </div>
                </div>
                <p className="pf-modal-desc">{openProject.desc}</p>
                <dl className="pf-facts">
                  <div>
                    <dt>Impact</dt>
                    <dd>{openProject.impact}</dd>
                  </div>
                  <div>
                    <dt>My role</dt>
                    <dd>{openProject.role}</dd>
                  </div>
                </dl>
                <ul className="pf-tags" aria-label="Tech stack">
                  {openProject.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="pf-actions">
                  {openProject.repo ? (
                    <a className="pf-btn" href={openProject.repo} target="_blank" rel="noreferrer">
                      View repository &#8599;
                    </a>
                  ) : (
                    <span className="pf-private">Private client repository</span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OLD: percentage skill bars
        <section className="section-band skill-section" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">Engineering depth</p>
            <h2 id="skills-title">A practical stack for serious business systems.</h2>
          </div>
          <div className="skill-layout">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>
                <div>
                  <strong>{skill.name}</strong>
                  <span>{skill.level}%</span>
                </div>
                <progress max="100" value={skill.level}>
                  {skill.level}%
                </progress>
              </div>
            ))}
          </div>
        </section>
        */}
        <section className="section-band skill-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">Technical skills</p>
            <h2 id="skills-title">A practical stack for serious business systems.</h2>
          </div>
          <div className="sk-grid">
            {skillGroups.map((group) => (
              <article className="sk-card" key={group.title} onMouseMove={trackSpotlight}>
                <h3>{group.title}</h3>
                <ul className="pf-tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="sk-exploring">
            <span>Currently exploring</span>
            <ul>
              {exploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-band" id="education" aria-labelledby="education-title">
          <div className="section-heading">
            <p className="eyebrow">Education & achievements</p>
            <h2 id="education-title">Computer science roots, competitive programming habits.</h2>
          </div>
          <div className="ed-layout">
            <div className="ed-col">
              <article className="ed-card">
                <h3>Education</h3>
                <ul className="ed-list">
                  {education.map((item) => (
                    <li key={item.degree}>
                      <div>
                        <strong>{item.degree}</strong>
                        {item.school && <span>{item.school}</span>}
                        {item.award && <span className="ed-award">{item.award}</span>}
                      </div>
                      <div className="ed-meta">
                        {item.period && <span>{item.period}</span>}
                        <em>{item.result}</em>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="ed-card">
                <h3>Leadership & activities</h3>
                <ul className="ed-bullets">
                  {leadership.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
            <div className="ed-col">
              <article className="ed-card">
                <div className="ed-card-head">
                  <h3>Problem solving</h3>
                  <span className="ed-total">900+ solved</span>
                </div>
                <div className="ps-grid">
                  {problemSolving.map((item) => (
                    <div className="ps-tile" key={item.site}>
                      <strong>{item.solved}</strong>
                      <span>{item.site}</span>
                      {item.rating && <em>Rating {item.rating}</em>}
                    </div>
                  ))}
                </div>
              </article>
              <article className="ed-card">
                <h3>Honours & achievements</h3>
                <ul className="hn-list">
                  {honours.map((item) => (
                    <li key={item.event}>
                      <span className={item.title === 'Champion' ? 'hn-badge is-gold' : 'hn-badge'}>{item.title}</span>
                      <span className="hn-event">{item.event}</span>
                      <span className="hn-year">{item.year}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section-band process-section" id="process" aria-labelledby="process-title">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Delivery process</p>
              <h2 id="process-title">From operational pain to shipped software.</h2>
            </div>
            <p className="section-copy">
              The strongest ERP work starts with business reality, then turns it into models,
              permissions, screens, automations, and reporting that match how teams operate.
            </p>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <article className="timeline-item" key={item.period} onMouseMove={trackSpotlight}>
                <span>{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Have an ERP workflow, dashboard, or automation that needs a sharper system?</h2>
            <p>
              Send the short version and I will shape it into a technical plan, module map,
              and delivery path.
            </p>
            <div className="contact-links">
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <a href={profile.cv} target="_blank" rel="noreferrer">
                CV (PDF)
              </a>
            </div>
          </div>

          <form className="contact-form" aria-label="Project inquiry">
            <label>
              Name
              <input
                type="text"
                value={contact.name}
                onChange={(event) => setContact({ ...contact, name: event.target.value })}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={contact.email}
                onChange={(event) => setContact({ ...contact, email: event.target.value })}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Project focus
              <select
                value={contact.scope}
                onChange={(event) => setContact({ ...contact, scope: event.target.value })}
              >
                {/* OLD: Odoo workflow automation, Custom ERP module, React dashboard, AI assisted business tool */}
                <option>Odoo workflow automation</option>
                <option>Sales or manufacturing ERP</option>
                <option>Custom ERP module</option>
                <option>REST API integration</option>
                <option>AI assisted business tool</option>
              </select>
            </label>
            <a className="primary-action full-width" href={mailtoHref}>
              Compose email
            </a>
          </form>
        </section>
      </main>

      {/* OLD: footer without copyright
      <footer className="site-footer">
        <span>Designed and built for {profile.name}</span>
        <a href="#top">Back to top</a>
      </footer>
      */}
      <footer className="site-footer">
        <div className="footer-brand">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span className="footer-note">{profile.role} &middot; {profile.location}</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a className="footer-top" href="#top">Back to top &#8593;</a>
        </nav>
      </footer>
    </div>
  );
}

export default App;
