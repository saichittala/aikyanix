import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SkeletonImage } from './Skeleton';
import {
  BarChart3,
  Bot,
  Brain,
  Cloud,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Handshake,
  Info,
  Layers,
  Mail,
  Menu,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { Badge as ArcBadge } from '@/components/arc/badge/badge';
import { Button as ArcButton } from '@/components/arc/button/button';
import { ArrowRight, LogoMark } from './Icons';

export const ROUTE_GROUPS: Record<string, string[]> = {
  services: [
    'services',
    'data-ai-delivery',
    'tech-debt-reduction',
    'data-strategy-architecture',
    'data-engineering-integration',
    'data-platforms-cloud-modernization',
    'analytics-bi-planning',
    'ai-machine-learning',
    'data-governance-quality-support',
  ],
  technology: [
    'technology',
    'sap-programs',
    'databricks',
    'azure-services',
    'data-analytics',
    'ai-agents',
  ],
  partner: ['partner'],
  about: ['about'],
  contact: ['contact', 'contact-partner'],
};

function getActiveGroup(route: string): string {
  for (const [group, list] of Object.entries(ROUTE_GROUPS)) {
    if (list.includes(route)) return group;
  }
  return '';
}

const ROUTE_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  services: 'Services',
  'data-ai-delivery': 'Data & AI Delivery',
  'tech-debt-reduction': 'Tech Debt Reduction',
  'data-strategy-architecture': 'Data Strategy & Architecture',
  'data-engineering-integration': 'Data Engineering & Integration',
  'data-platforms-cloud-modernization': 'Data Platforms & Cloud Modernization',
  'analytics-bi-planning': 'Analytics, BI & Planning',
  'ai-machine-learning': 'AI & Machine Learning',
  'data-governance-quality-support': 'Data Governance, Quality & Support',
  technology: 'Technology',
  'sap-programs': 'SAP Programs',
  databricks: 'Databricks',
  'azure-services': 'Azure Services',
  'data-analytics': 'Data & Analytics',
  'ai-agents': 'AI & Agents',
  partner: 'Partner With Us',
  contact: 'Contact',
  'contact-partner': 'Partner Inquiry',
  legal: 'Privacy Policy & Terms',
};

function getFooterCrumbs(route: string): Crumb[] {
  const r = route || 'home';
  if (r === 'home') return [];
  const crumbs: Crumb[] = [{ label: 'Home', href: '#home' }];
  const group = getActiveGroup(r);
  if (group === 'services' && r !== 'services') {
    crumbs.push({ label: 'Services', href: '#services' });
  } else if (group === 'technology' && r !== 'technology') {
    crumbs.push({ label: 'Technology', href: '#technology' });
  }
  crumbs.push({ label: ROUTE_LABELS[r] || r });
  return crumbs;
}

const SERVICE_MENU_ITEMS = [
  { href: '#data-ai-delivery', label: 'Data & AI Delivery', desc: 'End-to-end projects to production', featured: true, icon: Rocket },
  { href: '#tech-debt-reduction', label: 'Tech Debt Reduction', desc: 'Simplify pipelines, reports and platforms', featured: true, icon: Wrench },
  { href: '#data-strategy-architecture', label: 'Data Strategy & Architecture', desc: 'Assessments, roadmaps and design', icon: Layers },
  { href: '#data-engineering-integration', label: 'Data Engineering & Integration', desc: 'Reliable, tested data pipelines', icon: GitBranch },
  { href: '#data-platforms-cloud-modernization', label: 'Data Platforms & Cloud Modernization', desc: 'Warehouses, lakes and lakehouses', icon: Cloud },
  { href: '#analytics-bi-planning', label: 'Analytics, BI & Planning', desc: 'Trusted reporting and planning', icon: BarChart3 },
  { href: '#ai-machine-learning', label: 'AI & Machine Learning', desc: 'Production ML on ready data', icon: Brain },
  { href: '#data-governance-quality-support', label: 'Data Governance, Quality & Support', desc: 'Accuracy, access and operations', icon: ShieldCheck },
];

const TECHNOLOGY_MENU_ITEMS = [
  { href: '#sap-programs', label: 'SAP Programs', desc: 'BDC, Datasphere, SAC, BW & Joule', icon: Server },
  { href: '#databricks', label: 'Databricks', desc: 'Lakehouse, Unity Catalog & Genie', icon: Flame },
  { href: '#azure-services', label: 'Azure Services', desc: 'Data, integration & Microsoft Foundry', icon: Cloud },
  { href: '#data-analytics', label: 'Data & Analytics', desc: 'Power BI, Microsoft Fabric & Copilot', icon: Database },
  { href: '#ai-agents', label: 'AI & Agents', desc: 'Assistants and agents with guardrails', icon: Bot },
];

export function SiteNav({ currentRoute }: { currentRoute: string }) {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'technology' | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const activeGroup = getActiveGroup(currentRoute);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [currentRoute]);

  useEffect(() => {
    if (!open && !openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setOpenMenu(null);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [open, openMenu]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className={`site-nav${open ? ' is-open' : ''}`}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <a href="#home" className="nav-brand">
        <LogoMark width={38} height={36} />
        <span className="nav-brand-text">AIKYANIX CORE</span>
      </a>
      <ArcButton
        type="button"
        variant="ghost"
        size="sm"
        className="nav-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-nav-links"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </ArcButton>
      <div className="nav-links" id="main-nav-links">
        <div
          className="nav-item"
          onMouseEnter={() => setOpenMenu('services')}
        >
          <button
            type="button"
            className="nav-dropdown-trigger"
            aria-expanded={openMenu === 'services'}
            aria-current={activeGroup === 'services' ? 'page' : undefined}
            onClick={() => setOpenMenu((m) => (m === 'services' ? null : 'services'))}
          >
            <span className="nav-item-label">
              <Layers size={16} aria-hidden="true" />
              <span>Services</span>
            </span>
            <svg className="nav-chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {openMenu === 'services' && (
            <div className="nav-dropdown-menu mega">
              <a href="#services" className="nav-dropdown-head" onClick={() => setOpenMenu(null)}>
                <span className="nav-item-label">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Services overview</span>
                </span>
                <ArrowRight size={15} />
              </a>
              <div className="nav-dropdown-grid">
                {SERVICE_MENU_ITEMS.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`nav-dropdown-link${item.featured ? ' featured' : ''}`}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="nav-dropdown-title-row">
                        <ItemIcon size={15} className="nav-dropdown-item-icon" aria-hidden="true" />
                        <span>{item.label}</span>
                        {item.featured && (
                          <ArcBadge pill size="sm" color="amber">
                            Core
                          </ArcBadge>
                        )}
                      </span>
                      <span>{item.desc}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setOpenMenu('technology')}
        >
          <button
            type="button"
            className="nav-dropdown-trigger"
            aria-expanded={openMenu === 'technology'}
            aria-current={activeGroup === 'technology' ? 'page' : undefined}
            onClick={() => setOpenMenu((m) => (m === 'technology' ? null : 'technology'))}
          >
            <span className="nav-item-label">
              <Cpu size={16} aria-hidden="true" />
              <span>Technology</span>
            </span>
            <svg className="nav-chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {openMenu === 'technology' && (
            <div className="nav-dropdown-menu">
              <a href="#technology" className="nav-dropdown-head" onClick={() => setOpenMenu(null)}>
                <span className="nav-item-label">
                  <Cpu size={15} aria-hidden="true" />
                  <span>Technology overview</span>
                </span>
                <ArrowRight size={15} />
              </a>
              {TECHNOLOGY_MENU_ITEMS.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="nav-dropdown-link"
                    onClick={() => setOpenMenu(null)}
                  >
                    <span className="nav-dropdown-title-row">
                      <ItemIcon size={15} className="nav-dropdown-item-icon" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span>{item.desc}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <a href="#partner" className="nav-top-link" aria-current={activeGroup === 'partner' ? 'page' : undefined}>
          <Handshake size={16} aria-hidden="true" />
          <span>Partner With Us</span>
        </a>
        <a href="#about" className="nav-top-link" aria-current={activeGroup === 'about' ? 'page' : undefined}>
          <Info size={16} aria-hidden="true" />
          <span>About</span>
        </a>
        <a href="#contact" className="nav-top-link" aria-current={activeGroup === 'contact' ? 'page' : undefined}>
          <Mail size={16} aria-hidden="true" />
          <span>Contact</span>
        </a>

        <a
          href="#contact"
          className="btn btn-accent nav-mobile-cta"
          onClick={() => setOpen(false)}
        >
          <span>Start a conversation</span>
          <ArrowRight size={16} />
        </a>
      </div>
      <ArcButton
        type="button"
        variant="primary"
        size="md"
        className="nav-cta"
        onClick={() => {
          window.location.hash = '#contact';
        }}
      >
        Start a conversation
      </ArcButton>
    </nav>
  );
}

export interface CTATileProps {
  heading?: string;
  body?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTATile({
  heading = 'Tell us what you’re working on.',
  body = 'Share a few details about your project or partnership need. We’ll reply within 2 business days with next steps, or an honest view if we’re not the right fit.',
  buttonLabel = 'Start a conversation',
  buttonHref = '#contact',
}: CTATileProps) {
  return (
    <section className="cta-tile-sec">
      <div className="container">
        <div className="cta-tile">
          <LogoMark width={260} height={248} className="cta-mark" />
          <div className="cta-copy">
            <h2>{heading}</h2>
            <p>{body}</p>
          </div>
          <a className="btn btn-cream" href={buttonHref}>
            {buttonLabel} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') || 'home' : 'home'
  );

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace(/^#/, '') || 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const footerCrumbs = getFooterCrumbs(route);

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="footer-brand-row">
                <LogoMark width={34} height={32} />
                <span className="footer-brand-name">AIKYANIX CORE</span>
              </div>
              <p className="footer-brand-desc">
                Enabling business transformation through data, analytics, AI and SAP expertise. We help organizations connect data, modernize technology and turn information into meaningful business insights.
              </p>
              <span className="footer-brand-meta">Austin, TX · hello@aikyanixcore.com</span>
            </div>

            <div>
              <h3 className="footer-heading">Services</h3>
              <ul className="footer-links">
                <li><a href="#data-ai-delivery">Data &amp; AI Delivery</a></li>
                <li><a href="#tech-debt-reduction">Tech Debt Reduction</a></li>
                <li><a href="#data-strategy-architecture">Data Strategy &amp; Architecture</a></li>
                <li><a href="#data-engineering-integration">Data Engineering &amp; Integration</a></li>
                <li><a href="#data-platforms-cloud-modernization">Data Platforms &amp; Cloud Modernization</a></li>
                <li><a href="#analytics-bi-planning">Analytics, BI &amp; Planning</a></li>
                <li><a href="#ai-machine-learning">AI &amp; Machine Learning</a></li>
                <li><a href="#data-governance-quality-support">Data Governance, Quality &amp; Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Technology &amp; Company</h3>
              <ul className="footer-links">
                <li><a href="#sap-programs">SAP Programs</a></li>
                <li><a href="#databricks">Databricks</a></li>
                <li><a href="#azure-services">Azure Services</a></li>
                <li><a href="#data-analytics">Data &amp; Analytics</a></li>
                <li><a href="#ai-agents">AI &amp; Agents</a></li>
                <li><a href="#about">About us</a></li>
                <li><a href="#partner">Partner with us</a></li>
                <li><a href="#contact">Contact us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Legal</h3>
              <ul className="footer-links">
                <li><a href="#legal">Privacy policy</a></li>
                <li><a href="#legal">Terms of service</a></li>
              </ul>
            </div>
          </div>

          {footerCrumbs.length > 0 && (
            <nav className="crumbs footer-crumbs" aria-label="Breadcrumb">
              {footerCrumbs.map((c, i) => (
                <span key={c.label} className="crumb-sep-wrap">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.label === 'Home' && c.href ? (
                    <a href={c.href} aria-label="Home" className="crumb-home-link">
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
                      </svg>
                    </a>
                  ) : c.href ? (
                    <a href={c.href}>{c.label}</a>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className="footer-bottom">
            <span>© 2026 Aikyanix Core LLC.</span>
            <span>SAP, Databricks, Microsoft Azure and Power BI are trademarks of their respective owners.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function HeroMedia({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="hero-media-frame">
      <SkeletonImage src={src} alt={alt} tone="dark" loading="eager" decoding="async" />
    </div>
  );
}

export function DocStack({ items }: { items: string[] }) {
  return (
    <div className="doc-stack">
      {items.map((title, idx) => (
        <div key={title} className="doc">
          <span className="doc-num" aria-hidden="true">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <strong>{title}</strong>
        </div>
      ))}
    </div>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  currentRoute: string;
  heroBg?: string;
  light?: boolean;
  centered?: boolean;
  crumbs?: Crumb[];
  tag?: { label: string; variant?: 'service' | 'tech' | 'plain' | 'amber' };
  title: string;
  lead: string;
  actions?: ReactNode;
  visual?: ReactNode;
}

export function PageHero({
  currentRoute,
  light = false,
  centered = false,
  crumbs: _crumbs,
  tag,
  title,
  lead,
  actions,
  visual,
}: PageHeroProps) {
  return (
    <header
      className={`hero2${light ? ' hero2-light' : ''}`}
      data-hero={currentRoute}
    >
      <SiteNav currentRoute={currentRoute} />
      <div className={`container hero2-inner${centered ? ' hero2-center' : ''}`}>
        <div className="hero2-text">
          {tag && (
            <ArcBadge
              pill
              size="md"
              color={tag.variant === 'tech' ? 'teal' : 'amber'}
              className="arc-hero-badge"
            >
              {tag.label}
            </ArcBadge>
          )}
          <h1>{title}</h1>
          <p className="hero-lead">{lead}</p>
          {actions && <div className="btn-row">{actions}</div>}
        </div>
        {visual && <div className="hero2-visual">{visual}</div>}
      </div>
    </header>
  );
}
