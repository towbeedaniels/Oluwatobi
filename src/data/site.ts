// Everything on the site lives here.

export const site = {
  name: 'Oluwatobi Daniels',
  role: 'Digital transformation leader · IT manager · Technology strategist',
  location: 'Lagos, Nigeria',
  timezone: 'Africa/Lagos',
  email: 'towbeedaniels@gmail.com',
  phone: '+234 805 983 0917',
  phoneHref: '+2348059830917',
  intro:
    'Driving digital transformation through strategic IT management, application support excellence, data security compliance and considered web solutions.',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/oluwatobi-daniel-sodiya' },
    { label: 'GitHub', href: 'https://github.com/towbeedaniels' },
  ],
}

export const stats = [
  { value: '5+', label: 'Years in IT leadership' },
  { value: '15%', label: 'Transaction growth' },
  { value: '25%', label: 'Infrastructure cost cut' },
  { value: '100%', label: 'Data compliance' },
]

export const capabilities = [
  'IT Strategy',
  'Digital Transformation',
  'Application Support',
  'Data Protection',
  'Cloud Migration',
  'Business Intelligence',
  'Network & Infrastructure',
  'Team Leadership',
]

export const about = {
  lead: 'I build the systems, teams and safeguards that let financial institutions grow without breaking.',
  paragraphs: [
    'Highly motivated and results-driven IT professional with over five years of progressive experience across technology application support, IT infrastructure leadership, data analysis and web development. Based in Lagos, I have a track record of driving digital transformation in the financial services sector.',
    'As Technology Application Support Manager at Alphamead Group, I oversee business-critical applications and lead the support teams behind them. Previously, as IT Manager and Data Protection Officer at Brent Mortgage Bank, I led the delivery of a new mobile banking product with Interswitch, NIBSS and NIP — lifting customer transactions 15% — and rebuilt core infrastructure for a 20% gain in system performance.',
    'My work sits where technology meets regulation and operations: application lifecycle management, data protection compliance, resilient networks and cross-functional delivery. I care about uptime, clean process, and technology that quietly does its job.',
  ],
  details: [
    ['Based in', 'Lagos, Nigeria'],
    ['Experience', '5+ years'],
    ['Education', 'BSc Business Administration'],
    ['Focus', 'Financial services & enterprise IT'],
  ],
  certifications: [
    { name: 'ITIL Foundation', year: '2022' },
    { name: 'Certified Data Protection Officer', year: '2021' },
    { name: 'Network Administration', year: '2020' },
  ],
}

export interface Role {
  period: string
  role: string
  company: string
  location: string
  points: string[]
}

export const experience: Role[] = [
  {
    period: 'Dec 2025 — Present',
    role: 'Technology Application Support Manager',
    company: 'Alphamead Group',
    location: 'Lagos, Nigeria',
    points: [
      'Oversaw full lifecycle management of business-critical applications — deployment, configuration, patching and version control — ensuring reliable performance.',
      'Managed integration of applications with existing IT infrastructure and third-party systems, improving operational efficiency and user experience.',
      'Led the design, implementation and mentoring of application support teams, establishing SLAs, escalation procedures and incident management protocols.',
      'Acted as primary liaison between IT and business units, translating requirements into technical solutions aligned with organisational goals.',
      'Implemented proactive monitoring and performance tuning to reduce downtime and improve user satisfaction.',
      'Drove continuous improvement of support processes using industry best practice and emerging technology.',
      'Planned and executed upgrades, migrations and new deployments with minimal disruption to business operations.',
    ],
  },
  {
    period: 'Oct 2021 — Aug 2025',
    role: 'IT Manager & Data Protection Officer',
    company: 'Brent Mortgage Bank Limited',
    location: 'Lagos, Nigeria',
    points: [
      'Spearheaded a new mobile banking app with Interswitch, NIBSS and NIP, achieving a 15% increase in customer transactions and a 10% lift in satisfaction within the first year.',
      'Optimised IT infrastructure through server virtualisation and network enhancements, adding 20% system performance and cutting downtime 5% over two years.',
      'Strengthened network security across servers, routers and switches, minimising breaches and protecting data confidentiality and integrity.',
      'Developed and enforced IT policies in line with banking regulation, ensuring data protection and risk mitigation.',
      'Managed IT vendor performance for cost-effectiveness and high-quality service delivery.',
      'Trained staff and improved IT literacy, reducing support tickets 15% over two years.',
      'Aligned IT initiatives with business goals, driving digital transformation and operational efficiency across the organisation.',
      'Implemented a new data protection policy, reducing data breaches 20% and improving data security 10%.',
      'Introduced an ITIL framework that cut incidents 15% and raised customer satisfaction 5%.',
      'Migrated critical applications to a cloud platform, improving scalability and reducing infrastructure costs 25%.',
    ],
  },
  {
    period: 'Sep 2020 — Oct 2021',
    role: 'Junior Data Analyst',
    company: 'Infonomics Technology Services',
    location: 'Lagos, Nigeria',
    points: [
      'Collected and analysed data across sources, identifying trends that supported business decisions and strategy.',
      'Built Power BI and Excel visualisations that made insights legible to non-technical stakeholders.',
      'Wrote SQL queries to extract, clean and manipulate data while preserving accuracy and integrity.',
      'Partnered with cross-functional teams on data-driven solutions aligned with organisational objectives.',
      'Maintained data models and dashboards, adding features and fixing defects to keep reporting dependable.',
      'Trained staff on analysis tools and techniques, raising data literacy across teams.',
    ],
  },
  {
    period: 'Jul 2018 — Nov 2019',
    role: 'Frontend Web Developer',
    company: 'Ceflix Scepter',
    location: 'Lagos, Nigeria',
    points: [
      'Developed user-friendly web applications in HTML, CSS and JavaScript.',
      'Implemented responsive layouts that held up across devices and screen sizes.',
      'Translated Adobe XD designs into pixel-accurate, functional interfaces.',
      'Improved page performance and load speed using GTmetrix as the measure.',
      'Integrated frontend interfaces with backend APIs for reliable data flow.',
      'Maintained existing applications, shipping new features and resolving defects.',
    ],
  },
]

export const expertise = [
  {
    title: 'Leadership & Delivery',
    items: ['IT strategy', 'ITIL service management', 'Project delivery', 'Vendor management', 'Policy & governance', 'Team leadership'],
  },
  {
    title: 'Infrastructure',
    items: ['Network administration', 'Server virtualisation', 'Cloud migration', 'Performance tuning', 'Systems integration'],
  },
  {
    title: 'Security & Compliance',
    items: ['Data protection (NDPR)', 'IT risk management', 'Security audits', 'Business continuity', 'Access control'],
  },
  {
    title: 'Data & Insight',
    items: ['Power BI', 'SQL', 'Data analysis', 'Dashboard design', 'Management reporting'],
  },
  {
    title: 'Build',
    items: ['HTML, CSS & JavaScript', 'React', 'Git', 'API integration', 'Responsive front-end'],
  },
]

export type ProjectCategory = 'Management' | 'Infrastructure' | 'Security' | 'Web'

export interface Project {
  title: string
  category: ProjectCategory
  context: string
  metric: string
  description: string
  tags: string[]
  href?: string
}

export const projects: Project[] = [
  {
    title: 'Mobile Banking Implementation',
    category: 'Management',
    context: 'Brent Mortgage Bank',
    metric: '15% more transactions',
    description:
      'Led a cross-functional team to launch a mobile banking product integrated with Interswitch, NIBSS and NIP — from requirements and vendor coordination through go-live support.',
    tags: ['Digital banking', 'Payments integration', 'Vendor coordination'],
  },
  {
    title: 'IT Infrastructure Optimisation',
    category: 'Infrastructure',
    context: 'Brent Mortgage Bank',
    metric: '20% faster systems',
    description:
      'Virtualised the server estate and rebuilt network foundations, adding a fifth more system performance and cutting infrastructure costs by a quarter.',
    tags: ['Virtualisation', 'Networking', 'Cost reduction'],
  },
  {
    title: 'Data Protection Framework',
    category: 'Security',
    context: 'Brent Mortgage Bank',
    metric: '100% compliance',
    description:
      'Authored and enforced data protection policy in line with banking regulation, reducing breach incidents 20% and raising measurable data security 10%.',
    tags: ['NDPR', 'Policy', 'Risk management'],
  },
  {
    title: 'Application Support Model',
    category: 'Management',
    context: 'Alphamead Group',
    metric: 'SLA-led support',
    description:
      'Built the support function from the ground up: clear service levels, escalation paths, incident management and proactive monitoring across critical applications.',
    tags: ['ITIL', 'Incident management', 'Team building'],
  },
  {
    title: 'Twinkle Trading & Consult',
    category: 'Web',
    context: 'Client work',
    metric: 'Live business site',
    description:
      'A professional website for a trading and consulting firm, with a modern responsive design and straightforward enquiry flow.',
    tags: ['Web development', 'React', 'Responsive design'],
    href: 'https://twinkletradingconsult.com/',
  },
  {
    title: 'Ojala Logic',
    category: 'Web',
    context: 'Self-initiated',
    metric: 'Live product site',
    description:
      'A web application showcasing logical solutions and interactive features, wrapped in a clean and modern interface.',
    tags: ['JavaScript', 'UI/UX', 'Front-end'],
    href: 'https://ojalogic.netlify.app/',
  },
  {
    title: 'Tech Visualizer',
    category: 'Web',
    context: 'Self-initiated',
    metric: 'Live learning tool',
    description:
      'An interactive visualisation tool that helps people understand complex technical concepts through visual representation.',
    tags: ['Data visualisation', 'Interactive tools', 'Education'],
    href: 'https://tech-visualizer.netlify.app/',
  },
]

export const services = [
  {
    title: 'Strategy & Advisory',
    summary: 'Technology decisions tied to what the business is actually trying to do.',
    items: ['IT strategy & roadmap', 'Digital transformation', 'IT policy & governance', 'Vendor management'],
  },
  {
    title: 'Technology & Infrastructure',
    summary: 'The plumbing that keeps revenue systems running, maintained deliberately.',
    items: ['Infrastructure management', 'Cloud migration', 'Application support & SLAs', 'Performance optimisation'],
  },
  {
    title: 'Security & Continuity',
    summary: 'Compliance that holds up to scrutiny and plans for the day something fails.',
    items: ['Data protection & compliance', 'IT security audits', 'Business continuity & recovery'],
  },
  {
    title: 'Data & Enablement',
    summary: 'Numbers people can use, and teams who know how to use them.',
    items: ['Power BI dashboards', 'SQL & reporting', 'Staff IT training', 'Web development & APIs'],
  },
]

export const testimonials = [
  {
    quote:
      'Oluwatobi transformed our IT infrastructure with remarkable efficiency. His expertise in data protection and compliance was invaluable to our organisation.',
    name: 'Sarah Johnson',
    role: 'CTO, Fintech Solutions',
  },
  {
    quote:
      'Working with Oluwatobi was a game-changer. His analytical approach and technical skill helped us optimise our systems beyond expectations.',
    name: 'Michael Chen',
    role: 'Operations Manager',
  },
]
