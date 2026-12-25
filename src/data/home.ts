/**
 * Homepage section content, in page order.
 * Copy is transcribed from the Figma frames. Unambiguous typos are corrected
 * (list in README → Design notes). Items marked `draft: true` have NO content in
 * the design (only one tab/accordion state was designed); their copy is assembled
 * from statements made elsewhere on the same page and must be confirmed by the client.
 */

export const hero = {
  title: 'AI Product Engineering Company Turning Ideas Into Real Results',
  intro: 'We design, build and scale reliable AI solutions for startups and enterprises, connected to the systems you already use.',
  cta: 'Consult Our Strategy Team',
  partnersLabel: 'Official AI Partners',
};

export const brands = {
  title: 'Trusted by the Disruptors and Fortune 500s',
  logos: [
    'jintech', 'cynix', 'hilson', 'wephix',
    'avaaz', 'loggas', 'dell', 'hp',
    'lenovo', 'acer', 'asus', 'apple',
    'microsoft', 'jockey', 'davis', 'indianaline',
  ],
};

export type IconName =
  | 'compass' | 'brain' | 'square-code' | 'message-square' | 'cog' | 'plug' | 'cloud' | 'database' | 'layers' | 'scan';

export interface Service {
  id: string;
  name: string;
  icon: IconName;
  tagline: string;
  capabilities: string[];
  draft?: boolean;
}

/** Service 1 is fully designed. Services 2–8: capabilities come from the
 *  Services mega menu in Figma; taglines are drafts. */
export const services = {
  title: 'AI Engineering Services Built Around Your Business',
  intro: 'Strategy, build and integration, all under one roof.',
  footnote:
    'As an AI agent development company and a custom AI development company, we take each capability from design to production, not just to a prototype.',
  capabilitiesLabel: 'Our capabilities',
  cta: 'Discuss this Service',
  items: [
    { id: 'strategy', name: 'AI Strategy and Consulting', icon: 'compass', tagline: 'Know where AI pays off before you build.',
      capabilities: ['Enterprise AI Consulting', 'AI Readiness Assessment', 'AI Use Case Discovery', 'AI ROI and Feasibility Analysis', 'AI Transformation Consulting'] },
    { id: 'custom', name: 'Custom AI Development', icon: 'brain', draft: true, tagline: 'AI agents and applications built for your workflows.',
      capabilities: ['AI Agent Development', 'AI Chatbot Development', 'RAG Development', 'Custom LLM Applications', 'Predictive AI'] },
    { id: 'product', name: 'AI Product Engineering', icon: 'square-code', draft: true, tagline: 'From MVP to production-ready AI products.',
      capabilities: ['AI MVP Development', 'AI SaaS Development', 'AI Web Applications', 'AI Mobile Apps'] },
    { id: 'conversational', name: 'Conversational AI', icon: 'message-square', draft: true, tagline: 'Assistants that answer in your brand’s tone, 24/7.',
      capabilities: ['AI Chatbot Development', 'Voice AI Agents', 'Customer Support Automation', 'AI Sales Assistants'] },
    { id: 'automation', name: 'Intelligent Automation', icon: 'cog', draft: true, tagline: 'Take repeat work off your team’s plate.',
      capabilities: ['Intelligent Document Processing', 'CRM & ERP Automation', 'AI Workflow Automation', 'Email Support Automation'] },
    { id: 'integration', name: 'AI Integration and Modernisation', icon: 'plug', draft: true, tagline: 'AI inside the systems you already run.',
      capabilities: ['Legacy System Modernisation', 'API Development & Integration', 'Microservices Architecture', 'Enterprise AI Deployment', 'AI Security & Compliance'] },
    { id: 'infrastructure', name: 'AI Infrastructure and MLOps', icon: 'cloud', draft: true, tagline: 'Deploy, monitor and scale AI reliably.',
      capabilities: ['Cloud Infrastructure for AI', 'AI Model Deployment', 'CI/CD for AI Systems', 'Scalable AI Architecture', 'GPU Computing Setup'] },
    { id: 'data', name: 'Data Engineering and Analytics', icon: 'database', draft: true, tagline: 'Clean, connected data your AI can trust.',
      capabilities: ['Data Warehousing', 'Data Engineering', 'Real-time Data Processing', 'BI & Analytics'] },
  ] satisfies Service[],
};

/** Only "Customer Service" is designed. Other descriptions are drafts and reuse its image. */
export const industries = {
  title: 'AI Solutions Built for Your Industry',
  intro: 'Every industry has its own data, rules and daily pressures, so we don’t use one AI model for all of them.',
  cta: 'Discuss Your Project',
  items: [
    { name: 'Customer Service', text: 'Virtual assistants answer customer queries 24/7, in your brand’s tone and from your own knowledge base. They prioritise urgent tickets, summarise long conversations and pass complex cases to the right agent with full context. Your team spends less time on repeat questions and more time solving real problems.' },
    { name: 'Retail and eCommerce', draft: true, text: 'AI that works inside your store and back office, from product data and support to demand planning, connected to platforms like Shopify.' },
    { name: 'Manufacturing', draft: true, text: 'Visual inspection at final QC and forecasting that plans demand and components, without slowing the line.' },
    { name: 'Healthcare', draft: true, text: 'Assistants and document automation designed with data protection and human review built in from the first workshop.' },
    { name: 'Cybersecurity', draft: true, text: 'Agents that act through each user’s existing permissions, so access stays exactly as tight as you’ve set it.' },
    { name: 'Education', draft: true, text: 'Support assistants and workflow automation that give staff more time for students.' },
    { name: 'Real Estate', draft: true, text: 'Lead handling, document processing and follow-ups automated, with people approving what goes out.' },
    { name: 'Insurance', draft: true, text: 'Faster document intake and case summaries, with every decision reviewed by your team.' },
    { name: 'Travel and Hospitality', draft: true, text: 'Guest assistants that answer around the clock and hand complex requests to the right person.' },
    { name: 'Media and Entertainment', draft: true, text: 'AI review workflows with consistent, high quality checks at scale.' },
    { name: 'Banking', draft: true, text: 'Governed AI that follows your access rules and data protection obligations.' },
    { name: 'FinTech', draft: true, text: 'Product AI built to production standards, with compliance planned in, not bolted on.' },
    { name: 'Telecom', draft: true, text: 'Support automation that triages tickets and passes complex cases on with full context.' },
    { name: 'Logistics', draft: true, text: 'Order tracking and reminders that keep every contract on track to payment.' },
  ] as { name: string; text: string; draft?: boolean }[],
};

export const consultCard = {
  title: ['Built It?', 'Now Let’s Make It Happen!'],
  text: 'From concept to deployment, we design and build custom AI solutions that drive real business impact.',
  points: ['Custom AI Development', 'AI Consulting Services', 'AI Product Engineering', 'Scalable Solutions'],
  cta: 'Consult Our AI Expert',
};

/** Rule 05 is fully designed. Bodies for 01–04 are taken verbatim from other
 *  sections of the page that describe the same principle. */
export const rules = {
  title: ['How We Build:', 'Five Rules We Don’t Break'],
  intro: 'As an AI agent development company, we follow these rules on every build.',
  items: [
    { n: '01', title: 'Integrate, Don’t Replace', draft: true, text: 'We build inside the software you already run, such as Odoo, TallyPrime and Shopify, instead of selling you a new platform.' },
    { n: '02', title: 'Agents Inherit Real Permissions', draft: true, text: 'Our agents don’t get special keys. They act through each user’s existing permissions, so access stays exactly as tight as you’ve set it.' },
    { n: '03', title: 'Drafts Before Decisions', draft: true, text: 'Before a quote, bid or customer reply leaves your business, someone on your team reviews it.' },
    { n: '04', title: 'Pilot on Real Work', draft: true, text: 'Real work, real users, measured results.' },
    { n: '05', title: 'Go Live in Phases', text: 'We release by team, branch or product line, never everywhere at once.' },
  ] as { n: string; title: string; text: string; draft?: boolean }[],
};

export interface CaseStudy {
  id: string;
  tab: string;
  name: string;
  sector?: string;
  logo: string;
  tone: 'cream' | 'mint' | 'aqua';
  paragraphs: string[];
  stats: { value: string; label: string }[];
  image?: string;
  draft?: boolean;
}

/** Cynix, Hilson and Jintech are designed. Wephix, Loggas and Avaaz have tabs but
 *  no card in the design — they show a holding card without invented metrics. */
export const caseStudies = {
  title: 'Real AI, Engineered by Sapiogen AI',
  /** Design says "View … Case Study"; no case-study pages exist, so the label says where it goes. */
  cta: 'Ask About This Project',
  items: [
    { id: 'cynix', tab: 'Cynix', name: 'CYNIX', sector: 'Computer Manufacturing', logo: 'cynix', tone: 'cream', image: 'case-cynix',
      paragraphs: [
        'CYNIX, a Make in India computer manufacturer, needed every unit checked before packing without slowing the line.',
        'We added AI visual inspection at final QC and a forecasting engine that plans demand and components across 7 product lines.',
      ],
      stats: [ { value: '100%', label: 'of units AI-inspected before packing' }, { value: 'Under 1 sec', label: 'per defect check' } ], },
    { id: 'jintech', tab: 'Jintech', name: 'Jintech', sector: 'IT Hardware Distribution', logo: 'jintech', tone: 'aqua', image: 'case-chip',
      paragraphs: [
        'Jintech, an IT hardware distributor, needed one connected system across its branches.',
        'We brought sales, service and repair onto one Odoo ERP, with a custom GeM module for bids, EMD/PBG and milestones.',
      ],
      stats: [ { value: '10,000+', label: 'customer records unified across 4 branches' }, { value: '100%', label: 'serial-number traceability' } ], },
    { id: 'hilson', tab: 'Hilson Technology', name: 'Hilson Technology', sector: 'Government Tenders and IT Supply', logo: 'hilson', tone: 'mint', image: 'case-chip',
      paragraphs: [
        'Hilson Technology needed a faster way to handle long GeM bid documents and keep every order on track.',
        'We built a bid analyst, a spec matcher and an order and CRAC tracker that send reminders on WhatsApp. Everything syncs both ways with TallyPrime, which stays the system of record.',
      ],
      stats: [ { value: 'Minutes', label: 'to summarise a bid PDF' }, { value: 'Zero', label: 'double entry, with every contract tracked to payment' } ], },
    { id: 'wephix', tab: 'Wephix', name: 'Wephix', logo: 'wephix', tone: 'cream', draft: true,
      paragraphs: ['AI photo grading that speeds up review workflows with consistent, high quality checks.'],
      stats: [] },
    { id: 'loggas', tab: 'Loggas Technology', name: 'Loggas Technology', logo: 'loggas', tone: 'mint', draft: true,
      paragraphs: ['The full case study is available on request. Talk to our team for the details.'],
      stats: [] },
    { id: 'avaaz', tab: 'Avaaz Automations', name: 'Avaaz Automations', logo: 'avaaz', tone: 'aqua', draft: true,
      paragraphs: ['The full case study is available on request. Talk to our team for the details.'],
      stats: [] },
  ] satisfies CaseStudy[],
};

export const growthCard = {
  title: ['Build AI That Moves', 'Your Business Forward.'],
  text: 'From intelligent automation to custom AI products, Sapiogen AI helps teams turn complex challenges into practical solutions.',
  clients: ['Jintech', 'Cynix', 'Avaaz', 'Wephix', 'Hilson Technology'],
  cta: 'Consult Our AI Expert',
};

export const security = {
  title: 'Security, Governance and Compliance You Can Count On',
  // Design repeats the heading as its subtitle; omitted (see README → Design notes).
  items: [
    { title: 'Nothing Goes Out Without a Human Check', image: 'security-review',
      text: 'Before a quote, bid or customer reply leaves your business, someone on your team reviews it. AI does the groundwork, and your people make the call.' },
    { title: 'The Same Access Rules You Already Trust', image: 'security-access',
      text: 'Our agents don’t get special keys. They act through each user’s existing permissions, so access stays exactly as tight as you’ve set it.' },
    { title: 'Compliance Planned In, Not Bolted On', image: 'security-compliance',
      text: 'Data protection laws such as India’s DPDP Act and GDPR shape how we design each system, right from the first workshop.' },
  ],
};

export const products = [
  {
    id: 'saga', logo: 'SAGA', image: 'saga', imageSide: 'left' as const,
    title: 'AI-Powered Development, Human-Approved Results',
    text: 'Saga is how Sapiogen AI builds software with AI agents. Built on our partnerships with Anthropic, OpenAI and AWS, it gives every stage of development its own specialist agent, while experienced engineers stay accountable for scope, design and every release.',
    cards: [
      { title: 'Discover', icon: 'compass', points: ['Business Goals', 'User Requirements', 'Technical Architecture'] },
      { title: 'Develop', icon: 'square-code', points: ['Frontend Engineering', 'Backend Services', 'Data and Integrations'] },
      { title: 'Deliver', icon: 'scan', points: ['Quality Assurance', 'Secure Deployment', 'Full Code Handover'] },
    ],
    secondary: { label: 'See How SAGA Works', href: '/#process' },
  },
  {
    id: 'saptal', logo: 'SAPTAL', image: 'saptal', imageSide: 'right' as const,
    title: 'Extend Your Team, Keep Full Control',
    text: 'SAPTAL gives you on-demand access to Sapiogen AI engineers who join your team and work the way you do. You set the priorities and manage the work, while we handle sourcing, screening and support, so your projects keep moving at the pace you need.',
    cards: [
      { title: 'AI and Data Talent', icon: 'database', points: ['AI and Agent Engineers', 'Data Engineers', 'Machine Learning Specialists'] },
      { title: 'Software Talent', icon: 'layers', points: ['Frontend Developers', 'Backend Developers', 'QA and DevOps Engineers'] },
      { title: 'Flexible Engagement', icon: 'scan', points: ['Part-Time or Full-Time', 'Short or Long Term', 'Easy to Scale'] },
    ],
    secondary: { label: 'Ask About SAPTAL' },
  },
] satisfies { id: string; logo: string; image: string; imageSide: 'left' | 'right'; title: string; text: string; cards: { title: string; icon: IconName; points: string[] }[]; secondary: { label: string; href?: string } }[];

/** Only "AI & Agents → Foundation Models" (Claude, Gemini) is designed with content.
 *  All other groups/tags are drafts built from tools named elsewhere on the page. */
export const techStack = {
  title: 'The Trusted Technology Stack Behind Our AI Product Engineering Company',
  leadTitle: 'The technology behind intelligent engineering.',
  leadText: 'Leading AI models, trusted frameworks and scalable infrastructure engineered to work together.',
  tabs: [
    { id: 'ai', label: 'AI & Agents', groups: [
      { title: 'Foundation Models', tags: ['Claude', 'Gemini'] },
      { title: 'Agent Development Frameworks', draft: true, tags: ['Claude Agent SDK', 'OpenAI Agents SDK', 'LangGraph'] },
      { title: 'Agent Memory', draft: true, tags: ['Vector Search', 'Knowledge Bases', 'Conversation Memory'] },
    ] },
    { id: 'data', label: 'Knowledge & Data', draft: true, groups: [
      { title: 'Retrieval (RAG)', tags: ['Embeddings', 'Vector Databases', 'Document Parsing'] },
      { title: 'Data Engineering', tags: ['Data Warehousing', 'Real-time Processing', 'ETL Pipelines'] },
      { title: 'Analytics', tags: ['BI Dashboards', 'Forecasting'] },
    ] },
    { id: 'automation', label: 'Automation & Integrations', draft: true, groups: [
      { title: 'ERP & Accounting', tags: ['Odoo', 'TallyPrime'] },
      { title: 'Commerce & Messaging', tags: ['Shopify', 'WhatsApp'] },
      { title: 'Government Procurement', tags: ['GeM'] },
    ] },
    { id: 'product', label: 'Product Engineering', draft: true, groups: [
      { title: 'Web Applications', tags: ['Frontend', 'Backend Services', 'APIs'] },
      { title: 'Mobile Apps', tags: ['iOS', 'Android'] },
      { title: 'Quality', tags: ['Automated Testing', 'Code Review'] },
    ] },
    { id: 'cloud', label: 'Cloud & Reliability', draft: true, groups: [
      { title: 'Cloud Platforms', tags: ['AWS', 'Vercel'] },
      { title: 'Delivery', tags: ['GitHub', 'CI/CD for AI Systems'] },
      { title: 'Operations', tags: ['AI Model Deployment', 'GPU Computing'] },
    ] },
  ] as { id: string; label: string; draft?: boolean; groups: { title: string; tags: string[]; draft?: boolean }[] }[],
};

export const partners = {
  title: ['Partnered With the Platforms', 'That Power Enterprise AI'],
  text: 'Sapiogen AI is an official partner of AWS, Vercel, GitHub, Anthropic and OpenAI. That lets us build, deploy and scale your AI on proven foundations, with the security and support enterprise teams expect.',
  watermark: 'Partners',
  items: [
    { id: 'aws', label: 'Amazon Web Services' },
    { id: 'vercel', label: 'Vercel' },
    { id: 'github', label: 'GitHub' },
    { id: 'anthropic', label: 'Anthropic' },
    { id: 'openai', label: 'OpenAI' },
  ],
};

export const process = {
  eyebrow: 'Our Engineering Process',
  title: 'From Discovery to Go-Live',
  intro: 'A structured engineering journey that transforms business challenges into reliable, scalable AI solutions.',
  steps: [
    { n: '01', title: 'Discovery', text: 'We map the workflow, data and success measures.' },
    { n: '02', title: 'Design', text: 'We plan integrations, review points and screens.' },
    { n: '03', title: 'Build', text: 'Short cycles, connected to your systems from day one.' },
    { n: '04', title: 'Pilot or Test', text: 'Real work, real users, measured results.' },
    { n: '05', title: 'Phased Go-Live', text: 'One team, branch or product line at a time.' },
  ],
};

export const certifications = {
  title: ['Our Path to Certified,', 'Responsible AI'],
  text: 'Our security, quality and AI governance practices follow globally recognised standards, so your data stays protected and your AI stays accountable from first build to daily use.',
  items: [
    { id: 'iso-42001', label: 'ISO 42001' },
    { id: 'iso-27001', label: 'ISO 27001' },
    { id: 'iso-9001', label: 'ISO 9001' },
    { id: 'soc2', label: 'SOC 2 Type 2' },
    { id: 'hipaa', label: 'HIPAA Compliant' },
    { id: 'gdpr', label: 'GDPR' },
    { id: 'pci', label: 'PCI DSS Compliant' },
  ],
};

/** The design repeats one placeholder testimonial three times. Reproduced as designed
 *  (typo "Spaiogen" fixed) and flagged for replacement with real client quotes. */
const placeholderQuote = {
  name: 'Rina P.',
  role: 'Business Owner',
  detail: 'Recent graduate, Marketing at Sapiogen',
  rating: 5,
  quote: 'Excellent experience from start to finish! The team was professional, responsive, and understood our requirements perfectly. The quality of work exceeded our expectations. Highly recommended for anyone looking for reliable service and outstanding results.',
};
export const testimonials = {
  title: 'What Our Clients Say',
  draft: true,
  items: [placeholderQuote, placeholderQuote, placeholderQuote],
};

/** Item 3 is designed. Items 1, 2 and 4 reuse claims from the FAQ's first answer. */
export const whyUs = {
  title: 'Why Businesses Choose Sapiogen AI',
  defaultIndex: 2,
  items: [
    { n: '1', title: 'Working Systems, Not Demos', draft: true, text: 'Many AI firms lead with big numbers and generic demos. We lead with working systems in the industries we serve.' },
    { n: '2', title: 'Built Inside Your Software', draft: true, text: 'We build inside the software you already run, such as Odoo, TallyPrime and Shopify, instead of selling you a new platform.' },
    { n: '3', title: 'Honest Advice From Day One', text: 'If AI isn’t the right fit for a problem, we’ll tell you upfront, and suggest a simpler, more cost-effective option where one exists. You get clear recommendations, realistic timelines and no inflated promises.' },
    { n: '4', title: 'People Stay in Control', draft: true, text: 'People review AI output before it reaches customers or portals, so speed never costs you control.' },
  ],
};

export const insights = {
  title: 'Insights Written by the Engineers Behind Our AI',
  text: 'Every project teaches us something new. Here our engineers share honest lessons, real results and practical ideas from building AI for growing businesses.',
  cta: 'Read Article',
  /** Add `href` to an item once its article is published; the button appears then. */
  items: [
    { category: 'ERP & Operations', title: 'ERP Permission', text: 'Manage user roles and access with the right of control', image: 'blog-erp', accent: '#3b5bdb' },
    { category: 'Integration', title: 'TallyPrime Sync', text: 'Keep your business and accounting data in sync', image: 'blog-tally', accent: '#e03131' },
    { category: 'Integration', title: 'AI Photo Grading', text: 'Use AI to speed up review workflows with consistent, high quality checks.', image: 'blog-photo', accent: '#7048e8' },
  ] as { category: string; title: string; text: string; image: string; accent: string; href?: string }[],
};

export const ctaBand = {
  title: ['Build AI That Moves', 'Your Business Forward.'],
  text: 'Bring one process that slows your team down. We’ll walk through how we’d build it, which systems it touches and how we’d test it before go-live.',
  cta: 'Consult Our Strategy Team',
};

/** Answer 1 is designed. Answers 2–10 are drafts assembled from statements made
 *  elsewhere on the page; confirm with the client before launch. */
export const faq = {
  title: 'Frequently Asked Questions',
  items: [
    { q: 'How does Sapiogen AI compare with other AI development companies?',
      a: 'Many AI firms lead with big numbers and generic demos. We lead with working systems in the industries we serve: AI inspection at CYNIX’s final QC, an ERP with AI agents at Jintech, a GeM assistant at Hilson Technology and photo grading at Wephix. We also build inside the software you already run, such as Odoo, TallyPrime and Shopify, instead of selling you a new platform. And people review AI output before it reaches customers or portals, so speed never costs you control.' },
    { q: 'Why choose a focused team like Sapiogen AI over a large AI agency?', draft: true,
      a: 'You work with the engineers who design and build your system. With SAGA, every stage of development has its own specialist agent, while experienced engineers stay accountable for scope, design and every release.' },
    { q: 'Has Sapiogen AI built AI for businesses like ours?', draft: true,
      a: 'Our work includes computer manufacturing (CYNIX), IT hardware distribution (Jintech) and government tenders and IT supply (Hilson Technology), and our industry solutions range from customer service and retail to banking and logistics.' },
    { q: 'How do you make sure the AI works in production, not just in a demo?', draft: true,
      a: 'We pilot on real work with real users and measured results, then go live in phases, one team, branch or product line at a time.' },
    { q: 'Can you add AI to Odoo, TallyPrime or the ERP we already use?', draft: true,
      a: 'Yes. We build inside the software you already run. At Hilson Technology, everything syncs both ways with TallyPrime, which stays the system of record, and Jintech runs sales, service and repair on one Odoo ERP.' },
    { q: 'Can Sapiogen AI build a GeM bid AI assistant for our team?', draft: true,
      a: 'Yes. For Hilson Technology we built a bid analyst, a spec matcher and an order tracker that summarises a bid PDF in minutes and tracks every contract to payment.' },
    { q: 'How does Sapiogen AI protect our business data?', draft: true,
      a: 'Our agents act through each user’s existing permissions, someone on your team reviews output before it leaves your business, and data protection laws such as India’s DPDP Act and GDPR shape how we design each system from the first workshop.' },
    { q: 'Who owns the code, models and data after the project?', draft: true,
      a: 'Every SAGA delivery ends with a full code handover. Ownership of models and data is set out in your agreement before work begins.' },
    { q: 'How much does an AI project cost, and when will we see a return?', draft: true,
      a: 'It depends on scope. Discovery maps the workflow, data and success measures, so you get clear recommendations and realistic timelines before you commit to a build.' },
    { q: 'Is Sapiogen AI an AI development company or an AI consulting company?', draft: true,
      a: 'Both. We help you find where AI pays off before you build, then design, build and scale it to production.' },
  ] as { q: string; a: string; draft?: boolean }[],
};

export const footer = {
  title: 'Global Presence. Local Impact',
  text: 'A trusted AI engineering partner for business worldwide.',
  rating: { score: '4.6/5', label: 'Client Reviews', source: 'Powered by Clutch' },
  copyright: `Copyright ©${new Date().getFullYear()} Sapiogen AI All Rights Reserved.`,
};
