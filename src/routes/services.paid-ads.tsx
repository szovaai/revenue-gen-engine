import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/services/paid-ads")({
  head: () => ({
    meta: [
      { title: "Paid Ads — ClickAdMedia" },
      {
        name: "description",
        content:
          "ClickAdMedia ad management for contractors: $299 CAD/month with ad copy, visuals for approval, and split testing included. Ad spend is separate.",
      },
      { property: "og:title", content: "Paid Ads — ClickAdMedia" },
      { property: "og:description", content: "We create your ads and test what works. Ad creative production and split testing included in $299 CAD/month management. Ad spend separate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaidAdsPage,
});

function PaidAdsPage() {
  const platforms = [
    {
      name: "Google Search Ads",
      best: 'High-intent searches: "emergency plumber near me"',
    },
    {
      name: "Google Local Service Ads",
      best: "Verified badge, pay per lead",
    },
    {
      name: "Facebook / Instagram",
      best: "Before/after photos, brand awareness, retargeting",
    },
  ];

  const features = [
    { name: "Landing page design", why: "Converts clicks to calls (not just your homepage)" },
    { name: "Call tracking", why: "Know which ad drove which call" },
    { name: "Daily optimization", why: "We adjust bids, keywords, audiences weekly" },
    { name: "Monthly reporting", why: "See exactly what you spent and what you earned" },
    { name: "Budget flexibility", why: "Start at $500/month ad spend, scale as you grow" },
  ];

  return (
    <>
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-[1280px] mx-auto">
          <span className="section-label">Paid Ads for Contractors</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] mb-4 max-w-[800px]">
            Ads Built to Generate <span className="text-gradient">Contractor Inquiries</span>
          </h1>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-[550px] mb-6">
            Reach local homeowners looking for your trade. ClickAdMedia creates your ads,
            manages your campaigns, and tests variations so you can focus on the job.
          </p>
          <Link to="/book-a-call" className="btn-primary">
            Get a Free Ad Strategy Call
          </Link>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">Platforms We Manage</h2>
          <div className="space-y-3">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="glass-card p-5 flex flex-col sm:flex-row sm:items-center gap-3"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-[15px] mb-0.5">{p.name}</h4>
                  <p className="text-sm text-[rgba(255,255,255,0.5)]">{p.best}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card p-6 md:p-8 mt-5">
            <p className="text-lg font-bold mb-3">AI-Assisted Ad Management: $299 CAD/month plus ad spend.</p>
            <span className="section-label">Included in Your Management Fee</span>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">We create your ads and test what works.</h2>
            <p className="text-[rgba(255,255,255,0.7)] mb-6">
              Done-for-you ad creative production and split testing are included. ClickAdMedia writes
              your ad copy and creates visuals for your approval, built around your trade, services,
              and the homeowners you want to reach.
            </p>
            <ol className="grid md:grid-cols-3 gap-5">
              <li>
                <h3 className="font-semibold mb-2">Create for your approval</h3>
                <p className="text-sm text-[rgba(255,255,255,0.65)]">We write ad copy and create visuals for you to review and approve before they run.</p>
              </li>
              <li>
                <h3 className="font-semibold mb-2">Test variations against each other</h3>
                <p className="text-sm text-[rgba(255,255,255,0.65)]">We split test ad variations and compare cost per qualified inquiry where tracked—not just clicks.</p>
              </li>
              <li>
                <h3 className="font-semibold mb-2">Build on the strongest performer</h3>
                <p className="text-sm text-[rgba(255,255,255,0.65)]">We use the strongest performer as the benchmark for the next test, so each comparison builds on what we learn.</p>
              </li>
            </ol>
            <p className="mt-6 text-sm text-[rgba(255,255,255,0.7)]">
              <strong className="text-white">Creative work is included. Ad spend is separate.</strong> You pay ad spend directly to the ad platform; it is not included in the $299 CAD/month management fee.{" "}
              <Link to="/pricing" className="underline">See pricing →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">What You Get</h2>
          <div className="space-y-3">
            {features.map((f) => (
              <div key={f.name} className="glass-card p-5 flex items-center gap-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
                  <path
                    d="M4 10L8 14L16 6"
                    stroke="#007bff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <div className="font-semibold text-[15px]">{f.name}</div>
                  <div className="text-xs text-[rgba(255,255,255,0.5)]">{f.why}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-[700px] mx-auto glass-card p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">The Math</h3>
          <div className="text-4xl font-extrabold text-gradient mb-2">
            $40 Per Click. $800 Per Job.
          </div>
          <p className="text-[rgba(255,255,255,0.6)]">
            One roofing job pays for 20 clicks. One plumbing emergency covers a month of ads. The
            numbers work — if the site converts.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">Pricing</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-1">Essentials</h3>
              <div className="text-3xl font-extrabold text-gradient mb-3">
                Quoted<span className="text-base font-normal text-[rgba(255,255,255,0.4)]"> by scope</span>
              </div>
              <ul className="space-y-2 text-sm text-[rgba(255,255,255,0.7)]">
                <li>Google Ads only</li>
                <li>1 landing page</li>
                <li>Monthly report</li>
              </ul>
            </div>
            <div className="glass-card p-6" style={{ border: "1px solid rgba(0,123,255,0.3)" }}>
              <h3 className="text-lg font-bold mb-1">Advanced</h3>
              <div className="text-3xl font-extrabold text-gradient mb-3">
                Quoted<span className="text-base font-normal text-[rgba(255,255,255,0.4)]"> by scope</span>
              </div>
              <ul className="space-y-2 text-sm text-[rgba(255,255,255,0.7)]">
                <li>Google + Facebook + LSA</li>
                <li>3 landing pages</li>
                <li>Weekly optimization</li>
                <li>Dedicated manager</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-[rgba(255,255,255,0.4)] mt-4 text-center">
            Ad spend is separate — you pay Google/Facebook directly. We manage it.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-[700px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">FAQ</h2>
          <div className="space-y-3">
            {[
              {
                q: "How much do I need to spend on ads?",
                a: "Start at $500/month. We recommend $1,000–$2,000 for competitive markets.",
              },
              {
                q: "How fast until I see results?",
                a: "Google Ads: 24–48 hours. Facebook: 1–2 weeks for optimization.",
              },
              {
                q: "Do I need a website first?",
                a: "Yes — and we'll build it. Pair it with our Professional Website, with a free preview first.",
              },
            ].map((f) => (
              <div key={f.q} className="glass-card p-5">
                <h4 className="font-semibold mb-1">{f.q}</h4>
                <p className="text-sm text-[rgba(255,255,255,0.55)]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 px-6">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #007bff, #00c6ff, transparent)",
          }}
        />
        <div className="max-w-[600px] mx-auto text-center">
          <Link
            to="/book-a-call"
            className="btn-primary text-lg px-10 py-4 inline-block"
            style={{ boxShadow: "var(--cam-glow)" }}
          >
            Get a Free Ad Strategy Call →
          </Link>
          <p className="text-sm text-[rgba(255,255,255,0.4)] mt-4">Or call (555) 123-4567</p>
        </div>
      </section>
    </>
  );
}
