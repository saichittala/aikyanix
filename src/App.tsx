import { Suspense, lazy, useEffect, useState } from 'react';
import { SiteFooter } from './components/Layout';
import { PageSkeleton } from './components/Skeleton';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.NotFoundPage })));
const PartnerPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.PartnerPage })));
const ServicesOverviewPage = lazy(() =>
  import('./pages/OverviewPages').then((m) => ({ default: m.ServicesOverviewPage })),
);

const AiMachineLearningPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.AiMachineLearningPage })),
);
const AnalyticsBiPlanningPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.AnalyticsBiPlanningPage })),
);
const DataAiDeliveryPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataAiDeliveryPage })),
);
const DataEngineeringIntegrationPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataEngineeringIntegrationPage })),
);
const DataGovernanceSupportPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataGovernanceSupportPage })),
);
const DataPlatformsModernizationPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataPlatformsModernizationPage })),
);
const DataStrategyArchitecturePage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataStrategyArchitecturePage })),
);
const TechDebtReductionPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.TechDebtReductionPage })),
);

const AiAgentsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.AiAgentsPage })));
const AzureServicesPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.AzureServicesPage })));
const DatabricksPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.DatabricksPage })));
const DataAnalyticsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.DataAnalyticsPage })));
const SapProgramsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.SapProgramsPage })));
const TechnologyOverviewPage = lazy(() =>
  import('./pages/TechnologyPages').then((m) => ({ default: m.TechnologyOverviewPage })),
);

interface PageMeta {
  title: string;
  description: string;
}

const DEFAULT_DESCRIPTION =
  'Aikyanix Core brings together experienced data consultants and engineers who design, build and support the data platforms, reporting and AI your business runs on.';

const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'Aikyanix Core | Data and AI delivery, owned end to end',
    description: DEFAULT_DESCRIPTION,
  },
  about: {
    title: 'About | Aikyanix Core',
    description:
      'Aikyanix Core was formed by experienced data professionals to deliver analytics, data engineering, platform modernization and AI with clear ownership.',
  },
  services: {
    title: 'Services | Aikyanix Core',
    description:
      'Data, analytics and AI services across the full data lifecycle: Data & AI Delivery, Tech Debt Reduction, Strategy, Engineering, Platforms, BI, AI/ML and Governance.',
  },
  'data-ai-delivery': {
    title: 'Data & AI Project Delivery | Aikyanix Core',
    description:
      'End-to-end delivery of data and AI projects, from first assessment to production, by one experienced and accountable team.',
  },
  'tech-debt-reduction': {
    title: 'Data Tech Debt Reduction | Aikyanix Core',
    description:
      'Find and fix the duplicate pipelines, unused reports and legacy logic that make your data environment slow and costly to change.',
  },
  'data-strategy-architecture': {
    title: 'Data Strategy & Architecture | Aikyanix Core',
    description:
      'Current-state assessments, target architecture and prioritized roadmaps that connect data investment to business priorities.',
  },
  'data-engineering-integration': {
    title: 'Data Engineering & Integration | Aikyanix Core',
    description:
      'Reliable pipelines, integrations and orchestration that move data cleanly between your systems with testing and monitoring built in.',
  },
  'data-platforms-cloud-modernization': {
    title: 'Data Platforms & Cloud Modernization | Aikyanix Core',
    description:
      'Design, build and phased migration of data warehouses, data lakes and lakehouse platforms in the cloud.',
  },
  'analytics-bi-planning': {
    title: 'Analytics, BI & Planning | Aikyanix Core',
    description:
      'Dashboards, semantic models and planning solutions built around real decisions and numbers your teams trust.',
  },
  'ai-machine-learning': {
    title: 'AI & Machine Learning | Aikyanix Core',
    description:
      'AI readiness, use-case selection and production-ready machine learning built on trustworthy data.',
  },
  'data-governance-quality-support': {
    title: 'Data Governance, Quality & Support | Aikyanix Core',
    description:
      'Practical governance, data quality controls, performance optimization and ongoing support for your data platform.',
  },
  technology: {
    title: 'Data & AI Technology | Aikyanix Core',
    description:
      'SAP, Databricks, Microsoft Azure, Power BI, Microsoft Fabric and AI agents, chosen and combined to fit your systems and goals.',
  },
  'sap-programs': {
    title: 'SAP Datasphere, BDC & Joule Programs | Aikyanix Core',
    description:
      'SAP Business Data Cloud, SAP Datasphere, SAP Analytics Cloud, SAP BW modernization and Joule, connected to the rest of your data.',
  },
  databricks: {
    title: 'Databricks Lakehouse & Genie Services | Aikyanix Core',
    description:
      'Databricks lakehouse design, Lakeflow pipelines, Unity Catalog governance, AI/BI dashboards and Genie on governed data.',
  },
  'azure-services': {
    title: 'Azure Data & AI Services | Aikyanix Core',
    description:
      'Data integration, storage, analytics and AI on Microsoft Azure, including Microsoft Foundry and Azure Databricks.',
  },
  'data-analytics': {
    title: 'Power BI & Microsoft Fabric Services | Aikyanix Core',
    description:
      'Power BI semantic models, reports and Microsoft Fabric platforms that are fast, consistent and ready for Copilot.',
  },
  'ai-agents': {
    title: 'AI Assistants & Agents | Aikyanix Core',
    description:
      'AI assistants and agents that work with your business data across SAP, Databricks and Microsoft, with the guardrails they need.',
  },
  partner: {
    title: 'Partner With Us | Aikyanix Core',
    description:
      'A dependable data, analytics and AI delivery partner for consulting firms and systems integrators.',
  },
  contact: {
    title: 'Contact | Aikyanix Core',
    description:
      'Tell us what you are working on. Whether you are planning a project or looking for a delivery partner, we will reply within 2 business days.',
  },
  'contact-partner': {
    title: 'Partner Contact | Aikyanix Core',
    description:
      'Discuss a consulting or delivery partnership opportunity with Aikyanix Core.',
  },
  legal: {
    title: 'Privacy Policy and Terms of Use | Aikyanix Core',
    description: 'Privacy Policy and Terms of Use for Aikyanix Core LLC.',
  },
};

function getRouteFromHash(): string {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (raw === 'sap-data-analytics' || raw === '/services/sap-data-analytics') {
    return 'sap-programs';
  }
  return raw || 'home';
}

export default function App() {
  const [route, setRoute] = useState<string>(getRouteFromHash);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '').trim();
    if (raw === 'sap-data-analytics' || raw === '/services/sap-data-analytics') {
      window.location.replace('#sap-programs');
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route] || {
      title: 'Page not found | Aikyanix Core',
      description: DEFAULT_DESCRIPTION,
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const selector = [
      'main .section-head-row',
      'main .sec-head',
      'main .section-stack > .h2',
      'main .section-stack > .lead',
      'main .way-card',
      'main .service-tile',
      'main .tech-card',
      'main .ai-banner-tile',
      'main .problem',
      'main .how-copy',
      'main .how-visual',
      'main .how-steps li',
      'main .why-bento-card',
      'main .partner-band',
      'main .cta-tile',
      'main .card',
      'main .col-card',
      'main .phase',
      'main .pillar',
      'main .plat-row',
      'main .brief-card',
      'main .next-card',
      'main .faq-item',
      'main .person',
      'main .index-row',
      'main .feature-row',
      'main .scenario-row',
      'main .ill-card',
      'main .big-quote',
      'main .doc-stack .doc',
      'main .promise',
      'main .principle',
      'main .question',
      'main .choice',
      'main .guard',
      'main .wcard',
      'main .vs-col',
      'main .step-panel',
      'main .pain-strip',
      'main .checklist > li',
      'main .photo-box',
      'main .story-text',
      'main .cmp',
      'main .table-wrap',
      'main .form-card',
      'main .direct-topic-card',
      'main .alert-row',
      'main .matrix',
    ].join(', ');

    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parentCounts = new WeakMap<Element, number>();

    const observer =
      !reduced && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-revealed');
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
          )
        : null;

    let rafId = 0;

    const registerNodes = (resetExisting: boolean) => {
      const nodes = Array.from(mainEl.querySelectorAll<HTMLElement>(selector));
      if (nodes.length === 0) return;

      if (reduced || !observer) {
        nodes.forEach((el) => el.classList.add('is-revealed'));
        return;
      }

      const pending: HTMLElement[] = [];
      nodes.forEach((el) => {
        if (!resetExisting && el.classList.contains('scroll-reveal')) return;
        el.classList.remove('is-revealed');
        el.classList.add('scroll-reveal');
        const parent = el.parentElement;
        if (parent) {
          const idx = parentCounts.get(parent) ?? 0;
          parentCounts.set(parent, idx + 1);
          el.style.setProperty('--reveal-delay', `${(idx % 4) * 65}ms`);
        }
        pending.push(el);
      });

      if (pending.length === 0) return;

      rafId = window.requestAnimationFrame(() => {
        const vh = window.innerHeight || 900;
        pending.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.94) {
            el.classList.add('is-revealed');
          } else {
            observer.observe(el);
          }
        });
      });
    };

    registerNodes(true);

    const mutationObserver = new MutationObserver(() => {
      registerNodes(false);
    });
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [route]);

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesOverviewPage />;
      case 'data-ai-delivery':
        return <DataAiDeliveryPage />;
      case 'tech-debt-reduction':
        return <TechDebtReductionPage />;
      case 'data-strategy-architecture':
        return <DataStrategyArchitecturePage />;
      case 'data-engineering-integration':
        return <DataEngineeringIntegrationPage />;
      case 'data-platforms-cloud-modernization':
        return <DataPlatformsModernizationPage />;
      case 'analytics-bi-planning':
        return <AnalyticsBiPlanningPage />;
      case 'ai-machine-learning':
        return <AiMachineLearningPage />;
      case 'data-governance-quality-support':
        return <DataGovernanceSupportPage />;
      case 'technology':
        return <TechnologyOverviewPage />;
      case 'sap-programs':
        return <SapProgramsPage />;
      case 'databricks':
        return <DatabricksPage />;
      case 'azure-services':
        return <AzureServicesPage />;
      case 'data-analytics':
        return <DataAnalyticsPage />;
      case 'ai-agents':
        return <AiAgentsPage />;
      case 'partner':
        return <PartnerPage />;
      case 'contact':
        return <ContactPage />;
      case 'contact-partner':
        return <ContactPage isPartner />;
      case 'legal':
        return <LegalPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="site">
      <main>
        <Suspense fallback={<PageSkeleton />}>{renderPage()}</Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
