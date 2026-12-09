import { ArrowRight, CheckIcon, Icon } from '../components/Icons';
import { ScenarioIllustration } from '../components/ScenarioIllustrations';
import { FaqList, Tabs, TechDebtQuiz } from '../components/Interactive';
import { CTATile, DocStack, HeroMedia, PageHero } from '../components/Layout';
import { SkeletonImage } from '../components/Skeleton';

export function DataAiDeliveryPage() {
  const deliverySteps = [
    { id: 's1', label: '1. Discover and scope', num: '1', title: 'Discover and scope', desc: 'We agree the goal, the scope, the risks and what "done" looks like.' },
    { id: 's2', label: '2. Design', num: '2', title: 'Design', desc: 'Architecture, data models and a delivery plan your team can review.' },
    { id: 's3', label: '3. Build in increments', num: '3', title: 'Build in increments', desc: 'Working pieces delivered in short cycles, so you see progress early.' },
    { id: 's4', label: '4. Test and validate', num: '4', title: 'Test and validate', desc: 'Data checks, reconciliation and user testing before anything goes live.' },
    { id: 's5', label: '5. Go live and hand over', num: '5', title: 'Go live and hand over', desc: 'A planned cutover, documentation, runbooks and knowledge transfer.' },
    { id: 's6', label: '6. Support and improve', num: '6', title: 'Support and improve', desc: 'Optional ongoing support once the solution is running.' },
  ];

  return (
    <>
      <PageHero
        currentRoute="data-ai-delivery"
        heroBg="#3A2414"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Data and AI projects, delivered from start to finish."
        lead="Some organizations need one specialist. Others need a team that can take a project from the first conversation to production and stand behind the result. We do both, with experienced people, a clear delivery approach and direct communication throughout."
        actions={
          <a className="btn btn-sand" href="#contact">
            Discuss your project <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/how-we-work.jpg"
            alt="One data and AI delivery team from first assessment to production"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="pain-strip">
            <h2 className="h2">Sound familiar?</h2>
            <ul>
              <li>Projects stall somewhere between design and build.</li>
              <li>Too many hand-offs between advisors, vendors and internal teams.</li>
              <li>Your internal team is already at capacity.</li>
              <li>AI and analytics pilots never make it into production.</li>
              <li>Nobody can give a straight answer on project status.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How we deliver</h2>
            <p className="lead">Six steps, with progress you can see at every stage.</p>
          </div>
          <Tabs
            dark
            label="Delivery steps"
            items={deliverySteps.map((s) => ({
              id: s.id,
              label: s.label,
              content: (
                <div className="step-panel">
                  <span className="sp-num">{s.num}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Ways to work with us</h2>
          </div>
          <div className="ways">
            <div className="way">
              <span className="icon-chip"><Icon name="target" /></span>
              <h3>Project delivery</h3>
              <p>We own a defined scope from design to production.</p>
            </div>
            <div className="way">
              <span className="icon-chip"><Icon name="users" /></span>
              <h3>Team extension</h3>
              <p>Our specialists join your team and work to your priorities.</p>
            </div>
            <div className="way">
              <span className="icon-chip"><Icon name="shield" /></span>
              <h3>Ongoing support</h3>
              <p>Monitoring, fixes and improvements after go-live.</p>
            </div>
            <a className="way" href="#partner">
              <span className="icon-chip"><Icon name="link" /></span>
              <h3>Partner delivery</h3>
              <p>We deliver inside projects led by consulting firms and systems integrators.</p>
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What you can expect from us</h2>
          </div>
          <div className="promises">
            {[
              'A named lead who knows your project and answers your questions',
              'Regular, plain status updates: done, blocked, next',
              'Risks raised early, in writing',
              'Documentation and handover built into the plan, not added at the end',
            ].map((p) => (
              <div key={p} className="promise">
                <span className="tick big"><CheckIcon size={20} /></span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <DocStack
                items={[
                  'Agreed scope and delivery plan',
                  'Solution design',
                  'Working solution in production',
                  'Test and reconciliation results',
                  'Documentation, runbooks and handover sessions',
                ]}
              />
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote">
                Projects finish, and they finish in a state your team can run. You spend less time coordinating vendors and more time using the result.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="delivery" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A mid-sized company needs a new finance reporting platform, but its IT team is fully booked. Aikyanix Core takes the project from requirements to go-live in short delivery cycles with weekly status updates, then hands over with documentation and training.
              </p>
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
                { q: 'Can you work alongside our internal team?', a: 'Yes. Many projects are a mix: we lead some workstreams and support others, and we agree responsibilities up front.' },
                { q: 'Do you work on fixed-price or time-and-materials terms?', a: 'Either, depending on how well defined the scope is. We’ll recommend the model that suits the project.' },
                { q: 'Do you only do the technical work?', a: 'No. We also help with requirements, testing, user training and adoption.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile
        heading="Have a project that needs to get done?"
        body="Tell us what you’re trying to deliver and by when. We’ll come back with a clear view of how we can help."
        buttonLabel="Discuss your project"
      />
    </>
  );
}

export function TechDebtReductionPage() {
  return (
    <>
      <PageHero
        currentRoute="tech-debt-reduction"
        heroBg="#3A1C2C"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Clear the technical debt that slows your data teams down."
        lead="Over the years, data environments collect workarounds: duplicate pipelines, unused reports, hard-coded logic and platforms past their prime. Each one adds cost and risk. We find what’s holding you back, fix what matters most and leave you with an environment that’s simpler to run and easier to change."
        actions={
          <a className="btn btn-sand" href="#contact">
            Request a tech debt review <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/hero-debt.jpg"
            alt="Simplifying tangled data pipelines and technical debt into clean order"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="quiz-wrap">
            <div>
              <div className="sec-head">
                <h2 className="h2">How many of these sound familiar?</h2>
                <p className="lead">Tick the ones that apply to your environment.</p>
              </div>
            </div>
            <TechDebtQuiz
              items={[
                'Small changes take weeks because nobody is sure what will break.',
                'Hundreds of reports exist, but only a few are actually used.',
                'The same data is copied and transformed in several places.',
                'Business logic is hard-coded in old scripts, stored procedures and legacy ETL.',
                'Platform and licence costs keep rising.',
                'Key knowledge sits with one or two people.',
                'Core components are close to the end of vendor support.',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How we reduce tech debt</h2>
            <p className="lead">Find what is holding you back, fix what matters most, and stop it building up again.</p>
          </div>
          <div className="phases">
            <div className="phase">
              <span className="phase-n">1</span>
              <h3>Find</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Tech debt assessment: an inventory of pipelines, reports, data models and platforms, with usage and cost</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Dependency and lineage mapping, so changes can be made safely</span></li>
                <li><span className="tick"><CheckIcon /></span><span>A prioritized plan that weighs business impact against effort</span></li>
              </ul>
            </div>
            <div className="phase">
              <span className="phase-n">2</span>
              <h3>Fix</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Consolidation of duplicate pipelines, models and reports</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Refactoring hard-coded logic into documented, testable code</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Retiring unused objects and decommissioning legacy components</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Upgrading or replacing components that are near end of support</span></li>
              </ul>
            </div>
            <div className="phase">
              <span className="phase-n">3</span>
              <h3>Prevent</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Development standards and guardrails that stop new debt building up</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Today and after</h2>
          </div>
          <div className="table-wrap">
            <table className="cmp cmp-dark">
              <thead>
                <tr>
                  <th scope="col">Today</th>
                  <th scope="col">After</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Small changes take weeks because nobody is sure what will break.</td><td>Changes made quickly, with known impact</td></tr>
                <tr><td>Hundreds of reports exist, but only a few are actually used.</td><td>Only the reports people actually use</td></tr>
                <tr><td>The same data is copied and transformed in several places.</td><td>One trusted copy of each dataset</td></tr>
                <tr><td>Business logic is hard-coded in old scripts, stored procedures and legacy ETL.</td><td>Logic in documented, testable code</td></tr>
                <tr><td>Platform and licence costs keep rising.</td><td>Lower running and licence costs</td></tr>
              </tbody>
            </table>
          </div>
          <p className="lead mt">
            Faster changes, lower running and licence costs, less operational risk and easier onboarding for new team members. It also gives you a cleaner starting point for modernization and AI.
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Typical deliverables</h2>
          </div>
          <ul className="chips chips-light chips-xl">
            <li>Tech debt inventory and scorecard</li>
            <li>Dependency and lineage map</li>
            <li>Prioritized remediation roadmap</li>
            <li>Refactored, documented pipelines and models</li>
            <li>Decommissioning plan</li>
            <li>Development standards</li>
          </ul>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-stat">
              <b>600</b>
              <span>reports reviewed</span>
              <b>1/3</b>
              <span>actually opened</span>
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A company with around 600 reports finds through a usage review that fewer than a third were opened in the last quarter. Unused reports are retired, duplicates are merged and the core set is rebuilt on shared definitions, cutting maintenance effort ahead of a planned platform migration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="faq-center">
            <div className="sec-head center">
              <h2 className="h2">FAQs</h2>
            </div>
            <FaqList
              items={[
                { q: 'Do we have to pause new work while you do this?', a: 'No. We plan the work so it runs alongside your normal delivery, starting where the payoff is highest.' },
                { q: 'Is this the same as a migration?', a: 'Not quite, but the two are closely linked. Reducing tech debt first usually makes a migration smaller, cheaper and less risky.' },
                { q: 'How do you decide what to fix first?', a: 'We score each item on business impact, risk and effort, and agree the priorities with you.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile
        heading="Find out what your tech debt is costing you."
        body="Tell us about your environment and where changes feel slow or risky. We’ll suggest a practical first review."
        buttonLabel="Request a tech debt review"
      />
    </>
  );
}

export function DataStrategyArchitecturePage() {
  return (
    <>
      <PageHero
        currentRoute="data-strategy-architecture"
        heroBg="#0B3036"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Know where your data stands and what to build next."
        lead="Before investing in a new platform or an AI program, you need a clear picture of what you have, what’s holding you back and which moves will pay off first. We give you that picture and a plan your teams can act on."
        actions={
          <a className="btn btn-sand" href="#contact">
            Plan your next step <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/hero-strategy.jpg"
            alt="Phased data strategy and architectural roadmap terraces"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Questions an assessment answers</h2>
              </div>
              <div className="questions">
                {[
                  'Where do our numbers really come from?',
                  'Which platform fits our requirements, budget and team?',
                  'Is our data ready for AI?',
                  'What should we do first, and what can wait?',
                ].map((q) => (
                  <div key={q} className="question">
                    <span className="q-mark" aria-hidden="true">?</span>
                    <p>{q}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">Signs it is time</h2>
              </div>
              <ul className="bullets">
                <li>Every department has its own reports, tools and definitions.</li>
                <li>Platform decisions are driven by vendor pressure rather than requirements.</li>
                <li>AI is on the agenda, but nobody can say whether the data is ready.</li>
                <li>A roadmap exists, but it isn’t tied to budgets, owners or business priorities.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What we do</h2>
          </div>
          <div className="cols-3">
            <div className="col-card">
              <h3>Assess</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Current-state assessments covering data sources, platforms, processes, skills and governance</span></li>
                <li><span className="tick"><CheckIcon /></span><span>AI and analytics readiness reviews</span></li>
              </ul>
            </div>
            <div className="col-card">
              <h3>Design</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Target architecture for warehouse, lake or lakehouse designs, integration patterns and the semantic layer</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Platform and tool evaluation against your requirements, budget and team capability</span></li>
              </ul>
            </div>
            <div className="col-card">
              <h3>Plan and advise</h3>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Prioritized, phased roadmaps with dependencies and effort ranges</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Architecture advisory while delivery is underway</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <p className="lead">
                Investment decisions rest on evidence. Your first projects are the ones most likely to show value, and your architecture can take on new tools without starting over.
              </p>
            </div>
            <DocStack
              items={[
                'Current-state assessment report',
                'Target architecture blueprint',
                'Platform evaluation summary',
                'Prioritized roadmap and quick-win list',
                'Executive summary for decision makers',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="strategy" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A mid-sized manufacturer runs its reporting from an on-premise warehouse and a collection of spreadsheets. An assessment maps its sources and pain points, compares two cloud platform options and produces a phased plan that starts with finance reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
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
                { q: 'How long does an assessment take?', a: 'It depends on scope. Focused assessments are usually measured in weeks, not months, and we agree the scope and end date before we start.' },
                { q: 'Do you only recommend platforms you implement?', a: 'No. We recommend what fits your situation, and sometimes that means improving what you already have.' },
                { q: 'What do you need from our team?', a: 'A few conversations with business and technical owners, plus access to documentation and the relevant systems. We keep the demand on your people light.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function DataEngineeringIntegrationPage() {
  return (
    <>
      <PageHero
        currentRoute="data-engineering-integration"
        heroBg="#12333B"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Pipelines you don’t have to worry about."
        lead="Reliable data starts with how it moves. We build and improve the pipelines and integrations that carry data from your applications into reporting and AI, with the testing and monitoring that keep it dependable."
        actions={
          <a className="btn btn-sand" href="#contact">
            Talk to a data engineer <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/data-engineering.jpg"
            alt="Reliable data engineering pipelines connecting business systems"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">When pipelines are the problem</h2>
                <p className="lead">If these happen often, the issue is usually how data moves, not the reports on top of it.</p>
              </div>
            </div>
            <div className="alert-log">
              {[
                'Loads fail overnight and nobody notices until a report is wrong.',
                'Analysts maintain manual extracts and spreadsheet joins.',
                'Every new data source takes months to bring in.',
                'Business rules are buried in scripts that only one person understands.',
              ].map((msg) => (
                <div key={msg} className="alert-row">
                  <span className="ar-dot" aria-hidden="true" />
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What we do, step by step</h2>
          </div>
          <div className="stages">
            <div className="stage">
              <span className="stage-k">Sources</span>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Integration with ERP, CRM, operational databases, files and APIs</span></li>
              </ul>
            </div>
            <div className="stage">
              <span className="stage-k">Ingest</span>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Batch and streaming pipeline design and development</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Change data capture and incremental loading</span></li>
              </ul>
            </div>
            <div className="stage">
              <span className="stage-k">Transform</span>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Transformation and data modeling in layered, testable patterns</span></li>
              </ul>
            </div>
            <div className="stage">
              <span className="stage-k">Operate</span>
              <ul className="checklist">
                <li><span className="tick"><CheckIcon /></span><span>Orchestration, scheduling, alerting and failure recovery</span></li>
                <li><span className="tick"><CheckIcon /></span><span>Refactoring and stabilizing existing pipelines</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <ul className="checklist on-dark">
                {[
                  'Pipeline architecture and development standards',
                  'Production pipelines with documented logic',
                  'Automated data tests',
                  'Monitoring, alerting and runbooks',
                  'Knowledge transfer for your engineering team',
                ].map((d) => (
                  <li key={d}>
                    <span className="tick"><CheckIcon /></span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote on-dark">
                Data arrives on time, failures are caught before users see them, and new sources plug in without rebuilding the whole stack.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ill-card">
            <div className="ill-stat">
              <b>12</b>
              <span>manual exports replaced</span>
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A services company replaces twelve manual exports with scheduled pipelines from its CRM and billing systems. Alerts tell the data team about failures before business users notice them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="faq-center">
            <div className="sec-head center">
              <h2 className="h2">FAQs</h2>
            </div>
            <FaqList
              items={[
                { q: 'Can you work with our existing tools?', a: 'Yes. We build on your current stack where it’s sound and suggest changes only where they solve a real problem.' },
                { q: 'Will our team be able to maintain the pipelines?', a: 'That’s a design goal from day one. We follow clear standards, document the logic and run handover sessions.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function DataPlatformsModernizationPage() {
  return (
    <>
      <PageHero
        currentRoute="data-platforms-cloud-modernization"
        heroBg="#1E2A3A"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="A data platform that fits how your business works now."
        lead="Legacy warehouses and on-premise systems get harder to maintain and slower to change. We design, build and migrate to modern data warehouses, data lakes and lakehouse platforms in the cloud, without putting the reporting your business depends on at risk."
        actions={
          <a className="btn btn-sand" href="#contact">
            Discuss a modernization <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/cloud-modernization.jpg"
            alt="Phased cloud data platform modernization"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Signs your platform is holding you back</h2>
          </div>
          <div className="grid grid-4 mt">
            {[
              'Queries are slow and storage costs keep climbing.',
              'The platform can’t handle new data types or volumes.',
              'Several overlapping warehouses hold slightly different versions of the truth.',
              'A vendor support deadline is forcing a decision.',
            ].map((s) => (
              <div key={s} className="problem">
                <span className="icon-chip alert-chip"><Icon name="alert" size={20} /></span>
                <p>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Lift and shift, or redesign?</h2>
            <p className="lead">We’ll show you where a redesign pays off and where a direct move is the sensible choice.</p>
          </div>
          <div className="choices">
            <div className="choice">
              <h3>Lift and shift</h3>
              <p>Move what works as it is.</p>
              <p className="best-when"><span>Best when</span> The design is sound and the deadline is close.</p>
            </div>
            <div className="choice">
              <h3>Redesign</h3>
              <p>Rebuild for the new platform.</p>
              <p className="best-when"><span>Best when</span> The old design is the source of the problems.</p>
            </div>
            <div className="choice choice-pick">
              <h3>A mix of both</h3>
              <p>Redesign where it pays off, move the rest directly.</p>
              <p className="best-when"><span>Best when</span> Usually the sensible answer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">What we do</h2>
              </div>
              <ul className="checklist">
                {[
                  'Platform selection and architecture for warehouse, lake and lakehouse designs',
                  'New builds on modern cloud data platforms such as Databricks, Microsoft Azure and Microsoft Fabric',
                  'Migration planning: inventory, dependency mapping, sequencing and cutover',
                  'Migration of data, transformation logic and reports, with reconciliation at each stage',
                  'Legacy modernization, including SAP BW to SAP Datasphere',
                  'Performance and cost tuning after migration',
                ].map((item) => (
                  <li key={item}><span className="tick"><CheckIcon /></span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div className="photo-box photo-box-tall">
              <SkeletonImage
                src="images/scenario-cloud.jpg"
                alt="Cloud data lakehouse architecture"
                tone="light"
                loading="lazy"
                decoding="async"
                className="photo-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Typical deliverables</h2>
          </div>
          <ul className="chips">
            {[
              'Target platform design',
              'Migration plan and wave schedule',
              'Migrated and validated data and pipelines',
              'Reconciliation reports',
              'Decommissioning plan for the old platform',
              'Operating guide',
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="lead mt">
            Faster analytics, more predictable costs, room to grow and one platform to govern instead of several. Your teams keep working while the change happens.
          </p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-stat">
              <b>3</b>
              <span>migration waves</span>
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A retailer moves an on-premise SQL warehouse to a cloud platform in three waves. Old and new systems run side by side, and the numbers are reconciled before each report is switched over.
              </p>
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
                { q: 'Will our reports keep working during the migration?', a: 'That’s what we plan for: phased waves, parallel running and reconciliation before each cutover.' },
                { q: 'Should we lift and shift, or redesign?', a: 'Usually a mix of both. We’ll show you where a redesign pays off and where a direct move is the sensible choice.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function AnalyticsBiPlanningPage() {
  return (
    <>
      <PageHero
        currentRoute="analytics-bi-planning"
        heroBg="#1C3A2A"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Reporting people trust and actually use."
        lead="Dashboards only matter if they answer real questions with numbers people believe. We build reporting, semantic models and planning solutions around the decisions your teams make."
        actions={
          <a className="btn btn-sand" href="#contact">
            Improve your reporting <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/analytics-bi.jpg"
            alt="Trusted analytics, business intelligence and planning"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Where reporting goes wrong</h2>
          </div>
          <div className="grid grid-2 mt">
            {[
              'Two reports show different figures for the same metric.',
              'Month-end reporting takes days of manual work.',
              'Dashboards exist, but few people open them.',
              'Planning and forecasting live in disconnected spreadsheets.',
            ].map((p) => (
              <div key={p} className="problem">
                <span className="icon-chip alert-chip"><Icon name="alert" size={20} /></span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head center">
            <h2 className="h2">One version of the truth</h2>
            <p className="lead">Every dashboard and plan reads from the same definitions, so the numbers agree.</p>
          </div>
          <div className="sem-flow">
            <div className="sf-col">
              <span>Finance data</span>
              <span>Sales data</span>
              <span>Operations data</span>
            </div>
            <div className="sf-arrow"><ArrowRight size={24} /></div>
            <div className="sf-core">
              <strong>Shared semantic model</strong>
              <span>One definition for every metric</span>
            </div>
            <div className="sf-arrow"><ArrowRight size={24} /></div>
            <div className="sf-col">
              <span>Dashboards</span>
              <span>Planning</span>
              <span>Self-service</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What we do</h2>
          </div>
          <Tabs
            dark
            label="Analytics topics"
            items={[
              {
                id: 'reporting',
                label: 'Reporting',
                content: (
                  <div className="direct-topic-card">
                    <h3>Reporting</h3>
                    <ul className="checklist">
                      <li><span className="tick"><CheckIcon /></span><span>KPI and metric definition with business owners</span></li>
                      <li><span className="tick"><CheckIcon /></span><span>Semantic models that give everyone the same definitions</span></li>
                      <li><span className="tick"><CheckIcon /></span><span>Executive and operational dashboards</span></li>
                    </ul>
                  </div>
                ),
              },
              {
                id: 'planning',
                label: 'Planning',
                content: (
                  <div className="direct-topic-card">
                    <h3>Planning</h3>
                    <ul className="checklist">
                      <li><span className="tick"><CheckIcon /></span><span>Planning, budgeting and forecasting solutions, including SAP Analytics Cloud</span></li>
                    </ul>
                  </div>
                ),
              },
              {
                id: 'adoption',
                label: 'Adoption',
                content: (
                  <div className="direct-topic-card">
                    <h3>Adoption</h3>
                    <ul className="checklist">
                      <li><span className="tick"><CheckIcon /></span><span>Self-service analytics setup and enablement</span></li>
                      <li><span className="tick"><CheckIcon /></span><span>Rationalization and migration of existing reports</span></li>
                    </ul>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <DocStack
                items={[
                  'Metric catalog',
                  'Semantic model',
                  'Dashboard suite',
                  'Planning models',
                  'User guides and training sessions',
                ]}
              />
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote">
                One set of trusted numbers, faster reporting cycles, less manual preparation and planning that’s connected to actual performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-stat">
              <b>40</b>
              <span>tabs replaced by one dashboard</span>
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                An operations leadership team replaces a 40-tab weekly workbook with a governed dashboard built on shared metric definitions and refreshed automatically each morning.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="faq-center">
            <div className="sec-head center">
              <h2 className="h2">FAQs</h2>
            </div>
            <FaqList
              items={[
                { q: 'Which BI tools do you work with?', a: 'Power BI, SAP Analytics Cloud and Databricks AI/BI dashboards. If your current tool fits, we work with it.' },
                { q: 'Can you help people adopt the reports?', a: 'Yes. We involve users early, design around the decisions they make and include training.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function AiMachineLearningPage() {
  return (
    <>
      <PageHero
        currentRoute="ai-machine-learning"
        heroBg="#241A3A"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="AI that rests on data you can trust."
        lead="Most AI efforts stall because of the data, not the model. We help you choose use cases worth pursuing, prepare the data foundations they need and build solutions that run reliably in production."
        actions={
          <a className="btn btn-sand" href="#contact">
            Explore an AI use case <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/ai-ml.jpg"
            alt="Governed enterprise AI and machine learning delivery"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="pain-strip">
            <h2 className="h2">Why AI stalls</h2>
            <ul>
              <li>AI pilots never make it past the demo.</li>
              <li>Use cases are chosen for novelty rather than value.</li>
              <li>Training data is incomplete, inconsistent or hard to reach.</li>
              <li>No one owns models once they’re live.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Choose use cases worth pursuing</h2>
                <p className="lead">
                  We rank ideas by value and feasibility, so investment goes where there is a realistic path to production.
                </p>
              </div>
              <p className="viz-note dark">Illustrative</p>
            </div>
            <div>
              <div className="matrix" role="img" aria-label="Illustrative chart placing use cases by value and feasibility">
                <span className="mx-axis mx-y">Value</span>
                <span className="mx-axis mx-x">Feasibility</span>
                <div className="mx-q q1"><span>Plan for later</span></div>
                <div className="mx-q q2 hot"><span>Start here</span></div>
                <div className="mx-q q3"><span>Avoid</span></div>
                <div className="mx-q q4"><span>Quick wins</span></div>
                <span className="mx-dot mx-dot-1">Demand forecasting</span>
                <span className="mx-dot mx-dot-2">Agents</span>
                <span className="mx-dot mx-dot-3">Anomaly alerts</span>
                <span className="mx-dot mx-dot-4">Document assistant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">What we do</h2>
              </div>
              <ul className="checklist">
                {[
                  'AI readiness assessments covering data, governance, skills and infrastructure',
                  'Use-case identification and prioritization by value and feasibility',
                  'Data preparation and feature engineering pipelines',
                  'Machine learning for forecasting, classification and anomaly detection',
                  'Generative AI assistants and workflows that use your own governed data',
                  'Deployment, monitoring and retraining processes',
                ].map((item) => (
                  <li key={item}><span className="tick"><CheckIcon /></span><span>{item}</span></li>
                ))}
              </ul>
              <p className="mt">
                <a className="text-link" href="#ai-agents">
                  Building AI assistants or agents? See AI &amp; Agents <ArrowRight size={16} />
                </a>
              </p>
            </div>
            <div className="photo-box photo-box-xl">
              <SkeletonImage
                src="images/scenario-ai.jpg"
                alt="Governed AI and machine learning architecture"
                tone="light"
                loading="lazy"
                decoding="async"
                className="photo-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Typical deliverables</h2>
          </div>
          <ul className="chips">
            {[
              'Readiness assessment',
              'Prioritized use-case shortlist',
              'Data preparation pipelines',
              'Working model or proof of concept',
              'Deployment and monitoring setup',
              'Documentation and handover',
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="lead mt">
            AI investment goes to use cases with a realistic path to value, built on data foundations that support the next use case as well.
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="forecasting" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A distributor tests a demand forecasting model on two product lines. It first fixes gaps in its historical sales data, then compares forecast accuracy against its current manual method before deciding whether to scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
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
                { q: 'We’re not sure our data is ready. Where do we start?', a: 'With a readiness assessment. It shows what you can use now and what needs work first.' },
                { q: 'Do we need a new platform before we start with AI?', a: 'Often not. Many first use cases can start on the platform you already have. If something needs to change, we’ll explain why.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}

export function DataGovernanceSupportPage() {
  return (
    <>
      <PageHero
        currentRoute="data-governance-quality-support"
        heroBg="#2A1A12"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }]}
        title="Keep your data accurate, secure and running well."
        lead="Building a platform is the start. Keeping it trustworthy takes clear ownership, quality checks, sensible access rules and someone watching performance. We set these up and can stay on to support them."
        actions={
          <a className="btn btn-sand" href="#contact">
            Strengthen your data foundation <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/governance-security.jpg"
            alt="Enterprise data governance, quality and ongoing support"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Warning signs</h2>
              </div>
              <ul className="bullets">
                <li>No one is sure who owns a dataset or a definition.</li>
                <li>Data quality problems surface in executive meetings.</li>
                <li>Access is either too open or too slow to grant.</li>
                <li>Platform costs and query times creep upward.</li>
                <li>The people who built the platform have moved on.</li>
              </ul>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote">
                Fewer data surprises, faster and safer access, controlled costs and a platform that stays healthy long after go-live.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Four things we keep healthy</h2>
          </div>
          <div className="pillars">
            {[
              { icon: 'target', title: 'Ownership', sub: 'Who owns each dataset and definition.', desc: 'Practical governance models: ownership, definitions and access policies' },
              { icon: 'shield', title: 'Quality', sub: 'Problems caught in the pipeline, not in meetings.', desc: 'Automated data quality rules and monitoring' },
              { icon: 'users', title: 'Access', sub: 'The right people get the right data, quickly.', desc: 'Data catalog, lineage and access control setup' },
              { icon: 'chart', title: 'Performance', sub: 'Costs and query times kept in check.', desc: 'Performance and cost optimization' },
            ].map((p) => (
              <div key={p.title} className="pillar">
                <span className="icon-chip"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p className="p-sub">{p.sub}</p>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Ongoing support</h2>
                <p className="lead">
                  We can stay on after go-live, including for platforms we did not build. We begin with a short review so we understand what we are taking on.
                </p>
              </div>
            </div>
            <ul className="support-list">
              {['Monitoring', 'Incident response', 'Fixes', 'Small enhancements', 'Documentation and runbooks'].map((s) => (
                <li key={s}>
                  <span className="sup-ic"><CheckIcon size={16} /></span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Typical deliverables</h2>
          </div>
          <DocStack
            items={[
              'Governance framework',
              'Access model',
              'Data quality rules and dashboards',
              'Optimization report',
              'Support plan with agreed response expectations',
            ]}
          />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="governance" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A healthcare services company sets up ownership and quality checks for its patient-volume data, so reporting issues are caught in the pipeline rather than in the board pack.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="faq-center">
            <div className="sec-head center">
              <h2 className="h2">FAQs</h2>
            </div>
            <FaqList
              items={[
                { q: 'Does governance have to be a big, slow program?', a: 'No. We start with the data that matters most and expand from there.' },
                { q: 'Can you support a platform you didn’t build?', a: 'Yes. We begin with a short review so we understand what we’re taking on.' },
              ]}
            />
          </div>
        </div>
      </section>

      <CTATile />
    </>
  );
}
