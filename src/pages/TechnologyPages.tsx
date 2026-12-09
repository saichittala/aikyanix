import { ArrowRight, CheckIcon, Icon, PlatformLogo } from '../components/Icons';
import { ScenarioIllustration } from '../components/ScenarioIllustrations';
import { FaqList, Tabs } from '../components/Interactive';
import { CTATile, DocStack, HeroMedia, PageHero } from '../components/Layout';

export function TechnologyOverviewPage() {
  return (
    <>
      <PageHero
        currentRoute="technology"
        heroBg="#172238"
        crumbs={[{ label: 'Home', href: '#home' }]}
        title="Technology that fits your landscape."
        lead="We work across the platforms many organizations rely on for data and AI: SAP, Databricks, Microsoft Azure, Power BI and Microsoft Fabric, and the AI assistants and agents built on them. We choose and combine them based on your systems, your team and the problem you need to solve, and we keep learning as each platform adds new capabilities."
        actions={
          <a className="btn btn-sand" href="#contact">
            Talk to us <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/hero-services.jpg"
            alt="Connected enterprise data and AI technology landscape"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Platforms we work with</h2>
          </div>
          <div className="plat-rows">
            <a className="plat-row" href="#sap-programs">
              <PlatformLogo platform="sap" size="lg" />
              <div>
                <h3>SAP Programs</h3>
                <p>SAP Business Data Cloud, SAP Datasphere, SAP Analytics Cloud, SAP BW modernization and Joule.</p>
                <span className="more">Learn more <ArrowRight size={16} /></span>
              </div>
            </a>
            <a className="plat-row flip" href="#databricks">
              <PlatformLogo platform="databricks" size="lg" />
              <div>
                <h3>Databricks</h3>
                <p>Lakehouse, pipelines, governance, AI/BI dashboards and Genie.</p>
                <span className="more">Learn more <ArrowRight size={16} /></span>
              </div>
            </a>
            <a className="plat-row" href="#azure-services">
              <PlatformLogo platform="azure" size="lg" />
              <div>
                <h3>Azure Services</h3>
                <p>Data integration, storage, analytics and AI on Microsoft Azure, including Microsoft Foundry.</p>
                <span className="more">Learn more <ArrowRight size={16} /></span>
              </div>
            </a>
            <a className="plat-row flip" href="#data-analytics">
              <PlatformLogo platform="fabric" size="lg" />
              <div>
                <h3>Data &amp; Analytics</h3>
                <p>Power BI, Microsoft Fabric and Copilot, built on numbers people trust.</p>
                <span className="more">Learn more <ArrowRight size={16} /></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <a className="ai-feature" href="#ai-agents">
            <div>
              <h2 className="h2">AI is now built into the platforms you already use.</h2>
              <p className="lead">
                Joule in SAP, Genie in Databricks, Copilot in Power BI and Microsoft Fabric, and AI agents built with Microsoft Foundry can answer questions and take on tasks in plain language. Their answers are only as good as the data, definitions and access rules behind them.
              </p>
              <p className="lead">
                We help you get those foundations right, test where these assistants add real value, and roll them out with the right controls.
              </p>
              <span className="btn btn-accent">
                See our AI &amp; Agents work <ArrowRight />
              </span>
            </div>
            <HeroMedia
              src="images/scenario-ai.jpg"
              alt="Governed AI assistants and agents on business data"
            />
          </a>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">How we choose technology</h2>
          </div>
          <div className="principles four">
            {[
              { title: 'Start with the problem', desc: 'The platform follows the business need, not the other way round.' },
              { title: 'Use what you have', desc: 'We build on your existing investments where they are sound.' },
              { title: 'Test before we commit', desc: 'New capabilities are proven in a controlled setting before they reach production.' },
              { title: 'Connect, do not isolate', desc: 'SAP, Databricks, Azure and Power BI often work best together. We design for that.' },
            ].map((p) => (
              <div key={p.title} className="principle light">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="small-print mt">
            Technologies named on this site reflect our team’s hands-on experience and do not indicate an official vendor partnership unless stated.
          </p>
        </div>
      </section>

      <CTATile
        heading="Not sure which platform fits?"
        body="Tell us what you’re running today and what you want to achieve. We’ll give you an honest view."
        buttonLabel="Talk to us"
      />
    </>
  );
}

export function SapProgramsPage() {
  const sapTopics = [
    { id: 'bdc', label: 'SAP Business Data Cloud', desc: 'planning and implementation, data products, SAP Databricks and connections to other data platforms' },
    { id: 'ds', label: 'SAP Datasphere', desc: 'data modeling, integration, spaces and data products' },
    { id: 'sac', label: 'SAP Analytics Cloud', desc: 'stories, dashboards, planning models and the add-in for Microsoft Excel' },
    { id: 'bw', label: 'SAP BW modernization', desc: 'assessments and phased moves to SAP Datasphere and SAP Business Data Cloud' },
    { id: 'joule', label: 'Joule and SAP Business AI', desc: 'preparing governed data for Joule and Joule Agents, using Joule in SAP Datasphere and SAP Analytics Cloud, and testing agent use cases before rollout' },
    { id: 'int', label: 'SAP and non-SAP integration', desc: 'bringing SAP data together with Databricks, Microsoft Azure, Microsoft Fabric and Power BI' },
  ];

  return (
    <>
      <PageHero
        currentRoute="sap-programs"
        heroBg="#172238"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Technology', href: '#technology' }]}
        title="SAP data, analytics and AI programs, connected to the rest of your business."
        lead="SAP systems hold much of an organization’s most important data. We help you model it, report on it, plan with it and modernize the platforms around it, and we prepare it for Joule and SAP Business AI."
        actions={
          <a className="btn btn-sand" href="#contact">
            Talk about your SAP landscape <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/sap-enterprise.jpg"
            alt="Modern SAP data, planning and analytics architecture"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Why now</h2>
                <p className="lead">
                  SAP has announced that mainstream maintenance for SAP BW 7.5 runs until the end of 2027, with optional extended maintenance until the end of 2030. At the same time, SAP Business Data Cloud and Joule are changing how SAP data is managed and used. Many organizations are deciding what to do next while keeping daily reporting running.
                </p>
              </div>
            </div>
            <div className="questions">
              {[
                'What does our SAP BW environment actually run today?',
                'Should we modernize within SAP, connect to Azure/Databricks, or both?',
                'How do we prepare our SAP data for Joule and Business AI?',
              ].map((q) => (
                <div key={q} className="question">
                  <span className="q-mark" aria-hidden="true">?</span>
                  <p>{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Three common paths</h2>
            <p className="lead">We help you weigh timing, risk and cost, and choose the path that suits your situation.</p>
          </div>
          <div className="choices">
            <div className="choice">
              <h3>Extend and plan</h3>
              <p>Stay on SAP BW while you assess, document what it really does and plan the move.</p>
              <p className="best-when"><span>Best when</span> The landscape is complex and the business needs time.</p>
            </div>
            <div className="choice">
              <h3>Move to SAP Datasphere</h3>
              <p>Phased modernization to SAP Datasphere and SAP Business Data Cloud, with reporting kept running.</p>
              <p className="best-when"><span>Best when</span> Your strategy is SAP-centric.</p>
            </div>
            <div className="choice">
              <h3>Connect to your wider platform</h3>
              <p>Bring SAP data together with Databricks, Microsoft Azure, Microsoft Fabric and Power BI.</p>
              <p className="best-when"><span>Best when</span> SAP is one of several major data sources.</p>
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
            label="SAP capabilities"
            items={sapTopics.map((t) => ({
              id: t.id,
              label: t.label,
              content: (
                <div className="step-panel">
                  <div>
                    <h3>{t.label}</h3>
                    <p>{t.desc}</p>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Platforms on both sides</h2>
            <p className="lead">Fluent in the SAP source and the platforms SAP data moves into.</p>
          </div>
          <ul className="chips chips-light">
            {[
              'SAP BW 7.5',
              'SAP BW/4HANA',
              'SAP Datasphere',
              'SAP Analytics Cloud',
              'SAP Business Data Cloud',
              'SAP Databricks',
              'Joule',
              'Joule Agents',
              'S/4HANA data',
              'Databricks',
              'Microsoft Fabric',
              'Power BI',
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <ul className="checklist on-dark">
                {[
                  'Landscape assessment',
                  'Target design',
                  'Migration wave plan',
                  'SAP Datasphere models and data products',
                  'SAP Analytics Cloud stories and planning models',
                  'Joule and AI readiness review',
                  'Handover documentation',
                ].map((d) => (
                  <li key={d}><span className="tick"><CheckIcon /></span><span>{d}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote on-dark">
                A clear modernization path, reporting and planning that keep running through the change, SAP data that works alongside the rest of your business data, and a sound foundation for Joule.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="sap" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A finance team on an aging SAP BW environment plans a phased move to SAP Datasphere. Existing reports keep running during the transition, planning moves into SAP Analytics Cloud once the new models are validated, and Joule is tested with the finance team before wider rollout.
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
                { q: 'Do we need to move off SAP BW right away?', a: 'Not necessarily. We help you weigh timing, risk and cost, and plan a phased path that suits your situation.' },
                { q: 'Can you help us get value from Joule?', a: 'Yes. Joule works best on clean, governed business data. We help you get those foundations right, identify where Joule and Joule Agents add value, and test them before rollout.' },
                { q: 'Can you combine SAP data with data from other systems?', a: 'Yes. Bringing SAP and non-SAP data together for reporting, analysis and AI is a core part of this work.' },
              ]}
            />
          </div>
          <p className="small-print mt">
            SAP, SAP Business Data Cloud, SAP Datasphere, SAP Analytics Cloud, SAP BW, SAP Databricks and Joule are trademarks or registered trademarks of SAP SE or its affiliates.
          </p>
        </div>
      </section>

      <CTATile
        heading="Planning your next step with SAP?"
        body="Tell us about your current landscape and what you’re trying to achieve. We’ll help you map a practical way forward."
        buttonLabel="Talk about your SAP landscape"
      />
    </>
  );
}

export function DatabricksPage() {
  return (
    <>
      <PageHero
        currentRoute="databricks"
        heroBg="#3D1A12"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Technology', href: '#technology' }]}
        title="Databricks, built on solid data engineering."
        lead="Databricks brings data engineering, analytics and AI onto one platform. Getting value from it depends on sound architecture, disciplined pipelines and governance from the start. We bring strong data engineering and SAP data experience to Databricks, and we keep learning its newest capabilities as they are released."
        actions={
          <a className="btn btn-sand" href="#contact">
            Discuss your Databricks project <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/data-engineering.jpg"
            alt="Databricks lakehouse and governed data pipelines"
          />
        }
      />

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Common challenges</h2>
          </div>
          <div className="grid grid-2 mt">
            {[
              'A Databricks workspace exists, but data is still scattered and ungoverned.',
              'Pipelines are hard to maintain and costs are climbing.',
              'Business users want answers in plain language, but the data is not ready for it.',
              'SAP data is hard to bring into Databricks in a usable form.',
            ].map((p) => (
              <div key={p} className="problem">
                <span className="icon-chip alert-chip"><Icon name="alert" size={20} /></span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Plain-language answers on governed data.</h2>
              </div>
              <p className="lead">
                Genie lets business users ask questions of their data in plain language and get answers with charts. The quality of those answers depends on well-curated tables, clear business definitions and good instructions.
              </p>
              <p className="lead">
                We set up Genie on governed data, test it against real business questions and refine it before it reaches your users.
              </p>
            </div>
            <div className="chat">
              <div className="chat-head">
                <span className="chat-badge">Genie</span>
                <span className="viz-note">Illustrative example</span>
              </div>
              <div className="bubble q">Which regions grew fastest last quarter?</div>
              <div className="bubble a">
                <p>Based on the curated sales tables, two regions grew faster than the rest. Here is the comparison.</p>
                <div className="mini-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What we do on Databricks</h2>
          </div>
          <div className="wgrid">
            {[
              { title: 'Lakehouse architecture', desc: 'workspace setup, layered data design and Delta Lake' },
              { title: 'Pipelines', desc: 'ingestion, transformation and orchestration with Lakeflow and Databricks jobs' },
              { title: 'Governance', desc: 'Unity Catalog for access control, lineage and data sharing' },
              { title: 'Analytics', desc: 'Databricks SQL, AI/BI dashboards and Genie for business users' },
              { title: 'AI and machine learning', desc: 'model development, serving and AI agent use cases on governed data' },
              { title: 'SAP data in Databricks', desc: 'SAP Databricks within SAP Business Data Cloud, and integration with other SAP sources' },
              { title: 'Migration and optimization', desc: 'moving workloads from legacy warehouses, and tuning performance and cost' },
            ].map((w) => (
              <div key={w.title} className="wcard">
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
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
              'Platform and architecture design',
              'Production pipelines with documented logic',
              'Unity Catalog governance model',
              'AI/BI dashboards and Genie setup',
              'Cost and performance review',
              'Documentation and handover',
            ].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="lead mt">
            One governed platform for engineering, analytics and AI, faster answers for business users, and costs you can see and control.
          </p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="databricks" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A manufacturer brings sales data from SAP and its CRM into a governed Databricks lakehouse. A Genie space set up on curated sales tables lets regional managers ask questions in plain language, with answers checked against agreed definitions.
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
                { q: 'Are you a Databricks partner?', a: 'We list official partnerships only where they exist. Our Databricks work is based on our team’s hands-on skills and delivery experience.' },
                { q: 'Do we need Databricks if we already have SAP?', a: 'Not always. Many SAP customers use Databricks alongside SAP, including through SAP Business Data Cloud, for advanced analytics and AI across SAP and non-SAP data. We will help you decide whether it fits.' },
                { q: 'Can you take over an existing Databricks environment?', a: 'Yes. We start with a review of architecture, governance, reliability and cost, then agree priorities with you.' },
              ]}
            />
          </div>
          <p className="small-print mt center-text">
            Databricks, Delta Lake, Unity Catalog and Genie are trademarks of Databricks, Inc.
          </p>
        </div>
      </section>

      <CTATile
        heading="Planning a Databricks project?"
        body="Tell us where you are today, whether that’s a first workspace or a platform that needs fixing. We’ll suggest a practical next step."
        buttonLabel="Discuss your Databricks project"
      />
    </>
  );
}

export function AzureServicesPage() {
  return (
    <>
      <PageHero
        currentRoute="azure-services"
        heroBg="#0E2A47"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Technology', href: '#technology' }]}
        title="Data, integration and AI on Microsoft Azure."
        lead="Many organizations already run on Microsoft. We help you use Azure’s data, integration and AI services to build platforms that are secure, connected to your existing systems and ready to scale."
        actions={
          <a className="btn btn-sand" href="#contact">
            Talk about Azure <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/cloud-modernization.jpg"
            alt="Microsoft Azure cloud data and AI platform"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="pain-strip">
            <h2 className="h2">Common challenges</h2>
            <ul>
              <li>You have an Azure subscription, but most data still sits on-premise.</li>
              <li>Services were added one at a time, without an overall design.</li>
              <li>Cloud costs creep up and are hard to explain.</li>
              <li>Security and access rules differ from one service to the next.</li>
              <li>AI pilots are not grounded in your own business data.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">The Azure services we work with</h2>
          </div>
          <div className="catalog">
            {[
              { icon: 'flow', title: 'Integrate', desc: 'Azure Data Factory, Azure Logic Apps and Azure Event Hubs' },
              { icon: 'db', title: 'Store', desc: 'Azure Data Lake Storage, Azure SQL and Azure Synapse Analytics' },
              { icon: 'chart', title: 'Analyze', desc: 'Azure Databricks and Microsoft Fabric' },
              { icon: 'spark', title: 'AI', desc: 'Microsoft Foundry, including Azure OpenAI models, and Azure AI Search for assistants and agents grounded in your data' },
              { icon: 'shield', title: 'Govern', desc: 'Microsoft Purview, Microsoft Entra ID and role-based access' },
              { icon: 'target', title: 'Operate', desc: 'Azure Monitor, cost management and infrastructure as code' },
              { icon: 'cloud', title: 'Migrate', desc: 'moving on-premise databases, ETL and reporting to Azure, and connecting SAP systems to Azure' },
            ].map((row) => (
              <div key={row.title} className="cat-row">
                <span className="cat-ic"><Icon name={row.icon} /></span>
                <strong>{row.title}</strong>
                <span>{row.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Azure services or Microsoft Fabric?</h2>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col" />
                  <th scope="col">Microsoft Fabric</th>
                  <th scope="col">Azure services</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">What it is</th>
                  <td>A ready-made analytics platform</td>
                  <td>Building blocks for custom engineering</td>
                </tr>
                <tr>
                  <th scope="row">Gives you</th>
                  <td>Speed and simplicity</td>
                  <td>More control</td>
                </tr>
                <tr>
                  <th scope="row">Our view</th>
                  <td colSpan={2}>They often work together. We recommend the mix that fits your needs.</td>
                </tr>
              </tbody>
            </table>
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
                  'Azure data platform design',
                  'Landing zone and security setup for data services',
                  'Production pipelines and storage',
                  'AI proof of concept on your data',
                  'Cost and monitoring dashboards',
                  'Documentation and handover',
                ].map((d) => (
                  <li key={d}><span className="tick"><CheckIcon /></span><span>{d}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote on-dark">
                A connected, secure data platform on the cloud you already use, predictable costs, and AI that works with your own business data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ill-card">
            <div className="ill-media">
              <ScenarioIllustration kind="azure" />
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A services company moves its on-premise SQL Server reporting to Azure. Data Factory pipelines feed a data lake, Power BI reports run on the new platform, and an internal assistant built with Microsoft Foundry answers policy questions from approved documents.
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
                { q: 'Should we use Azure services or Microsoft Fabric?', a: 'They often work together. Fabric is a ready-made analytics platform, while Azure services give more control for custom engineering. We will recommend the mix that fits your needs.' },
                { q: 'Can you build AI assistants on our own data?', a: 'Yes. We start with a clear use case, prepare and secure the data, and build with Microsoft Foundry and Azure AI Search, testing accuracy before rollout.' },
                { q: 'Can you connect SAP to Azure?', a: 'Yes. Connecting SAP data with Azure and Microsoft Fabric is a common part of our work.' },
              ]}
            />
          </div>
          <p className="small-print mt">
            Microsoft, Azure, Microsoft Fabric, Power BI and related names are trademarks of the Microsoft group of companies.
          </p>
        </div>
      </section>

      <CTATile
        heading="Building on Azure?"
        body="Tell us what you’re running today and where you want to go. We’ll help you plan a secure, practical path."
        buttonLabel="Talk about Azure"
      />
    </>
  );
}

export function DataAnalyticsPage() {
  return (
    <>
      <PageHero
        currentRoute="data-analytics"
        heroBg="#1C3A2A"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Technology', href: '#technology' }]}
        title="Power BI and Microsoft Fabric, built on numbers people trust."
        lead="Power BI is where many teams see their data every day. We build reports, semantic models and data platforms in Power BI and Microsoft Fabric that are fast, consistent and easy to use, and we prepare them for Copilot and AI-assisted analysis."
        actions={
          <a className="btn btn-sand" href="#contact">
            Improve your reporting <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/analytics-bi.jpg"
            alt="Power BI and Microsoft Fabric semantic models and analytics"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Common challenges</h2>
          </div>
          <div className="grid grid-3 mt">
            {[
              'Dozens of Power BI reports show conflicting numbers.',
              'Reports are slow and refreshes fail.',
              'Workspaces have multiplied with no clear ownership.',
              'Licence and capacity costs are hard to control.',
              'Copilot gives unreliable answers because the data models are unclear.',
            ].map((p) => (
              <div key={p} className="problem">
                <span className="icon-chip alert-chip"><Icon name="alert" size={20} /></span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">What we do</h2>
          </div>
          <div className="wgrid">
            {[
              { title: 'Semantic models', desc: 'well-designed models and DAX measures with shared business definitions' },
              { title: 'Reports and dashboards', desc: 'executive and operational reporting designed around real decisions' },
              { title: 'Microsoft Fabric', desc: 'OneLake, lakehouse, warehouse and Data Factory pipelines' },
              { title: 'Copilot and AI', desc: 'preparing models so Copilot in Power BI and Fabric data agents give accurate answers' },
              { title: 'Governance', desc: 'workspace structure, deployment pipelines, row-level security and Microsoft Purview' },
              { title: 'Performance and cost', desc: 'report tuning, refresh optimization and capacity planning' },
              { title: 'Migration', desc: 'moving reports from legacy BI tools to Power BI' },
              { title: 'SAP and Databricks data', desc: 'connecting SAP and Databricks data to Power BI and Fabric' },
            ].map((w) => (
              <div key={w.title} className="wcard">
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">Copilot works best on clear models</h2>
                <p className="lead">
                  Copilot in Power BI and Fabric data agents answer from your semantic models. When definitions are clear and shared, the answers are too.
                </p>
              </div>
            </div>
            <div className="chat">
              <div className="chat-head">
                <span className="chat-badge">Copilot</span>
                <span className="viz-note">Illustrative example</span>
              </div>
              <div className="bubble q">What were sales by region this month?</div>
              <div className="bubble a">
                <p>Using the agreed Sales model, here are this month’s sales by region.</p>
                <div className="mini-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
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
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <DocStack
                items={[
                  'Metric catalog',
                  'Semantic models',
                  'Report and dashboard suite',
                  'Fabric data platform setup',
                  'Governance and deployment setup',
                  'User guides and training',
                ]}
              />
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">What changes for your business</h2>
              </div>
              <p className="big-quote">
                One set of trusted numbers, faster reports, controlled costs and AI-assisted analysis your teams can rely on.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="ill-card">
            <div className="ill-stat">
              <b>80+</b>
              <span>reports</span>
              <b>3</b>
              <span>shared models</span>
            </div>
            <div>
              <h3>What this can look like</h3>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p>
                A distributor with more than 80 Power BI reports consolidates them onto three shared semantic models in Microsoft Fabric. Reports load faster, figures match across departments, and Copilot answers sales questions using the agreed definitions.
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
                { q: 'Can you fix our existing Power BI environment?', a: 'Yes. We start with a review of models, reports, workspaces and capacity, then fix what matters most first.' },
                { q: 'Do we need Microsoft Fabric?', a: 'Not always. Many teams do well with Power BI alone. Fabric makes sense when you also need data engineering and storage in one place. We will help you decide.' },
                { q: 'Do you work with other BI tools?', a: 'Yes. We also work with SAP Analytics Cloud and Databricks AI/BI dashboards.' },
              ]}
            />
          </div>
          <p className="small-print mt">
            Microsoft, Power BI, Microsoft Fabric and Copilot are trademarks of the Microsoft group of companies.
          </p>
        </div>
      </section>

      <CTATile
        heading="Want Power BI reporting people rely on?"
        body="Tell us which reports cause the most friction today. We’ll suggest where to start."
        buttonLabel="Improve your reporting"
      />
    </>
  );
}

export function AiAgentsPage() {
  return (
    <>
      <PageHero
        currentRoute="ai-agents"
        heroBg="#22160F"
        crumbs={[{ label: 'Home', href: '#home' }, { label: 'Technology', href: '#technology' }]}
        title="AI assistants and agents that work with your business data."
        lead="AI is moving from answering questions to getting work done. We help you design, build and govern AI assistants and agents that work with your own data and systems across SAP, Databricks and Microsoft, starting with use cases where the value is clear."
        actions={
          <a className="btn btn-sand" href="#contact">
            Explore AI and agents <ArrowRight />
          </a>
        }
        visual={
          <HeroMedia
            src="images/ai-ml.jpg"
            alt="Enterprise AI assistants and agents with guardrails"
          />
        }
      />

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head center">
            <h2 className="h2">Assistant or agent?</h2>
          </div>
          <div className="vs">
            <div className="vs-col">
              <span className="vs-k">AI assistant</span>
              <h3>Answers questions</h3>
              <p>Finds and explains information from your approved documents and business data.</p>
            </div>
            <div className="vs-mid" aria-hidden="true">vs</div>
            <div className="vs-col hot">
              <span className="vs-k">AI agent</span>
              <h3>Takes steps for you</h3>
              <p>
                Looks up records, drafts documents or starts a workflow, within the permissions and approval steps we design in from the start.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="pain-strip">
            <h2 className="h2">What gets in the way</h2>
            <ul>
              <li>Plenty of AI pilots, but very few in production.</li>
              <li>Agents built on different platforms that don’t work together.</li>
              <li>Concerns about security, access and what an agent is allowed to do.</li>
              <li>Answers that sound confident but aren’t grounded in business data.</li>
              <li>No clear way to measure whether AI is actually helping.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container">
          <div className="sec-head">
            <h2 className="h2">Agents across your platforms</h2>
            <p className="lead">
              Most organizations will use AI from more than one platform. We work across the main ones and help them work together.
            </p>
          </div>
          <div className="grid grid-4 mt">
            {[
              { icon: 'layers', title: 'SAP', desc: 'Joule, Joule Agents and custom agents built with Joule Studio on SAP Business Technology Platform.' },
              { icon: 'compass', title: 'Databricks', desc: 'Genie for plain-language analytics, and AI agents built and evaluated on governed data.' },
              { icon: 'cloud', title: 'Microsoft', desc: 'Agents built with Microsoft Foundry and Copilot Studio, Copilot in Power BI and Fabric data agents.' },
              { icon: 'link', title: 'Connecting agents', desc: 'Multi-agent workflows that let agents on different platforms share context and hand off tasks, using open standards such as Model Context Protocol (MCP) and Agent2Agent (A2A).' },
            ].map((c) => (
              <div key={c.title} className="card card-dark">
                <span className="icon-chip chip-amber"><Icon name={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="sec-head center">
            <h2 className="h2">Guardrails, designed in from the start</h2>
            <p className="lead">
              AI that does useful work with your data, under clear controls, measured against real business results rather than demos.
            </p>
          </div>
          <div className="guards">
            <div className="guard">
              <span className="icon-chip"><Icon name="shield" /></span>
              <h3>Least access</h3>
              <p>Each agent gets only the access it needs.</p>
            </div>
            <div className="guard">
              <span className="icon-chip"><Icon name="users" /></span>
              <h3>Human approval</h3>
              <p>Sensitive actions require a person to approve.</p>
            </div>
            <div className="guard">
              <span className="icon-chip"><Icon name="target" /></span>
              <h3>Full audit trail</h3>
              <p>Every action is logged so you can review it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">What we do</h2>
              </div>
              <ul className="checklist">
                {[
                  'AI and agent use-case discovery and prioritization',
                  'AI readiness reviews covering data, governance, security and skills',
                  'Assistants that answer from your approved documents and business data',
                  'Agent design and build: the tools an agent can use, its permissions and human approval steps',
                  'Multi-agent orchestration across SAP, Databricks and Microsoft platforms',
                  'Testing and evaluation for accuracy, safety and cost',
                  'Guardrails and governance: access control, audit logs and human review',
                  'Monitoring and improvement after launch',
                ].map((item) => (
                  <li key={item}><span className="tick"><CheckIcon /></span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="sec-head">
                <h2 className="h2">Typical deliverables</h2>
              </div>
              <DocStack
                items={[
                  'Use-case shortlist with business case',
                  'AI readiness assessment',
                  'Working assistant or agent prototype',
                  'Evaluation results',
                  'Guardrails and access model',
                  'Production rollout plan',
                  'Documentation and handover',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-teal">
        <div className="container">
          <div className="two-col">
            <div>
              <div className="sec-head">
                <h2 className="h2">An agent at work in finance</h2>
              </div>
              <span className="ex-label">Illustrative scenario, not a client project</span>
              <p className="lead">
                A finance team uses an agent that checks invoice exceptions against SAP data, drafts a summary for review and routes each case to the right approver. Nothing is posted without human approval, and every action is logged.
              </p>
              <div className="ill-media ill-media-wide">
                <ScenarioIllustration kind="agent" />
              </div>
            </div>
            <ol className="agent-flow">
              {[
                'Checks invoice exceptions against SAP data',
                'Drafts a summary for review',
                'Routes each case to the right approver',
                'A person approves',
                'Every action is logged',
              ].map((step, i) => (
                <li key={step}>
                  <span className="fl-n">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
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
                { q: 'What’s the difference between an AI assistant and an agent?', a: 'An assistant answers questions. An agent can also take steps on your behalf, such as looking up records, drafting documents or starting a workflow. Agents need clear permissions and approval steps, which we design in from the start.' },
                { q: 'How do you keep agents safe?', a: 'Each agent gets only the access it needs, sensitive actions require human approval, and every action is logged so you can review it.' },
                { q: 'Which platform should we build agents on?', a: 'Usually the one where your data and users already are. We’ll help you decide, and connect agents across platforms where that makes sense.' },
              ]}
            />
          </div>
          <p className="small-print mt center-text">
            Product names mentioned on this page are trademarks of their respective owners.
          </p>
        </div>
      </section>

      <CTATile
        heading="Have a task an agent could take on?"
        body="Tell us about a process that’s slow, repetitive or manual. We’ll help you judge whether an AI assistant or agent is a good fit, and what a safe first step looks like."
        buttonLabel="Explore AI and agents"
      />
    </>
  );
}
