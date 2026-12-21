/**
 * Site-wide content: navigation, mega menus, footer, offices.
 * Source: Figma frames "Desktop / Homepage", "Navigation menus / Desktop",
 * "Tablet / Navigation open", "Mobile / Navigation open".
 */

/** Single destination for every consultation CTA. The design has no contact form,
 *  so CTAs lead to the offices / contact block in the footer. Change once here. */
export const CONTACT_HREF = '#contact';

export type MegaMenuKey = 'services' | 'industries' | 'blogs';

export interface NavItem {
  label: string;
  href: string;
  /** Opens a desktop mega menu instead of navigating. */
  menu?: MegaMenuKey;
}

/**
 * Nav labels are as designed. The design has five mega menus (Services, Company,
 * Industries, Technology Partners, Blogs) but the nav labels don't map 1:1.
 * Mapping used (documented in README → Design notes):
 *   Service → Services menu, Industries → Industries menu, Blog → Blogs menu,
 *   Outcome → case studies section, How we work → process section.
 */
export const NAV: NavItem[] = [
  { label: 'Outcome', href: '#case-studies' },
  { label: 'Service', href: '#services', menu: 'services' },
  { label: 'How we work', href: '#process' },
  { label: 'Industries', href: '#industries', menu: 'industries' },
  { label: 'Blog', href: '#insights', menu: 'blogs' },
];

export const SERVICES_MENU = [
  { title: 'AI Consulting', links: ['AI Readiness Assessment', 'AI Use Case Discovery', 'AI ROI & Feasibility', 'AI Transformation'] },
  { title: 'AI Development', links: ['AI Agent Development', 'AI Chatbot Development', 'RAG Development', 'Custom LLM Applications', 'Predictive AI'] },
  { title: 'AI Automation', links: ['Intelligent Document Processing', 'CRM & ERP Automation', 'AI Workflow Automation', 'Email Support Automation'] },
  { title: 'Conversational AI', links: ['AI Chatbot Development', 'Voice AI Agents', 'Customer Support Automation', 'AI Sales Assistants'] },
  { title: 'AI Integration', links: ['Legacy System Modernisation', 'API Development & Integration', 'Microservices Architecture', 'Enterprise AI Deployment', 'AI Security & Compliance'] },
  { title: 'AI Product Development', links: ['AI MVP Development', 'AI SaaS Development', 'AI Web Applications', 'AI Mobile Apps'] },
  { title: 'AI Infrastructure', links: ['Cloud Infrastructure for AI', 'AI Model Deployment', 'CI/CD for AI Systems', 'Scalable AI Architecture', 'GPU Computing Setup'] },
  { title: 'AI Data Engineering', links: ['Data Warehousing', 'Data Engineering', 'Real-time Data Processing', 'BI & Analytics'] },
];

export const INDUSTRIES_MENU = [
  'Banking and Financial',
  'Insurance',
  'Healthcare and Life Sciences',
  'Manufacturing',
  'Retail and Consumer Goods',
  'Travel and Hospitality',
  'Real Estate',
  'Education',
];

export const BLOGS_MENU = {
  categories: ['Blogs', 'Guides', 'Press Releases'],
  recommended: [
    'ERP Permission: Manage user roles and access with the right level of control',
    'TallyPrime Sync: Keep your business and accounting data in sync',
    'AI Photo Grading: Speed up review workflows with consistent quality checks',
  ],
};

export const OFFICES = [
  { country: 'United States', flag: 'us', address: '79 Madison Ave, Manhattan, NY 10001, USA' },
  { country: 'UAE', flag: 'ae', address: 'Meydan Grand Stand 6th floor, Meydan Road, Nad Al Sheba, Dubai' },
  { country: 'Australia', flag: 'au', address: '96 Cleveland Street, Stones Corner, QLD 4120' },
  // Postcode reproduced as designed ("20304"); flagged in README for client confirmation.
  { country: 'India', flag: 'in', address: 'Plot Number 3, Sector 135, Noida-20304, Delhi-NCR, India' },
  { country: 'United Kingdom', flag: 'gb', address: '3rd Floor, 86–90 Paul Street, EC2A 4NE London, UK' },
  { country: 'Canada', flag: 'ca', address: 'Suite 3810, Bankers Hall West, 888 3rd Street SW, Calgary, Alberta' },
];

/** Footer link columns. Anchors point to homepage sections where one exists;
 *  other routes are planned pages outside this assignment's scope. */
export const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Our Company',
    links: [
      { label: 'About', href: '#process' },
      { label: 'Our Team', href: '#contact' },
      { label: 'Careers', href: '#contact' },
      { label: 'CSR', href: '#contact' },
      { label: 'Awards', href: '#certifications' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Compliances', href: '#certifications' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Digital Transformation', href: '#services' },
      { label: 'Consulting', href: '#services' },
      { label: 'Mobile App Development', href: '#services' },
      { label: 'Software Development', href: '#services' },
      { label: 'Cloud Services', href: '#services' },
      { label: 'Managed IT Services', href: '#services' },
    ],
  },
  {
    title: 'Portfolio',
    links: ['Cynix', 'Jintech', 'Hilson Technology', 'Wephix', 'Loggas Technology', 'Avaaz Automations'].map((l) => ({ label: l, href: '#case-studies' })),
  },
  {
    title: 'Technologies',
    links: ['Artificial Intelligence', 'Machine Learning', 'Generative AI', 'RAG & LLM', 'Computer Vision', 'Data Science'].map(
      (l) => ({ label: l, href: '#technology' }),
    ),
  },
  {
    title: 'Industries',
    links: ['Healthcare', 'Finance', 'Manufacturing', 'Education', 'Insurance', 'eCommerce'].map((l) => ({ label: l, href: '#industries' })),
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blogs', href: '#insights' },
      { label: 'Case Studies', href: '#case-studies' },
      { label: 'Whitepapers', href: '#insights' },
      { label: 'Guides', href: '#insights' },
      { label: 'News & Updates', href: '#insights' },
      { label: 'Events', href: '#contact' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '#contact' },
  { label: 'Terms & Services', href: '#contact' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
  { label: 'Contact', href: CONTACT_HREF },
];

/** Social profile URLs are not in the design — replace with the real handles. */
export const SOCIALS = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/' },
  { label: 'X', icon: 'x', href: 'https://x.com/' },
] as const;
