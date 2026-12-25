/**
 * Site-wide content: navigation, mega menus, footer, offices.
 * Source: Figma frames "Desktop / Homepage", "Navigation menus / Desktop",
 * "Tablet / Navigation open", "Mobile / Navigation open".
 *
 * Links are root-relative (`/#id`) so they also work from the 404 page. A hash that
 * names a tab (`#svc-tab-product`) selects that tab — see src/scripts/tabs.ts.
 */

/**
 * Destination of every consultation CTA. Set PUBLIC_CONTACT_URL at build time to a
 * booking page, form or `mailto:` address. Without it, CTAs lead to the office
 * addresses in the footer: the design has no contact form, email or phone number.
 */
export const CONTACT_HREF: string = import.meta.env.PUBLIC_CONTACT_URL || '/#contact';

export type MegaMenuKey = 'services' | 'industries' | 'blogs';

export interface NavItem {
  label: string;
  href: string;
  /** Opens a desktop mega menu instead of navigating. */
  menu?: MegaMenuKey;
}

export interface Link {
  label: string;
  /** Leave out while the page doesn't exist: the link is then not rendered. */
  href?: string;
}

/** Drops links that have no destination yet, so visitors never hit a dead end. */
export const live = (links: Link[]) => links.filter((l): l is Required<Link> => Boolean(l.href));

/**
 * Nav labels are as designed. The design has five mega menus (Services, Company,
 * Industries, Technology Partners, Blogs) but the nav labels don't map 1:1.
 * Mapping used (documented in README → Design notes):
 *   Service → Services menu, Industries → Industries menu, Blog → Blogs menu,
 *   Outcome → case studies section, How we work → process section.
 */
export const NAV: NavItem[] = [
  { label: 'Outcome', href: '/#case-studies' },
  { label: 'Service', href: '/#services', menu: 'services' },
  { label: 'How we work', href: '/#process' },
  { label: 'Industries', href: '/#industries', menu: 'industries' },
  { label: 'Blog', href: '/#insights', menu: 'blogs' },
];

/** `href` opens the matching service in the homepage's service explorer. */
export const SERVICES_MENU = [
  { title: 'AI Consulting', href: '/#svc-tab-strategy', links: ['AI Readiness Assessment', 'AI Use Case Discovery', 'AI ROI & Feasibility', 'AI Transformation'] },
  { title: 'AI Development', href: '/#svc-tab-custom', links: ['AI Agent Development', 'AI Chatbot Development', 'RAG Development', 'Custom LLM Applications', 'Predictive AI'] },
  { title: 'AI Automation', href: '/#svc-tab-automation', links: ['Intelligent Document Processing', 'CRM & ERP Automation', 'AI Workflow Automation', 'Email Support Automation'] },
  { title: 'Conversational AI', href: '/#svc-tab-conversational', links: ['AI Chatbot Development', 'Voice AI Agents', 'Customer Support Automation', 'AI Sales Assistants'] },
  { title: 'AI Integration', href: '/#svc-tab-integration', links: ['Legacy System Modernisation', 'API Development & Integration', 'Microservices Architecture', 'Enterprise AI Deployment', 'AI Security & Compliance'] },
  { title: 'AI Product Development', href: '/#svc-tab-product', links: ['AI MVP Development', 'AI SaaS Development', 'AI Web Applications', 'AI Mobile Apps'] },
  { title: 'AI Infrastructure', href: '/#svc-tab-infrastructure', links: ['Cloud Infrastructure for AI', 'AI Model Deployment', 'CI/CD for AI Systems', 'Scalable AI Architecture', 'GPU Computing Setup'] },
  { title: 'AI Data Engineering', href: '/#svc-tab-data', links: ['Data Warehousing', 'Data Engineering', 'Real-time Data Processing', 'BI & Analytics'] },
];

export const INDUSTRIES_MENU = [
  { label: 'Banking and Financial', href: '/#ind-tab-banking' },
  { label: 'Insurance', href: '/#ind-tab-insurance' },
  { label: 'Healthcare and Life Sciences', href: '/#ind-tab-healthcare' },
  { label: 'Manufacturing', href: '/#ind-tab-manufacturing' },
  { label: 'Retail and Consumer Goods', href: '/#ind-tab-retail-and-ecommerce' },
  { label: 'Travel and Hospitality', href: '/#ind-tab-travel-and-hospitality' },
  { label: 'Real Estate', href: '/#ind-tab-real-estate' },
  { label: 'Education', href: '/#ind-tab-education' },
];

/** The design also lists "Guides" and "Press Releases"; add them once that content exists. */
export const BLOGS_MENU = [
  { label: 'ERP Permission: Manage user roles and access with the right level of control', image: 'blog-erp' },
  { label: 'TallyPrime Sync: Keep your business and accounting data in sync', image: 'blog-tally' },
  { label: 'AI Photo Grading: Speed up review workflows with consistent quality checks', image: 'blog-photo' },
];

export const OFFICES = [
  { country: 'United States', flag: 'us', address: '79 Madison Ave, Manhattan, NY 10001, USA' },
  { country: 'UAE', flag: 'ae', address: 'Meydan Grand Stand 6th floor, Meydan Road, Nad Al Sheba, Dubai' },
  { country: 'Australia', flag: 'au', address: '96 Cleveland Street, Stones Corner, QLD 4120' },
  // Postcode reproduced as designed ("20304"); flagged in README for client confirmation.
  { country: 'India', flag: 'in', address: 'Plot Number 3, Sector 135, Noida-20304, Delhi-NCR, India' },
  { country: 'United Kingdom', flag: 'gb', address: '3rd Floor, 86–90 Paul Street, EC2A 4NE London, UK' },
  { country: 'Canada', flag: 'ca', address: 'Suite 3810, Bankers Hall West, 888 3rd Street SW, Calgary, Alberta' },
];

/** Entries without an `href` are in the design but have no page yet, so they stay hidden. */
export const FOOTER_COLUMNS: { title: string; links: Link[] }[] = [
  {
    title: 'Our Company',
    links: [
      { label: 'About', href: '/#why-us' },
      { label: 'Our Team' },
      { label: 'Careers' },
      { label: 'CSR' },
      { label: 'Awards' },
      { label: 'How We Work', href: '/#process' },
      { label: 'Partners', href: '/#partners' },
      { label: 'Compliances', href: '/#certifications' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Digital Transformation', href: '/#svc-tab-strategy' },
      { label: 'Consulting', href: '/#svc-tab-strategy' },
      { label: 'Mobile App Development', href: '/#svc-tab-product' },
      { label: 'Software Development', href: '/#svc-tab-custom' },
      { label: 'Cloud Services', href: '/#svc-tab-infrastructure' },
      { label: 'Managed IT Services', href: '/#svc-tab-infrastructure' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Cynix', href: '/#cs-tab-cynix' },
      { label: 'Jintech', href: '/#cs-tab-jintech' },
      { label: 'Hilson Technology', href: '/#cs-tab-hilson' },
      { label: 'Wephix', href: '/#cs-tab-wephix' },
      { label: 'Loggas Technology', href: '/#cs-tab-loggas' },
      { label: 'Avaaz Automations', href: '/#cs-tab-avaaz' },
    ],
  },
  {
    title: 'Technologies',
    links: [
      { label: 'Artificial Intelligence', href: '/#tech-tab-ai' },
      { label: 'Machine Learning', href: '/#tech-tab-ai' },
      { label: 'Generative AI', href: '/#tech-tab-ai' },
      { label: 'RAG & LLM', href: '/#tech-tab-data' },
      { label: 'Computer Vision', href: '/#tech-tab-ai' },
      { label: 'Data Science', href: '/#tech-tab-data' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Healthcare', href: '/#ind-tab-healthcare' },
      { label: 'Finance', href: '/#ind-tab-banking' },
      { label: 'Manufacturing', href: '/#ind-tab-manufacturing' },
      { label: 'Education', href: '/#ind-tab-education' },
      { label: 'Insurance', href: '/#ind-tab-insurance' },
      { label: 'eCommerce', href: '/#ind-tab-retail-and-ecommerce' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blogs', href: '/#insights' },
      { label: 'Case Studies', href: '/#case-studies' },
      { label: 'Technology Stack', href: '/#technology' },
      { label: 'Security', href: '/#security' },
      { label: 'Whitepapers' },
      { label: 'Guides' },
      { label: 'News & Updates' },
      { label: 'Events' },
    ],
  },
];

/** Privacy Policy and Terms need approved legal text before they can be linked. */
export const LEGAL_LINKS: Link[] = [
  { label: 'Privacy Policy' },
  { label: 'Terms & Services' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
  { label: 'Contact', href: CONTACT_HREF },
];

/** Profile URLs are not in the design. Add `href` to show an icon in the footer. */
export const SOCIALS: (Link & { icon: string })[] = [
  { label: 'Instagram', icon: 'instagram' },
  { label: 'LinkedIn', icon: 'linkedin' },
  { label: 'X', icon: 'x' },
];
