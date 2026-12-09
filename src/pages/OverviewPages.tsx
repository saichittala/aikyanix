import { useEffect, useState, type FormEvent } from 'react';
import { Button as ArcButton } from '@/components/arc/button/button';
import { Checkbox as ArcCheckbox } from '@/components/arc/checkbox/checkbox';
import { Input as ArcInput } from '@/components/arc/input/input';
import SegmentedControl from '@/components/arc/segmented-control/segmented-control';
import { Textarea as ArcTextarea } from '@/components/arc/textarea/textarea';
import { ArrowRight, CheckIcon, Icon } from '../components/Icons';
import { ArcSelect, FaqList } from '../components/Interactive';
import { CTATile, HeroMedia, PageHero } from '../components/Layout';
import { SkeletonImage } from '../components/Skeleton';

export function AboutPage() {
  return (
    <>
      <PageHero
        currentRoute="about"
        heroBg="#F6EFE4"
        light
        crumbs={[{ label: 'Home', href: '#home' }]}
        title="Experienced people, working as one team."
        lead="Aikyanix Core was formed by data professionals who had spent years delivering analytics, data engineering and platform work in enterprise environments. They wanted to do that work closer to the client, with clear ownership and no layers between the people asking the questions and the people building the answers."
        actions={
          <>
            <a className="btn btn-sand" href="#contact">
              Start a conversation <ArrowRight />
            </a>
            <a className="btn btn-ghost" href="#partner">
              Partner with us
            </a>
          </>
        }
        visual={
          <HeroMedia
            src="images/about-team.jpg"
            alt="Aikyanix Core senior data consultants collaborating in studio"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="story">
            <div className="story-photo">
              <div className="photo-box photo-box-tall">
                <SkeletonImage
                  src="images/how-we-work.jpg"
                  alt="Data architecture and consulting collaboration"
                  tone="light"
                  loading="lazy"
                  decoding="async"
                  className="photo-cover"
                />
              </div>
            </div>
            <div className="story-text">
              <div className="sec-head">
                <h2 className="h2">Why we started</h2>
              </div>
              <p className="lead">
                Across our careers we saw what makes data projects succeed. It’s rarely the tool. It’s people who understand both the business question and the technical detail, who raise problems early, and who stay with the work until it’s dependable.
              </p>
              <blockquote className="pull">
                We built a company around those habits, so clients and partners get them by default rather than by luck.
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="name-grid">
            <div>
              <h2 className="h2">
                Aikyanix comes from <span className="name-accent">aikya</span>, a Sanskrit word meaning oneness, unity and harmony.
              </h2>
            </div>
            <div className="name-cards">
              <div className="nc">
                <span className="nc-k">Inside the company</span>
                <p>People with different specialties working as one team.</p>
              </div>
              <div className="nc">
                <span className="nc-k">In our work</span>
                <p>Bringing disconnected systems, data and teams together into something the business can rely on.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">The experience we bring</h2>
            <p className="lead">
              Our people have built their experience in these areas in earlier roles with consulting firms, enterprises and delivery teams, before Aikyanix Core was formed. We bring that judgment to every engagement, along with a steady investment in learning newer platforms and AI tools as they mature.
            </p>
          </div>
          <ul className="chips chips-xl">
            {[
              'Data warehousing',
              'SAP data and analytics',
              'Cloud data platforms',
              'Data integration',
              'Enterprise reporting',
              'Planning',
              'Machine learning',
              'Newer platforms and AI tools',
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How we work</h2>
          </div>
          <div className="principles">
            {[
              { title: 'Own the outcome', desc: 'If we agree to deliver it, we’re accountable for it working.' },
              { title: 'Say what we know, and what we don’t', desc: 'Clear estimates, honest risks, no surprises.' },
              { title: 'Fit the solution to the problem', desc: 'Technology choices follow business needs and delivery requirements.' },
              { title: 'Build for whoever inherits it', desc: 'Documented, tested and handed over properly.' },
              { title: 'Keep it direct', desc: 'Short communication paths and decisions made by people who understand the work.' },
            ].map((p) => (
              <div key={p.title} className="principle">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="headed">
            <div>
              <div className="sec-head">
                <h2 className="h2">Where we’re headed</h2>
                <p className="lead">
                  We’re building Aikyanix Core to grow through repeat work and referrals: clients who come back and partners who bring us into their next project. We’re based in the United States and plan to support clients in more regions as we grow.
                </p>
              </div>
            </div>
            <div>
              <div className="photo-box photo-box-md">
                <SkeletonImage
                  src="images/global-reach.jpg"
                  alt="Aikyanix Core US delivery and global client support"
                  tone="light"
                  loading="lazy"
                  decoding="async"
                  className="photo-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Our people</h2>
            <p className="lead">
              Senior data architects, engineers, and analytics leads who scope the work and stay on it through production.
            </p>
          </div>
          <div className="grid grid-3 mt">
            {[
              {
                role: 'Data & AI Delivery Lead',
                focus: 'End-to-end program ownership, data strategy, and production AI governance.',
                img: 'images/team-1.jpg',
              },
              {
                role: 'SAP & Enterprise Platforms Lead',
                focus: 'SAP Business Data Cloud, SAP Datasphere, BW modernization, and Joule readiness.',
                img: 'images/team-2.jpg',
              },
              {
                role: 'Cloud & Lakehouse Engineering Lead',
                focus: 'Databricks, Microsoft Azure, Microsoft Fabric, and reliable data pipelines.',
                img: 'images/team-3.jpg',
              },
            ].map((leader) => (
              <div key={leader.role} className="person">
                <div className="avatar">
                  <SkeletonImage
                    src={leader.img}
                    alt={leader.role}
                    tone="light"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3>{leader.role}</h3>
                <p>{leader.focus}</p>
                <a className="text-link" href="#contact">
                  Connect with our team <ArrowRight size={15} />
                </a>
              </div>
            ))}
          </div>
          <div className="join mt">
            <div>
              <h3>Join us</h3>
              <p>
                We’re always glad to hear from experienced data engineers, analysts and architects. Write to us at{' '}
                <a href="mailto:careers@aikyanixcore.com">
                  careers@aikyanixcore.com
                </a>
                .
              </p>
            </div>
            <a className="btn btn-accent" href="mailto:careers@aikyanixcore.com">
              Get in touch <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function ServicesOverviewPage() {
  const lifecycleRows = [
    {
      href: '#data-strategy-architecture',
      icon: 'compass',
      title: 'Data Strategy & Architecture',
      desc: 'Assessments, roadmaps and target architecture that connect data investment to business priorities.',
      best: 'leaders planning a modernization, a platform choice or an AI program.',
    },
    {
      href: '#data-engineering-integration',
      icon: 'flow',
      title: 'Data Engineering & Integration',
      desc: 'Pipelines, integrations and orchestration that move data reliably between the systems you depend on.',
      best: 'teams dealing with fragile loads, manual extracts or disconnected systems.',
    },
    {
      href: '#data-platforms-cloud-modernization',
      icon: 'db',
      title: 'Data Platforms & Cloud Modernization',
      desc: 'Design, build and migration of data warehouses, data lakes and lakehouse platforms in the cloud.',
      best: 'organizations outgrowing legacy platforms or consolidating several of them.',
    },
    {
      href: '#analytics-bi-planning',
      icon: 'chart',
      title: 'Analytics, BI & Planning',
      desc: 'Dashboards, reporting, semantic models and planning solutions built around real decisions.',
      best: 'businesses whose reports are slow, inconsistent or ignored.',
    },
    {
      href: '#ai-machine-learning',
      icon: 'spark',
      title: 'AI & Machine Learning',
      desc: 'AI readiness, use-case selection and production-ready machine learning built on trustworthy data.',
      best: 'organizations ready to move AI from idea or pilot to a working solution.',
    },
    {
      href: '#data-governance-quality-support',
      icon: 'shield',
      title: 'Data Governance, Quality & Support',
      desc: 'Governance, quality controls, performance tuning and ongoing support for what’s already running.',
      best: 'teams that need their data platform accurate, secure and dependable day to day.',
    },
  ];

  return (
    <>
      <PageHero
        currentRoute="services"
        heroBg="#2A1A12"
        crumbs={[{ label: 'Home', href: '#home' }]}
        title="Data, analytics and AI services"
        lead="We cover the full data lifecycle: deciding what to build, building it, and keeping it reliable. Start with one area or combine several. Either way, the same experienced team carries the work through."
        actions={
          <a className="btn btn-sand" href="#contact">
            Discuss your project <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/hero-services.jpg"
            alt="End-to-end data lifecycle from strategy to ongoing support"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Where most clients start</h2>
          </div>
          <div className="feature-rows">
            <a className="feature-row" href="#data-ai-delivery">
              <span className="icon-chip chip-xl">
                <Icon name="rocket" size={28} />
              </span>
              <div>
                <h3>Data &amp; AI Delivery</h3>
                <p>End-to-end delivery of data and AI projects, from first assessment to production, by one accountable team.</p>
              </div>
              <span className="fr-arrow">
                <ArrowRight size={22} />
              </span>
            </a>
            <a className="feature-row" href="#tech-debt-reduction">
              <span className="icon-chip chip-xl">
                <Icon name="wrench" size={28} />
              </span>
              <div>
                <h3>Tech Debt Reduction</h3>
                <p>Find and fix the duplicate pipelines, unused reports and legacy logic that make data environments slow and costly to change.</p>
              </div>
              <span className="fr-arrow">
                <ArrowRight size={22} />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Across the data lifecycle</h2>
            <p className="lead">Six areas of work. Most engagements draw on two or three.</p>
          </div>
          <div className="index-list">
            {lifecycleRows.map((row) => (
              <a key={row.href} className="index-row" href={row.href}>
                <span className="ir-icon">
                  <Icon name={row.icon} />
                </span>
                <span className="ir-title">{row.title}</span>
                <span className="ir-desc">{row.desc}</span>
                <span className="ir-best">
                  <em>Best for</em> {row.best}
                </span>
                <span className="ir-arrow">
                  <ArrowRight />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How engagements are shaped</h2>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">What it is</th>
                  <th scope="col">Best when</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Advisory</th>
                  <td>Focused assessments and recommendations with a clear end point.</td>
                  <td>You need a clear view before you commit.</td>
                </tr>
                <tr>
                  <th scope="row">Project delivery</th>
                  <td>We own a defined scope from design to production.</td>
                  <td>You want a result delivered, not just advice.</td>
                </tr>
                <tr>
                  <th scope="row">Team extension</th>
                  <td>Our specialists join your team and work to your priorities.</td>
                  <td>Your team is stretched or missing a skill.</td>
                </tr>
                <tr>
                  <th scope="row">Ongoing support</th>
                  <td>Monitoring, fixes and improvements after go-live.</td>
                  <td>A platform needs to stay healthy after launch.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-inner-copy">
              <h2 className="h2">Explore the platforms we work with</h2>
              <p className="lead">SAP, Databricks, Microsoft Azure, Power BI, Microsoft Fabric, and AI assistants and agents.</p>
            </div>
            <a className="btn btn-accent" href="#technology">
              View technology <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function PartnerPage() {
  return (
    <>
      <PageHero
        currentRoute="partner"
        heroBg="#4A2A14"
        crumbs={[{ label: 'Home', href: '#home' }]}
        tag={{ label: 'For consulting firms and systems integrators', variant: 'plain' }}
        title="A dependable delivery partner for consulting firms."
        lead="You’ve won the work, or you’re about to. Aikyanix Core gives consultancies, systems integrators and service providers experienced data, analytics and AI specialists who deliver to your standards and protect your client relationship."
        actions={
          <a className="btn btn-sand" href="#contact-partner">
            Discuss a partner opportunity <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/partner-collab.jpg"
            alt="Trusted delivery partnership for consulting firms"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Who we work with</h2>
          </div>
          <div className="who-grid">
            {[
              { icon: 'layers', title: 'Consulting firms', desc: 'Firms that need specialist data skills for a client program.' },
              { icon: 'flow', title: 'Systems integrators', desc: 'Integrators that need extra delivery capacity at short notice.' },
              { icon: 'cloud', title: 'Technology service providers', desc: 'Providers adding data and analytics to their offering.' },
              { icon: 'compass', title: 'Advisory firms', desc: 'Firms that need a hands-on implementation team.' },
            ].map((w) => (
              <div key={w.title} className="who">
                <span className="icon-chip">
                  <Icon name={w.icon} />
                </span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Ways we can work together</h2>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col" />
                  <th scope="col">Defined-scope delivery</th>
                  <th scope="col">Embedded specialists</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">What it is</th>
                  <td>We take responsibility for an agreed piece of work, such as a pipeline build, a migration wave or a reporting layer.</td>
                  <td>Our consultants join your delivery team, follow your methods and tools, and work to your priorities.</td>
                </tr>
                <tr>
                  <th scope="row">Reporting</th>
                  <td>Clear acceptance criteria and regular reporting to your project lead.</td>
                  <td>Day-to-day direction from your team.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="other-opts">
            <h3>Other options we can discuss</h3>
            <p className="note">Subject to agreement for each engagement.</p>
            <ul className="checklist">
              {[
                'Delivery under your brand, with client communication routed through you',
                'A dedicated team for a longer program',
                'Ongoing support for solutions after go-live',
              ].map((item) => (
                <li key={item}>
                  <span className="tick">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How we protect your client relationship</h2>
          </div>
          <div className="promises">
            {[
              { icon: 'users', text: 'You decide how we appear to the client and who communicates with them.' },
              { icon: 'shield', text: 'We work under your contract terms, confidentiality agreements and non-solicitation clauses.' },
              { icon: 'layers', text: 'We follow your delivery standards, tools and reporting rhythm.' },
              { icon: 'target', text: 'We raise risks with you first, early and in writing.' },
            ].map((p) => (
              <div key={p.text} className="promise">
                <span className="icon-chip chip-light">
                  <Icon name={p.icon} />
                </span>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How a partnership starts</h2>
          </div>
          <ol className="h-steps">
            {[
              { n: 1, title: 'Share the opportunity', desc: 'Scope, timeline, skills needed and how you want us involved.' },
              { n: 2, title: 'We assess fit', desc: 'We confirm what we can deliver, who would do it and any risks we see.' },
              { n: 3, title: 'Agree terms', desc: 'Roles, communication rules, acceptance criteria and commercial model.' },
              { n: 4, title: 'Deliver and report', desc: 'Regular status updates to your lead, with handover built in.' },
            ].map((s) => (
              <li key={s.n}>
                <span className="hs-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Skills we bring</h2>
              </div>
              <ul className="chips">
                {[
                  'Data strategy and architecture',
                  'Data engineering and integration',
                  'Cloud data platforms and migration, including Databricks and Microsoft Azure',
                  'BI, reporting and planning with Power BI, Microsoft Fabric and SAP Analytics Cloud',
                  'SAP Business Data Cloud, SAP Datasphere and SAP BW modernization',
                  'AI and machine learning, including AI assistants and agents',
                  'Data governance and quality',
                ].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="brief-card">
              <h3>Your quick brief</h3>
              <p>When you get in touch, it helps to share:</p>
              <div className="brief-list">
                {[
                  'The project outcome and main deliverables',
                  'The technical environment',
                  'Timeline and start date',
                  'Roles and skills needed',
                  'Client-facing expectations',
                  'Commercial model (fixed scope or time and materials)',
                ].map((item) => (
                  <label key={item} className="q-item">
                    <input type="checkbox" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              <a className="btn btn-accent" href="#contact-partner">
                Send us the brief <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="faq-split">
            <div className="faq-side">
              <h2 className="h2">FAQs</h2>
              <p className="lead">Something else on your mind? Ask us directly.</p>
              <a className="text-link" href="#contact">
                Contact us <ArrowRight size={16} />
              </a>
            </div>
            <FaqList
              items={[
                {
                  q: 'Can you help with a proposal before the work is won?',
                  a: 'Yes. We can help shape the technical approach and estimates so your proposal is grounded in delivery reality.',
                },
                {
                  q: 'Will you contact our client directly?',
                  a: 'Only in the way you agree. Your client relationship stays yours.',
                },
                {
                  q: 'How quickly can you start?',
                  a: 'It depends on the skills and timeline involved. Tell us your start date and we’ll be clear about what’s realistic.',
                },
                {
                  q: 'Do you work on fixed-scope or time-and-materials terms?',
                  a: 'Either, depending on the work. We’ll agree the model that suits the project before we start.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function ContactPage({ isPartner = false }: { isPartner?: boolean }) {
  const [who, setWho] = useState<'org' | 'partner'>(isPartner ? 'partner' : 'org');
  const [consent, setConsent] = useState(false);
  const [selectedHelps, setSelectedHelps] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('Just exploring');
  const [engagement, setEngagement] = useState('Defined-scope delivery');
  const [clientRole, setClientRole] = useState('Behind the scenes');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    setWho(isPartner ? 'partner' : 'org');
  }, [isPartner]);

  const toggleHelp = (opt: string, next: boolean) => {
    setSelectedHelps((prev) => (next ? [...prev, opt] : prev.filter((item) => item !== opt)));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity() || !consent) {
      setStatusMsg('Please add your name, work email, company and message, and tick the consent box.');
      return;
    }
    setStatusMsg("Thanks, your message is with us. Someone from our team will reply within 2 business days.");
    form.reset();
    setConsent(false);
    setSelectedHelps([]);
    setWho('org');
  };

  const helpOptions = [
    'Data & AI delivery',
    'Tech debt reduction',
    'Strategy & architecture',
    'Data engineering & integration',
    'Platforms & modernization',
    'Analytics, BI & planning',
    'AI & machine learning',
    'Governance, quality & support',
    'SAP',
    'Databricks',
    'Azure',
    'Power BI & Fabric',
    'AI & agents',
    'Not sure yet',
  ];

  return (
    <>
      <PageHero
        currentRoute={isPartner ? 'contact-partner' : 'contact'}
        heroBg="#0B3036"
        crumbs={[{ label: 'Home', href: '#home' }]}
        title="Start a conversation."
        lead="Tell us what you’re working on. Whether you’re planning a project or looking for a delivery partner, we’ll reply within 2 business days."
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="contact-layout">
            <form className="form-card" id="contactForm" noValidate onSubmit={handleSubmit}>
              <fieldset className="who">
                <legend>I am</legend>
                <SegmentedControl
                  fullWidth
                  label="Who are you"
                  value={who}
                  onValueChange={(v) => setWho(v as 'org' | 'partner')}
                  options={[
                    { value: 'org', label: 'An organization' },
                    { value: 'partner', label: 'A consulting or delivery partner' },
                  ]}
                />
              </fieldset>

              <p className="form-intro">
                Share a few details and we’ll come back with next steps. There’s no obligation, and if we’re not the right fit, we’ll tell you.
              </p>

              <div className="form-grid">
                <ArcInput label="Full name *" type="text" name="name" required autoComplete="name" />
                <ArcInput label="Work email *" type="email" name="email" required autoComplete="email" />
                <ArcInput label="Company *" type="text" name="company" required autoComplete="organization" />
                <ArcInput label="Job title" type="text" name="title" autoComplete="organization-title" />
                <ArcInput label="Phone" type="tel" name="phone" autoComplete="tel" />
                <ArcSelect
                  label="Timeline"
                  name="timeline"
                  value={timeline}
                  onValueChange={setTimeline}
                  options={['Just exploring', 'Within 3 months', 'Within 1 month', 'Already underway']}
                />
              </div>

              <ArcSelect
                label="What do you need help with?"
                name="helps"
                multiple
                placeholder="Select one or more areas"
                options={helpOptions}
                selectedValues={selectedHelps}
                onToggleMultiple={toggleHelp}
              />

              {who === 'partner' && (
                <div className="form-grid">
                  <ArcSelect
                    label="Type of engagement"
                    name="engagement"
                    value={engagement}
                    onValueChange={setEngagement}
                    options={['Defined-scope delivery', 'Embedded specialists', 'Not sure yet']}
                  />
                  <ArcSelect
                    label="Client-facing role"
                    name="clientRole"
                    value={clientRole}
                    onValueChange={setClientRole}
                    options={['Behind the scenes', 'Alongside your team with the client', 'To be discussed']}
                  />
                </div>
              )}

              <ArcTextarea
                label="Message *"
                name="message"
                rows={5}
                required
                placeholder="Tell us briefly about your project or opportunity."
              />

              <div className="arc-consent-row">
                <ArcCheckbox
                  checked={consent}
                  onCheckedChange={(val) => setConsent(val === true)}
                  label="I agree to Aikyanix Core storing my details to respond to this enquiry, as described in the Privacy Policy."
                />
                <a href="#legal" className="legal-link">
                  Read Privacy Policy
                </a>
              </div>

              <div>
                <ArcButton type="submit" size="lg">
                  Send message <ArrowRight />
                </ArcButton>
              </div>

              {statusMsg && (
                <p className="form-msg" role="status" aria-live="polite">
                  {statusMsg}
                </p>
              )}
            </form>

            <div>
              <h2 className="h2">Other ways to reach us</h2>
              <ul className="contact-list">
                <li>
                  <span className="icon-chip">
                    <Icon name="mail" />
                  </span>
                  <a href="mailto:hello@aikyanixcore.com">hello@aikyanixcore.com</a>
                </li>
                <li>
                  <span className="icon-chip">
                    <Icon name="phone" />
                  </span>
                  <span>+1 (512) 555-0194</span>
                </li>
                <li>
                  <span className="icon-chip">
                    <Icon name="pin" />
                  </span>
                  <span>Austin, Texas · United States</span>
                </li>
                <li>
                  <span className="icon-chip">
                    <Icon name="link" />
                  </span>
                  <span>linkedin.com/company/aikyanix-core</span>
                </li>
              </ul>

              <div className="next-card">
                <h3>What happens next</h3>
                <ol className="steps">
                  <li>
                    <span className="step-num">1</span>
                    <div>
                      <strong>We read it.</strong> A member of our team reviews your message.
                    </div>
                  </li>
                  <li>
                    <span className="step-num">2</span>
                    <div>
                      <strong>We reply.</strong> Within 2 business days, with next steps or questions.
                    </div>
                  </li>
                  <li>
                    <span className="step-num">3</span>
                    <div>
                      <strong>We talk.</strong> A short call to understand what you need.
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalPage() {
  return (
    <>
      <PageHero
        currentRoute="legal"
        heroBg="#2A1A12"
        crumbs={[{ label: 'Home', href: '#home' }]}
        title="Privacy Policy and Terms of Use"
        lead="Privacy Policy and Terms of Use."
      />
      <section className="section bg-cream">
        <div className="container">
          <div className="statement legal-doc">
            <h2 className="h2">Privacy Policy</h2>
            <p className="legal-copy">
              Aikyanix Core LLC collects only the contact details you voluntarily submit through our enquiry form (such as your name, work email, company, and project notes) solely to respond to your request and discuss potential services or partnerships. We do not sell, rent, or trade your personal information to third parties. To request access to, correction of, or deletion of your contact details, email{' '}
              <a href="mailto:hello@aikyanixcore.com" className="legal-link">
                hello@aikyanixcore.com
              </a>
              .
            </p>
            <h2 className="h2 mt">Terms of Use</h2>
            <p className="legal-copy">
              The information on this website is provided by Aikyanix Core LLC for general informational purposes and does not constitute a binding commercial offer or technical guarantee. References to SAP, Databricks, Microsoft Azure, Power BI, and Microsoft Fabric reflect our team’s hands-on experience and do not imply an official vendor partnership unless explicitly stated. All site content and trademarks remain the property of their respective owners.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHero
        currentRoute="not-found"
        heroBg="#0B3036"
        centered
        title="Page not found"
        lead="The page you requested isn’t here. Use the navigation above or return to the homepage."
        actions={
          <a className="btn btn-sand" href="#home">
            Back to Home <ArrowRight />
          </a>
        }
      />
    </>
  );
}
