import { useEffect, useRef, useState } from 'react';
import { CheckSquare, ChevronRight } from 'lucide-react';
import { Button as ArcButton } from '@/components/arc/button/button';
import { ArrowLeft, ArrowRight, Icon, PlatformLogo } from '../components/Icons';
import { CTATile, SiteNav } from '../components/Layout';
import { SkeletonImage } from '../components/Skeleton';

interface HeroSlide {
  id: string;
  label: string;
  thumbKicker: string;
  thumbTitle: string;
  thumbGrad: string;
  thumbKickerColor: string;
  bg: string;
  rightGrad?: string;
  title: string;
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  kicker?: string;
  isMain?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'overview',
    label: '1 of 7: Overview',
    thumbKicker: 'OVERVIEW',
    thumbTitle: 'Aikyanix Core',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(45, 212, 191, 0.38), transparent 60%), linear-gradient(135deg, #0D3B40 0%, #071C20 100%)',
    thumbKickerColor: '#F2E6D3',
    bg: 'var(--hero-color)',
    kicker: 'Data, analytics and AI consulting',
    title: 'Data and AI delivery, owned end to end.',
    lead: 'Aikyanix Core brings together experienced data consultants and engineers who design, build and support the data platforms, reporting and AI your business runs on. We stay accountable until the work holds up in production.',
    primaryCta: { label: 'Discuss your project', href: '#contact' },
    secondaryCta: { label: 'Partner with us', href: '#partner' },
    isMain: true,
  },
  {
    id: 'data-ai-delivery',
    label: '2 of 7: Data & AI Delivery',
    thumbKicker: 'SERVICE',
    thumbTitle: 'Data & AI Delivery',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(245, 158, 11, 0.42), transparent 60%), linear-gradient(135deg, #5C3312 0%, #261407 100%)',
    thumbKickerColor: '#FFE2BF',
    bg: '#3A2414',
    rightGrad: 'linear-gradient(135deg, #C68A4E 0%, #7A4A22 55%, #3A2414 100%)',
    title: 'Data & AI Delivery',
    lead: 'Some organizations need one specialist. Others need a team that can take a project from the first conversation to production and stand behind the result. We do both.',
    primaryCta: { label: 'Explore Data & AI Delivery', href: '#data-ai-delivery' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
  {
    id: 'tech-debt-reduction',
    label: '3 of 7: Tech Debt Reduction',
    thumbKicker: 'SERVICE',
    thumbTitle: 'Tech Debt Reduction',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(236, 72, 153, 0.38), transparent 60%), linear-gradient(135deg, #591C3B 0%, #240B18 100%)',
    thumbKickerColor: '#FFE2BF',
    bg: '#3A1C2C',
    rightGrad: 'linear-gradient(135deg, #B0698C 0%, #6E3150 55%, #3A1C2C 100%)',
    title: 'Tech Debt Reduction',
    lead: "Duplicate pipelines, unused reports and hard-coded logic make every change slow and risky. We fix what matters most and leave you with an environment that's easier to run and change.",
    primaryCta: { label: 'Explore Tech Debt Reduction', href: '#tech-debt-reduction' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
  {
    id: 'sap-programs',
    label: '4 of 7: SAP Programs',
    thumbKicker: 'TECHNOLOGY',
    thumbTitle: 'SAP Programs',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(99, 102, 241, 0.42), transparent 60%), linear-gradient(135deg, #21366E 0%, #0D1630 100%)',
    thumbKickerColor: '#D7ECEA',
    bg: '#172238',
    rightGrad: 'linear-gradient(135deg, #4F74B8 0%, #2A3E66 55%, #172238 100%)',
    title: 'SAP Programs',
    lead: 'SAP Business Data Cloud, SAP Datasphere, SAP Analytics Cloud, BW modernization and Joule, with your SAP data connected to the rest of your business.',
    primaryCta: { label: 'Explore SAP Programs', href: '#sap-programs' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
  {
    id: 'databricks',
    label: '5 of 7: Databricks',
    thumbKicker: 'TECHNOLOGY',
    thumbTitle: 'Databricks',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(249, 115, 22, 0.42), transparent 60%), linear-gradient(135deg, #632515 0%, #290E08 100%)',
    thumbKickerColor: '#D7ECEA',
    bg: '#3D1A12',
    rightGrad: 'linear-gradient(135deg, #D86A3E 0%, #8A3520 55%, #3D1A12 100%)',
    title: 'Databricks',
    lead: 'Lakehouse architecture, reliable pipelines, Unity Catalog governance and AI on Databricks, including Genie for plain-language answers on governed data.',
    primaryCta: { label: 'Explore Databricks', href: '#databricks' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
  {
    id: 'azure-services',
    label: '6 of 7: Azure Services',
    thumbKicker: 'TECHNOLOGY',
    thumbTitle: 'Azure Services',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(14, 165, 233, 0.42), transparent 60%), linear-gradient(135deg, #134478 0%, #071C36 100%)',
    thumbKickerColor: '#D7ECEA',
    bg: '#0E2A47',
    rightGrad: 'linear-gradient(135deg, #3E8BD0 0%, #1D4E80 55%, #0E2A47 100%)',
    title: 'Azure Services',
    lead: 'Data integration, storage, analytics and AI on Microsoft Azure, including Microsoft Foundry, built to be secure and connected to the systems you already run.',
    primaryCta: { label: 'Explore Azure Services', href: '#azure-services' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
  {
    id: 'data-analytics',
    label: '7 of 7: Data & Analytics',
    thumbKicker: 'TECHNOLOGY',
    thumbTitle: 'Data & Analytics',
    thumbGrad: 'radial-gradient(120% 120% at 15% 0%, rgba(16, 185, 129, 0.40), transparent 60%), linear-gradient(135deg, #164A32 0%, #081F15 100%)',
    thumbKickerColor: '#D7ECEA',
    bg: '#1C3A2A',
    rightGrad: 'linear-gradient(135deg, #CFA544 0%, #6E7A3A 50%, #1C3A2A 100%)',
    title: 'Data & Analytics',
    lead: 'Power BI and Microsoft Fabric reporting your teams can trust, built on semantic models that are ready for Copilot.',
    primaryCta: { label: 'Explore Data & Analytics', href: '#data-analytics' },
    secondaryCta: { label: 'Discuss your project', href: '#contact' },
  },
];

function SlideGraphic({ id }: { id: string }) {
  switch (id) {
    case 'data-ai-delivery':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-orbit-ring is-outer">
            <circle cx="560" cy="340" r="245" stroke="#FDE6B8" strokeOpacity="0.24" strokeWidth="1.3" strokeDasharray="10 14" />
            <circle cx="805" cy="340" r="5" fill="#F4B95A" fillOpacity="0.9" />
          </g>
          <g className="hero-orbit-ring is-mid">
            <circle cx="560" cy="340" r="165" stroke="#F4B95A" strokeOpacity="0.28" strokeWidth="1.3" />
            <circle cx="560" cy="175" r="4.5" fill="#FDE6B8" fillOpacity="0.9" />
          </g>
          <g className="hero-orbit-ring is-inner">
            <circle cx="560" cy="340" r="95" stroke="#FDE6B8" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 8" />
          </g>
        </svg>
      );
    case 'tech-debt-reduction':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-svg-drift">
            <path d="M260 520 Q420 260 720 280" stroke="#F9A8D4" strokeOpacity="0.28" strokeWidth="1.6" strokeDasharray="8 10" />
            <path d="M300 580 Q460 350 740 360" stroke="#F472B6" strokeOpacity="0.24" strokeWidth="1.4" />
            <rect x="410" y="190" width="280" height="190" rx="22" stroke="#FBCFE8" strokeOpacity="0.2" strokeWidth="1.4" />
          </g>
          <g className="hero-orbit-ring is-mid">
            <circle cx="560" cy="330" r="175" stroke="#EC4899" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="6 12" />
            <circle cx="735" cy="330" r="4.5" fill="#F9A8D4" fillOpacity="0.9" />
          </g>
        </svg>
      );
    case 'sap-programs':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-svg-drift">
            <rect x="370" y="160" width="180" height="120" rx="16" stroke="#93C5FD" strokeOpacity="0.26" strokeWidth="1.4" />
            <rect x="570" y="300" width="180" height="120" rx="16" stroke="#60A5FA" strokeOpacity="0.26" strokeWidth="1.4" />
            <rect x="400" y="440" width="180" height="120" rx="16" stroke="#38BDF8" strokeOpacity="0.24" strokeWidth="1.4" />
            <path d="M550 220 L570 360 M490 440 L450 280" stroke="#BFDBFE" strokeOpacity="0.24" strokeWidth="1.4" strokeDasharray="6 8" />
          </g>
          <g className="hero-orbit-ring is-outer">
            <circle cx="560" cy="340" r="230" stroke="#60A5FA" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="8 14" />
            <circle cx="790" cy="340" r="4.5" fill="#93C5FD" fillOpacity="0.9" />
          </g>
        </svg>
      );
    case 'databricks':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-svg-drift">
            <path d="M420 250 L560 180 L700 250 L560 320 Z" stroke="#FDBA74" strokeOpacity="0.3" strokeWidth="1.6" />
            <path d="M420 330 L560 400 L700 330" stroke="#FB923C" strokeOpacity="0.26" strokeWidth="1.5" />
            <path d="M420 410 L560 480 L700 410" stroke="#F97316" strokeOpacity="0.22" strokeWidth="1.5" />
          </g>
          <g className="hero-orbit-ring is-mid">
            <circle cx="560" cy="330" r="205" stroke="#FB923C" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="6 12" />
            <circle cx="765" cy="330" r="4.5" fill="#FDBA74" fillOpacity="0.9" />
          </g>
        </svg>
      );
    case 'azure-services':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-svg-drift">
            <path d="M380 420 a90 90 0 0 1 60 -160 a120 120 0 0 1 220 40 a80 80 0 0 1 0 120 Z" stroke="#7DD3FC" strokeOpacity="0.28" strokeWidth="1.5" />
            <path d="M470 470 L470 560 M560 470 L560 600 M650 470 L650 540" stroke="#38BDF8" strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="6 8" />
          </g>
          <g className="hero-orbit-ring is-outer">
            <circle cx="560" cy="340" r="225" stroke="#38BDF8" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="8 14" />
            <circle cx="785" cy="340" r="4.5" fill="#7DD3FC" fillOpacity="0.9" />
          </g>
        </svg>
      );
    case 'data-analytics':
      return (
        <svg aria-hidden="true" className="svg-overlay" viewBox="0 0 800 780" preserveAspectRatio="xMidYMid slice" fill="none">
          <g className="hero-svg-drift">
            <path d="M420 560 V440 M500 560 V340 M580 560 V400 M660 560 V280" stroke="#6EE7B7" strokeOpacity="0.28" strokeWidth="16" strokeLinecap="round" />
            <path d="M400 390 L500 300 L580 350 L680 230" stroke="#FACC15" strokeOpacity="0.32" strokeWidth="1.8" />
            <circle cx="680" cy="230" r="5" fill="#FDE047" fillOpacity="0.9" />
          </g>
          <g className="hero-orbit-ring is-mid">
            <circle cx="560" cy="360" r="210" stroke="#34D399" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="6 12" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied'>('idle');
  const trackRef = useRef<HTMLDivElement>(null);

  const handleCopyAllForFigma = async () => {
    if (copyState === 'copying') return;
    setCopyState('copying');
    try {
      const { copyAllPagesForFigma } = await import('../utils/exportAllPagesHtml');
      await copyAllPagesForFigma();
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 3000);
    } catch {
      setCopyState('idle');
    }
  };

  const goTo = (index: number) => {
    const next = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveSlide(next);
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (track) {
        track.scrollTo({ left: activeSlide * track.clientWidth, behavior: 'auto' });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeSlide]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== activeSlide && idx >= 0 && idx < HERO_SLIDES.length) {
      setActiveSlide(idx);
    }
  };

  return (
    <>
      <header className="hero-header">
        <SiteNav currentRoute="home" />

        <div
          className="hero-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured services and technologies"
        >
          <div className="hero-track" ref={trackRef} onScroll={handleScroll}>
            {HERO_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="hero-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={slide.label}
              >
                {slide.isMain ? (
                  <div className="hero-slide-inner hero-slide-bg-overview">
                    <div aria-hidden="true" className="hero-overview-orbits">
                      <svg viewBox="0 0 800 780" fill="none" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <radialGradient id="heroOrbGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#F4B95A" stopOpacity="0.34" />
                            <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.14" />
                            <stop offset="100%" stopColor="#061418" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle cx="540" cy="360" r="320" fill="url(#heroOrbGlow)" />
                        <g className="hero-orbit-ring is-outer">
                          <circle cx="540" cy="360" r="280" stroke="#F4B95A" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="8 14" />
                          <circle cx="820" cy="360" r="5" fill="#F4B95A" fillOpacity="0.85" />
                          <circle cx="260" cy="360" r="4" fill="#2DD4BF" fillOpacity="0.8" />
                        </g>
                        <g className="hero-orbit-ring is-mid">
                          <circle cx="540" cy="360" r="205" stroke="#2DD4BF" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="4 10" />
                          <circle cx="540" cy="155" r="4.5" fill="#FDE6B8" fillOpacity="0.9" />
                          <circle cx="540" cy="565" r="4" fill="#38BDF8" fillOpacity="0.8" />
                        </g>
                        <g className="hero-orbit-ring is-inner">
                          <circle cx="540" cy="360" r="130" stroke="#FDE6B8" strokeOpacity="0.24" strokeWidth="1.2" />
                          <circle cx="670" cy="360" r="3.5" fill="#F4B95A" fillOpacity="0.9" />
                        </g>
                      </svg>
                    </div>
                    <div aria-hidden="true" className="hero-slide-bottom-shade" />
                    <div className="hero-slide-content hero-slide-content-main">
                      <div className="hero-slide-copy wide">
                        <h1 className="hero-slide-h1">
                          Data and AI,{' '}
                          <span className="hero-h1-accent">owned end to end.</span>
                        </h1>
                        <p className="hero-slide-p">{slide.lead}</p>
                        <div className="btn-row">
                          <a href={slide.primaryCta.href} className="btn btn-accent">
                            {slide.primaryCta.label} <ArrowRight />
                          </a>
                          <a href={slide.secondaryCta.href} className="btn btn-ghost">
                            {slide.secondaryCta.label}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="hero-slide-inner" data-slide-id={slide.id}>
                    <div aria-hidden="true" className="hero-slide-right-panel">
                      <SlideGraphic id={slide.id} />
                    </div>
                    <div aria-hidden="true" className="hero-slide-bottom-shade" />
                    <div className="hero-slide-content">
                      <div className="hero-slide-copy">
                        <h2 className="hero-slide-h2">{slide.title}</h2>
                        <p className="hero-slide-p">{slide.lead}</p>
                        <div className="btn-row">
                          <a href={slide.primaryCta.href} className="btn btn-sand">
                            {slide.primaryCta.label}
                          </a>
                          <a href={slide.secondaryCta.href} className="btn btn-ghost">
                            {slide.secondaryCta.label}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hero-controls">
            <div className="hero-controls-bar">
              <div className="hero-thumbs">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show ${s.thumbTitle}`}
                    aria-current={idx === activeSlide ? 'true' : 'false'}
                    className="hero-thumb"
                    style={{ background: s.thumbGrad }}
                    onClick={() => goTo(idx)}
                  >
                    <span className="hero-thumb-title">{s.thumbTitle}</span>
                  </button>
                ))}
              </div>
              <div className="hero-nav-col">
                <span className="hero-counter-label">
                  {activeSlide + 1} / {HERO_SLIDES.length}
                </span>
                <div className="hero-btn-group">
                  <ArcButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="figma-copy-btn"
                    onClick={handleCopyAllForFigma}
                    disabled={copyState === 'copying'}
                  >
                    {copyState === 'copying'
                      ? 'Preparing 20 pages…'
                      : copyState === 'copied'
                        ? 'Copied all 20 pages!'
                        : 'Copy all pages for Figma'}
                  </ArcButton>
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() => goTo(activeSlide - 1)}
                    className="hero-circle-btn"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => goTo(activeSlide + 1)}
                    className="hero-circle-btn"
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
            <p className="visually-hidden" role="status" aria-live="polite">
              {`Slide ${activeSlide + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[activeSlide].title}`}
            </p>
          </div>
        </div>
      </header>

      {/* TWO WAYS TO WORK WITH US */}
      <section className="section bg-sand">
        <div className="container section-stack">
          <h2 className="h2">Two ways to work with us</h2>
          <div className="two-ways-grid">
            <div className="way-card">
              <div className="icon-chip way-chip-lg">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" />
                </svg>
              </div>
              <h3>For organizations</h3>
              <p>
                You need advice, specialist skills, a platform built or modernized, or more hands on a project that’s already underway. We can lead the work or join your team.
              </p>
              <a href="#services" className="way-card-link">
                How we work with clients <ArrowRight />
              </a>
            </div>

            <div className="way-card is-bronze">
              <div className="icon-chip chip-light way-chip-lg">
                <Icon name="link" size={24} />
              </div>
              <h3>For consulting and delivery partners</h3>
              <p>
                You’ve won the work and need dependable data, analytics or AI delivery behind it. We take on defined scope or embed in your team, and you decide how client communication runs.
              </p>
              <a href="#partner" className="way-card-link">
                Partner options <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-teal services-showcase-sec">
        <div className="container section-stack section-stack-lg">
          <div className="section-head-row">
            <div className="section-head-copy">
              <h2 className="h2">What we do</h2>
              <p className="lead">
                Our services cover the full data lifecycle, from first assessment to ongoing support. Most engagements draw on two or three.
              </p>
            </div>
            <a href="#services" className="btn-outline-light">
              View all services <ArrowRight />
            </a>
          </div>

          <div className="services-grid">
            {[
              { href: '#data-ai-delivery', title: 'Data & AI Delivery', desc: 'End-to-end projects, from first assessment to production.', icon: 'rocket', featured: true },
              { href: '#tech-debt-reduction', title: 'Tech Debt Reduction', desc: 'Simplify the pipelines, reports and platforms that slow you down.', icon: 'wrench', featured: true },
              { href: '#data-strategy-architecture', title: 'Data Strategy & Architecture', desc: 'Know where you stand and what to build next.', icon: 'compass' },
              { href: '#data-engineering-integration', title: 'Data Engineering & Integration', desc: 'Reliable pipelines that connect your systems.', icon: 'flow' },
              { href: '#data-platforms-cloud-modernization', title: 'Data Platforms & Cloud Modernization', desc: 'Warehouses, lakes and lakehouses that fit your scale.', icon: 'db' },
              { href: '#analytics-bi-planning', title: 'Analytics, BI & Planning', desc: 'Reporting people trust and actually use.', icon: 'chart' },
              { href: '#ai-machine-learning', title: 'AI & Machine Learning', desc: "Use cases built on data that's ready for them.", icon: 'spark' },
              { href: '#data-governance-quality-support', title: 'Data Governance, Quality & Support', desc: 'Keep data accurate, secure and running well.', icon: 'shield' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="service-tile"
                data-service={item.href.replace('#', '')}
              >
                <div className="service-tile-top">
                  <div className={`service-tile-icon${item.featured ? ' is-featured' : ''}`}>
                    <Icon name={item.icon} />
                  </div>
                  <ChevronRight size={18} className="service-tile-chevron" aria-hidden="true" />
                </div>
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY TILES */}
      <section className="section bg-cream">
        <div className="container section-stack section-stack-lg">
          <div className="section-head-row">
            <div className="section-head-copy">
              <h2 className="h2">Technology we work with</h2>
              <p className="lead">
                We choose and combine platforms to fit your systems and goals, and we keep learning as each one adds new capabilities.
              </p>
            </div>
            <a href="#technology" className="btn-outline-dark">
              View all technology <ArrowRight />
            </a>
          </div>

          <div className="section-stack tech-cards-stack">
            <div className="tech-tiles-grid">
              {[
                {
                  href: '#sap-programs',
                  platform: 'sap' as const,
                  title: 'SAP Programs',
                  desc: 'SAP Business Data Cloud, Datasphere, SAP Analytics Cloud, BW modernization and Joule.',
                },
                {
                  href: '#databricks',
                  platform: 'databricks' as const,
                  title: 'Databricks',
                  desc: 'Lakehouse, pipelines, governance, AI/BI dashboards and Genie.',
                },
                {
                  href: '#azure-services',
                  platform: 'azure' as const,
                  title: 'Azure Services',
                  desc: 'Data integration, storage, analytics and AI on Microsoft Azure.',
                },
                {
                  href: '#data-analytics',
                  platform: 'fabric' as const,
                  title: 'Data & Analytics',
                  desc: 'Power BI, Microsoft Fabric and Copilot, built on numbers people trust.',
                },
              ].map((tech) => (
                <a
                  key={tech.href}
                  href={tech.href}
                  className="card tech-card"
                  data-tech={tech.platform}
                >
                  <div className="tech-card-top">
                    <PlatformLogo platform={tech.platform} iconOnly />
                    <ChevronRight size={18} className="tech-card-chevron" aria-hidden="true" />
                  </div>
                  <strong>{tech.title}</strong>
                  <span>{tech.desc}</span>
                </a>
              ))}
            </div>

            <a href="#ai-agents" className="ai-tile ai-banner-tile">
              <div className="ai-banner-main">
                <div className="ai-banner-head">
                  <div className="ai-banner-icon">
                    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="6" cy="6" r="2.5" />
                      <circle cx="18" cy="6" r="2.5" />
                      <circle cx="12" cy="18" r="2.5" />
                      <path d="M8.5 6h7 M7.2 8.2l3.6 7.6 M16.8 8.2l-3.6 7.6" />
                    </svg>
                  </div>
                </div>
                <div className="ai-banner-copy">
                  <strong>AI &amp; Agents</strong>
                  <span>
                    AI assistants and agents that work with your business data across SAP, Databricks and Microsoft, with the guardrails they need.
                  </span>
                </div>
                <span className="ai-banner-cta">
                  Explore AI &amp; Agents <ArrowRight size={16} />
                </span>
              </div>

              <div className="ai-banner-media">
                <SkeletonImage
                  src="images/ai-ml.jpg"
                  alt="Governed AI assistants and agents on business data"
                  tone="dark"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </a>
          </div>

          <p className="small-print">
            Technologies named on this site reflect our team's hands-on experience and do not indicate an official vendor partnership unless stated.
          </p>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="section bg-sand">
        <div className="container section-stack">
          <h2 className="h2">What we're usually called in to fix</h2>
          <div className="problems-grid">
            {[
              { title: "Reports that don't agree", desc: 'Finance and operations bring different numbers to the same meeting.' },
              { title: 'Pipelines that fail quietly', desc: 'Overnight loads break and someone finds out from an unhappy stakeholder.' },
              { title: "Systems that don't connect", desc: 'ERP, CRM and operational data live apart, with manual joins in between.' },
              { title: 'Too much manual effort', desc: 'Analysts spend the week exporting and cleaning data instead of analyzing it.' },
              { title: "A platform that's aging out", desc: 'Legacy warehouses and on-premise tools get harder and costlier to maintain.' },
              { title: 'AI plans waiting on data', desc: "The use cases are clear, but the data can't support them yet." },
            ].map((p) => (
              <div key={p.title} className="problem">
                <span className="icon-chip alert-chip">
                  <CheckSquare size={20} aria-hidden="true" />
                </span>
                <div className="problem-copy">
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section bg-espresso">
        <div className="container how-split">
          <div className="how-copy">
            <h2 className="h2">Technology changes. Our discipline doesn’t.</h2>
            <p className="lead">
              Data platforms change every year, and not every new capability belongs in your environment. We approach new technology the way experienced engineers should: with curiosity, and with a test.
            </p>
            <ol className="how-steps">
              {[
                { title: 'Start with your environment.', desc: 'We learn your systems, constraints and team before recommending anything.' },
                { title: 'Weigh the options honestly.', desc: 'We compare approaches on fit, cost and maintainability, including changing nothing.' },
                { title: 'Prove it small.', desc: 'A focused proof of concept answers the important questions before a large commitment.' },
                { title: 'Build into what exists.', desc: 'Useful solutions are integrated with your current systems, security and processes.' },
                { title: 'Leave it maintainable.', desc: 'Documentation and knowledge transfer are part of the work, not an afterthought.' },
              ].map((step, i) => (
                <li key={step.title}>
                  <span className="step-num">{i + 1}</span>
                  <span className="how-steps-text">
                    <strong>{step.title}</strong> {step.desc}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="how-visual">
            <SkeletonImage
              src="images/how-we-work.jpg"
              alt="Structured data architecture and delivery approach"
              tone="light"
              loading="lazy"
              decoding="async"
              className="photo-cover"
            />
          </div>
        </div>
      </section>

      {/* WHY WORK WITH AIKYANIX CORE */}
      <section className="section bg-sand">
        <div className="container section-stack section-stack-lg">
          <h2 className="h2 center-text">Why work with Aikyanix Core</h2>
          <div className="why-bento">
            {[
              {
                num: '01',
                title: 'Experienced people on the work',
                desc: 'The people who scope your project stay involved in delivering it.',
                icon: 'users',
                variant: 'is-featured is-bronze',
              },
              {
                num: '02',
                title: 'Ownership, not hand-offs',
                desc: 'We take responsibility for agreed outcomes, raise problems early and finish what we start.',
                icon: 'target',
                variant: 'is-featured is-teal',
              },
              {
                num: '03',
                title: 'Direct communication',
                desc: 'You speak with the people doing the work. Updates are plain: done, blocked, next.',
                icon: 'clock',
                variant: '',
              },
              {
                num: '04',
                title: 'Practical judgment',
                desc: 'We recommend what fits your situation, budget and team, even when that’s the simpler option.',
                icon: 'compass',
                variant: '',
              },
              {
                num: '05',
                title: 'Complementary skills',
                desc: 'Strategy, engineering, analytics and AI sit in one team, so work doesn’t stall at the seams.',
                icon: 'layers',
                variant: '',
              },
            ].map((w) => (
              <div key={w.title} className={`why-bento-card${w.variant ? ` ${w.variant}` : ''}`}>
                <div className="why-bento-top">
                  <span className="why-bento-icon">
                    <Icon name={w.icon} size={20} />
                  </span>
                  <span className="why-bento-num">{w.num}</span>
                </div>
                <strong className="why-card-title">{w.title}</strong>
                <span className="why-card-desc">{w.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER BAND */}
      <section className="partner-band-sec">
        <div className="container">
          <div className="partner-band">
            <div className="partner-band-copy">
              <h2>A delivery partner for consulting firms</h2>
              <p>
                Consultancies, systems integrators and service providers bring us in when a project needs specialist data skills or more delivery capacity than their bench allows. We take on clearly defined work or join your team, follow your delivery standards and respect your client relationship.
              </p>
            </div>
            <a href="#partner" className="btn-partner-cream">
              Discuss a partner opportunity <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* ILLUSTRATIVE SCENARIOS */}
      <section className="section bg-cream">
        <div className="container section-stack section-stack-lg">
          <div className="scenarios-head">
            <h2 className="h2 center-text">What this work can look like</h2>
          </div>
          <div className="scenarios-zigzag">
            {[
              {
                img: 'images/illustrator_1.svg',
                alt: 'Bringing sales and inventory data into one governed cloud platform',
                text: 'A distributor brings sales and inventory data from three systems into one governed cloud platform, replacing a weekly spreadsheet process.',
              },
              {
                img: 'images/illustrator_2.svg',
                alt: 'Planning a phased SAP BW to SAP Datasphere modernization',
                text: 'A finance team plans a phased move from SAP BW to SAP Datasphere while existing reports keep running.',
              },
              {
                img: 'images/illustrator_3.svg',
                alt: 'Specialist consultants rebuilding a client reporting layer',
                text: 'A consulting firm adds two Aikyanix Core consultants to rebuild a client’s reporting layer under its own project lead.',
              },
            ].map((ex, idx) => (
              <div
                key={ex.text}
                className={`scenario-row${idx % 2 === 1 ? ' is-flipped' : ''}`}
              >
                <div className="scenario-art">
                  <SkeletonImage
                    src={ex.img}
                    alt={ex.alt}
                    tone="light"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="scenario-copy">
                  <p>{ex.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}
