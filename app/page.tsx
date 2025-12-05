import type { ReactNode } from "react";
import Link from "next/link";

type IconRenderer = (className?: string) => ReactNode;

type Feature = {
  title: string;
  description: string;
  icon: IconRenderer;
  highlight?: string;
};

type Metric = {
  label: string;
  value: string;
  sublabel: string;
};

type Plan = {
  name: string;
  price: string;
  description: string;
  cta: string;
  highlight?: string;
  perks: string[];
};

type Faq = {
  question: string;
  answer: string;
};

const navigation = [
  { name: "Product", href: "#product" },
  { name: "Platform", href: "#platform" },
  { name: "Customers", href: "#customers" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

const features: Feature[] = [
  {
    title: "Customer command center",
    description:
      "Unify product events, CRM data, and support signals into a live timeline for every account without waking up your data team.",
    icon: (className = "") => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v3m0 12v3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12M3 12h3m12 0h3m-2.64-6.36-2.12 2.12M7.76 16.88l-2.12 2.12M9.75 9.75a3 3 0 1 1 4.5 4.5 3 3 0 0 1-4.5-4.5Z"
        />
      </svg>
    ),
    highlight: "Real-time",
  },
  {
    title: "Adaptive onboarding journeys",
    description:
      "Launch personalized onboarding flows that respond to live product usage, always nudging accounts to the next milestone.",
    icon: (className = "") => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 7h6m0 0V3m0 4L4 17h6m4-6h6m0 0V3m0 8-6 8h6"
        />
      </svg>
    ),
    highlight: "AI powered",
  },
  {
    title: "Predictive health scoring",
    description:
      "Stack-ranked account health, churn risk, and expansion potential generated from the signals that matter for your business.",
    icon: (className = "") => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 19h16M5 13l4-4 4 4 6-6M5 5h2m10 0h2"
        />
      </svg>
    ),
  },
];

const metrics: Metric[] = [
  { label: "Average go-live time", value: "9 days", sublabel: "from kickoff to value" },
  { label: "Activation lift", value: "3.4×", sublabel: "higher milestone completion" },
  { label: "Expansion revenue", value: "+41%", sublabel: "per cohort within 6 months" },
  { label: "Customer satisfaction", value: "97%", sublabel: "NPS across our customers" },
];

const plans: Plan[] = [
  {
    name: "Launch",
    price: "$249",
    description: "Everything you need to activate early customers and prove product-market fit.",
    cta: "Start free trial",
    perks: [
      "Up to 5 team seats",
      "Event ingestion up to 50k MAU",
      "Segment & HubSpot integrations",
      "Playbook & journey builder",
    ],
  },
  {
    name: "Scale",
    price: "$649",
    description: "Advanced automation, success workflows, and deeper analytics for growing teams.",
    cta: "Book a demo",
    highlight: "Most popular",
    perks: [
      "Unlimited team seats",
      "Behavioral scoring models",
      "Salesforce bi-directional sync",
      "Customer workspace branding",
      "Lifecycle reporting suite",
    ],
  },
  {
    name: "Enterprise",
    price: "Talk to us",
    description: "Custom data residency, security reviews, and white-glove onboarding.",
    cta: "Contact sales",
    perks: [
      "Dedicated success architect",
      "SOC 2 Type II & SSO included",
      "Self-hosted data warehouse sync",
      "Annual roadmap workshops",
    ],
  },
];

const faqs: Faq[] = [
  {
    question: "How long does implementation take?",
    answer:
      "Most teams connect data sources and ship their first live journey in under two weeks with guidance from our onboarding specialists.",
  },
  {
    question: "Do you integrate with our existing stack?",
    answer:
      "NovaLaunch connects natively with Segment, Snowflake, HubSpot, Salesforce, Zendesk, and over 40 other tools via our open integrations marketplace.",
  },
  {
    question: "Can I try NovaLaunch before committing?",
    answer:
      "Yes—every plan includes a 30-day free trial with full access to the platform and dedicated onboarding support.",
  },
  {
    question: "Is my customer data secure?",
    answer:
      "We are SOC 2 Type II compliant, offer SSO with SAML, encrypt data at rest and in transit, and provide audit logs for every action performed.",
  },
];

const QuoteIcon: IconRenderer = (className = "") => (
  <svg className={className} viewBox="0 0 32 32" fill="currentColor">
    <path d="M9.6 7.2C6 7.2 3.2 10 3.2 13.6c0 3.2 2.4 5.6 5.6 5.6.4 0 .8 0 1.2-.4-.8 2.8-2.8 4.8-5.6 5.6l1.6 2.8c5.6-1.6 9.2-6.8 9.2-12.4 0-4.8-3.6-8-6.8-8zm13.6 0c-3.6 0-6.4 2.8-6.4 6.4 0 3.2 2.4 5.6 5.6 5.6.4 0 .8 0 1.2-.4-.8 2.8-2.8 4.8-5.6 5.6l1.6 2.8c5.6-1.6 9.2-6.8 9.2-12.4 0-4.8-3.6-8-6.8-8z" />
  </svg>
);

const SectionTitle = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) => (
  <div className="max-w-2xl">
    {eyebrow ? (
      <span className="inline-flex items-center rounded-full border border-slate-800 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-sky-300/80">
        {eyebrow}
      </span>
    ) : null}
    <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
      {title}
    </h2>
    {description ? (
      <p className="mt-4 text-lg text-slate-300/90">{description}</p>
    ) : null}
  </div>
);

export default function Home() {
  return (
    <div className="relative isolate">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden">
        <div className="mx-auto h-[500px] w-[900px] rounded-full bg-sky-500/40 blur-[150px]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="#" className="flex items-center gap-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 shadow-lg shadow-sky-500/30">
              <span className="text-lg font-semibold text-white">N</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">
              NovaLaunch
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition-colors hover:text-sky-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="#pricing"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/80 hover:text-white"
            >
              View pricing
            </Link>
            <Link
              href="#demo"
              className="rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:shadow-sky-400/40"
            >
              Book demo
            </Link>
          </div>
          <div className="flex lg:hidden">
            <Link
              href="#demo"
              className="rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              Book demo
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-32 px-6 pb-32 pt-16 sm:pt-24 lg:gap-40 lg:px-8">
        <section
          id="hero"
          className="relative grid gap-16 lg:grid-cols-[1.1fr,0.9fr] lg:items-center"
        >
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-sky-300/80">
              Product launches the right way
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Launch faster with a customer operating system that adapts as you
              grow.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300/90 sm:text-xl">
              NovaLaunch orchestrates product signals, revenue workflows, and
              success playbooks so every customer hits value on day one.
              Automate onboarding, forecast health, and unlock expansion without
              writing a single line of code.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#demo"
                className="flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/30 transition hover:shadow-sky-400/40"
              >
                Book a live demo
              </Link>
              <Link
                href="#product"
                className="flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/70 hover:text-white"
              >
                Explore the product
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200/80">
                  Trusted by
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300/80">
                  <span className="rounded-full border border-white/10 px-3 py-1">
                    AtlasCloud
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1">
                    Prism Labs
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1">
                    VentraOps
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200/80">
                  Team visibility
                </p>
                <p className="mt-4 text-3xl font-semibold text-white">360°</p>
                <p className="mt-2 text-sm text-slate-300/80">
                  Shared account workspace for product, success, and revenue
                  teams.
                </p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200/80">
                  Time to onboard
                </p>
                <p className="mt-4 text-3xl font-semibold text-white">↓ 68%</p>
                <p className="mt-2 text-sm text-slate-300/80">
                  Replace manual spreadsheets with automated onboarding journeys.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-12 top-6 -z-10 h-[480px] rounded-full bg-gradient-to-br from-sky-300/40 via-blue-500/20 to-indigo-500/40 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-sky-900/40">
              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-900/60 px-5 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-200/90">
                    Live cohort
                  </p>
                  <p className="mt-1 text-sm text-slate-200/90">Product qualified leads</p>
                </div>
                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
                  Updated now
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                {[
                  { company: "Northwind", score: 94 },
                  { company: "Hyperstack", score: 91 },
                  { company: "Kinetic", score: 96 },
                  { company: "BeaconHR", score: 92 },
                ].map(({ company, score }) => (
                  <div
                    key={company}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{company}</p>
                      <p className="text-xs text-slate-400">
                        Milestone reached · Onboarding journey #3
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-sky-200">Health score</p>
                      <p className="text-2xl font-semibold text-white">
                        {score}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-sky-500/10 bg-gradient-to-r from-sky-500/15 via-blue-500/10 to-indigo-500/15 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-200/80">
                    Automation pulse
                  </p>
                  <p className="mt-1 text-sm text-slate-200/90">Journey milestones hit</p>
                </div>
                <p className="text-3xl font-semibold text-white">92%</p>
              </div>
            </div>
          </div>
        </section>

        <section id="product" className="space-y-16">
          <SectionTitle
            eyebrow="Platform"
            title="A single command center for customer activation and growth."
            description="Give every team the context they need, automate the manual work,
            and surface the right signal at exactly the right time."
          />
          <div className="grid gap-8 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-sky-400/50 hover:bg-slate-900/40"
              >
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/0 via-white/5 to-sky-500/10 opacity-0 transition group-hover:opacity-100" />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-200">
                  {feature.icon("h-6 w-6")}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  {feature.highlight ? (
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
                      {feature.highlight}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300/90">
                  {feature.description}
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-sky-200 transition group-hover:text-sky-100">
                  Learn more
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 3.5 11 8l-6.5 4.5" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="platform"
          className="relative overflow-hidden rounded-[40px] border border-sky-500/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 p-12 shadow-[0_40px_120px_-50px_rgba(56,189,248,0.35)]"
        >
          <div className="absolute -right-20 bottom-[-120px] h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
          <SectionTitle
            eyebrow="Workflow intelligence"
            title="AI copilots that automate the playbooks your team runs every day."
            description="Prompt NovaLaunch with the outcome you want and let adaptive copilots design milestones, monitor signals, and keep every customer on track."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
            <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/80">
                Copilot in action
              </p>
              <div className="mt-6 space-y-5">
                {[
                  {
                    title: "Define the outcome",
                    body: "Guide Copilot with objectives like “activate 80% of trials within 7 days” and get stage-by-stage plans instantly.",
                  },
                  {
                    title: "Automate the signals",
                    body: "Copilot maps product usage events, CRM fields, and support signals into an intelligent health model matched to your product.",
                  },
                  {
                    title: "Launch confidently",
                    body: "Preview every automation, simulate expected impact, and ship journeys with built-in guardrails and version control.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="relative rounded-2xl border border-white/5 bg-white/5 p-6"
                  >
                    <div className="absolute -left-12 top-6 hidden h-20 w-20 rounded-full bg-sky-500/20 blur-2xl lg:block" />
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm text-slate-300/90">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 text-sm">
              <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/80">
                  Signals aggregated
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-4xl font-semibold text-white">12k</p>
                    <p className="text-xs text-slate-400">Events auto-tagged daily</p>
                  </div>
                  <div className="flex h-16 w-40 items-end gap-1">
                    {[48, 72, 62, 94, 88, 120, 90, 110].map((height, index) => (
                      <div
                        key={index}
                        className="w-3 rounded-full bg-gradient-to-b from-sky-400/80 via-blue-500/60 to-indigo-500/80"
                        style={{ height: `${height}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 rounded-3xl border border-white/5 bg-white/5 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/80">
                    Alert thresholds
                  </p>
                  <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-100">
                    Adaptive
                  </span>
                </div>
                <div className="grid gap-4">
                  {[
                    "SQL adoption falls below 3 weekly active users",
                    "Success call overdue by 5 days",
                    "Expansion signal detected from product usage",
                  ].map((alert) => (
                    <div
                      key={alert}
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-200"
                    >
                      {alert}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  Copilot recalibrates alert thresholds weekly based on conversion data.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="customers"
          className="rounded-[40px] border border-white/5 bg-white/5 p-12 shadow-[0_30px_120px_-60px_rgba(148,163,184,0.45)]"
        >
          <SectionTitle
            eyebrow="Customer stories"
            title="Revenue leaders trust NovaLaunch to accelerate activation and expansion."
            description="We partner with fast-growing teams across SaaS, fintech, and AI infrastructure to deliver shared customer intelligence."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              {
                quote:
                  "NovaLaunch helped us operationalize onboarding across product and success in weeks. Activation skyrocketed without hiring more CSMs.",
                name: "Maya Chen",
                title: "VP Customer Success · Prism Labs",
              },
              {
                quote:
                  "The predictive health scoring is eerily accurate. Revenue teams now have a prioritized view of upgrades and risks every morning.",
                name: "Leonard Price",
                title: "Chief Revenue Officer · Hyperstack",
              },
              {
                quote:
                  "Our data lives everywhere. NovaLaunch connects it instantly and generates recommended journeys that feel bespoke to every customer.",
                name: "Elena Moretti",
                title: "Head of Product Ops · HelixOS",
              },
            ].map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="relative flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-slate-950/60 p-8"
              >
                <div className="absolute -top-10 left-8 rounded-full bg-sky-500/20 p-3 text-sky-200">
                  {QuoteIcon("h-8 w-8")}
                </div>
                <p className="text-base text-slate-200">{testimonial.quote}</p>
                <footer className="mt-auto">
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-slate-400">{testimonial.title}</p>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-12 grid gap-6 rounded-3xl border border-white/5 bg-slate-950/70 p-8 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/70">
                  {metric.label}
                </p>
                <p className="text-3xl font-semibold text-white">{metric.value}</p>
                <p className="text-sm text-slate-400">{metric.sublabel}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="space-y-16">
          <SectionTitle
            eyebrow="Pricing"
            title="Flexible plans that grow with you."
            description="Simple plans with generous usage limits and transparent pricing. Switch plans or cancel any time."
          />
          <div className="grid gap-10 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 ${
                  plan.highlight
                    ? "shadow-[0_35px_120px_-60px_rgba(56,189,248,0.55)] border-sky-400/40 bg-gradient-to-br from-sky-500/15 via-blue-500/10 to-indigo-500/10"
                    : ""
                }`}
              >
                {plan.highlight ? (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950 shadow-lg shadow-sky-500/40">
                    {plan.highlight}
                  </span>
                ) : null}
                <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-5 text-4xl font-semibold text-white">{plan.price}</p>
                <p className="mt-3 text-sm text-slate-300/90">{plan.description}</p>
                <Link
                  href="#demo"
                  className="mt-8 flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/70 hover:text-white"
                >
                  {plan.cta}
                </Link>
                <ul className="mt-8 space-y-3 text-sm text-slate-300/90">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="rounded-[40px] border border-white/5 bg-white/5 p-12 shadow-[0_30px_120px_-60px_rgba(148,163,184,0.35)]"
        >
          <SectionTitle
            eyebrow="Support"
            title="Frequently asked questions"
            description="Everything you need to know about the product, billing, and security. Can’t find what you’re looking for? Reach out to our team."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-3xl border border-white/10 bg-slate-950/60 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-sm text-slate-300/90">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="demo"
          className="rounded-[40px] border border-sky-500/20 bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-indigo-500/20 p-12 text-center shadow-[0_35px_140px_-70px_rgba(56,189,248,0.55)]"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to orchestrate every customer journey from one place?
          </h2>
          <p className="mt-4 text-lg text-slate-100/80">
            Get a guided tour of NovaLaunch and a tailored plan to transform onboarding
            and expansion within weeks.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="https://cal.com"
              className="flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/40 transition hover:scale-[1.01]"
            >
              Schedule a demo
            </Link>
            <Link
              href="mailto:hello@novalaunch.com"
              className="flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-transparent hover:bg-slate-950/40"
            >
              Talk to sales
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500">
              <span className="text-lg font-semibold text-white">N</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">NovaLaunch</p>
              <p className="text-xs text-slate-400">
                Customer operating system for modern product teams.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400">
            <Link href="#product" className="transition hover:text-sky-200">
              Product
            </Link>
            <Link href="#pricing" className="transition hover:text-sky-200">
              Pricing
            </Link>
            <Link href="#faq" className="transition hover:text-sky-200">
              FAQ
            </Link>
            <Link href="mailto:support@novalaunch.com" className="transition hover:text-sky-200">
              support@novalaunch.com
            </Link>
            <span className="text-slate-500">© {new Date().getFullYear()} NovaLaunch</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
