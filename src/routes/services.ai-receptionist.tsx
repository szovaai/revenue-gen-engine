import { createFileRoute, Link } from "@tanstack/react-router";
import { RINGBOSS_PLANS, formatPlanPrice, planCadenceLabel } from "@/lib/public-pricing";
import heroImg from "@/assets/ai-receptionist-hero.jpg";

export const Route = createFileRoute("/services/ai-receptionist")({
  head: () => ({
    meta: [
      { title: "RingBoss AI Receptionist — Starter & Pro | ClickAdMedia" },
      {
        name: "description",
        content:
          "RingBoss AI receptionist for trades: Starter $39 USD/month or Pro $99 USD/month. Explore call handling and request the right plan for your business.",
      },
      { property: "og:title", content: "RingBoss AI Receptionist — Starter & Pro | ClickAdMedia" },
      {
        property: "og:description",
        content: "RingBoss Starter $39 USD/month and Pro $99 USD/month for trades and local service businesses. Get started with a service-specific inquiry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AiReceptionistPage,
});

const muted = "text-[rgba(255,255,255,0.65)]";

const capabilities = [
  ["Answer Incoming Calls", "Give callers a professional, consistent first point of contact."],
  ["Capture New Leads", "Collect caller names, phone numbers, service addresses, and details about the job."],
  ["Understand What Customers Need", "Ask relevant questions so you have useful information before returning a call."],
  ["Handle After-Hours Inquiries", "Give callers a way to reach your business when you're unavailable, subject to your selected configuration."],
  ["Route Urgent Calls", "Configure escalation rules for emergencies and other calls that need your attention."],
  ["Support Appointment Booking", "Where supported by the selected software and connected calendar, help callers book available appointments."],
  ["Keep You Informed", "Receive lead information and call summaries through the available notification options."],
];

const steps = [
  ["Tell Us About Your Business", "We learn about your services, service area, hours, common customer questions, and how you want calls handled."],
  ["Confirm Your RingBoss Plan", "We discuss Starter and Pro, your call-handling needs, and the features and integrations supported by your selected plan."],
  ["Review Your Call Flow", "Confirm the greeting, caller information, and escalation process supported by your plan before activating it."],
  ["Start Handling Calls", "Once your selected plan is activated, use the agreed phone configuration and supported tools to review incoming inquiries."],
];

const audiences = [
  "Plumbers and drain services",
  "Electricians",
  "HVAC and heating companies",
  "Roofing contractors",
  "Renovation and remodeling companies",
  "General contractors",
  "Landscaping and other home service businesses",
];

const faqs = [
  ["Does the AI replace my existing business phone number?", "Not necessarily. The setup depends on your current phone provider and the selected software. Options may include call forwarding or another supported phone configuration. We'll explain the options before implementation."],
  ["Can it answer calls when I'm working?", "Yes, when configured and activated for the relevant incoming calls. We can discuss whether it should handle all calls, calls you miss, or calls outside your business hours."],
  ["Can it book appointments?", "Appointment booking depends on the software and calendar integrations available. We'll confirm whether your preferred workflow is supported before promising this feature."],
  ["What happens if someone has an emergency?", "We configure an agreed escalation process where supported. For example, urgent calls may be routed to a designated number or handled according to your emergency instructions. The AI should not be relied on as an emergency response service."],
  ["Do I need technical experience?", "Start with a conversation about your business and call-handling needs. We'll explain the supported configuration and what getting started involves."],
  ["How much do RingBoss plans cost?", "RingBoss Starter is $39 USD/month and RingBoss Pro is $99 USD/month. Starter: An AI receptionist so calls get answered. Pro: For busier phones and growing teams. Both prices are in US dollars."],
  ["How do I get started?", "Choose Starter or Pro below to open our contact form with that RingBoss service already selected. This page does not take payment. We'll confirm plan features, limits, integrations, and any applicable charges before you proceed."],
  ["What are the cancellation terms?", "We'll confirm the applicable RingBoss billing and cancellation terms before you subscribe. Sending a contact request does not start a subscription."],
  ["Will it guarantee more customers?", "No service can guarantee that callers will become paying customers. The purpose is to improve call handling and make it easier to capture and follow up on inquiries."],
];

function Check() {
  return <span className="text-gradient font-bold shrink-0">✓</span>;
}

function AiReceptionistPage() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-16 px-6">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="section-label">RingBoss AI Receptionist for Trades</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] mb-6 leading-[1.05]">
              You're Great at Your Job.{" "}
              <span className="text-gradient">But Who Answers Your Phone?</span>
            </h1>
            <p className={`text-lg mb-3 ${muted}`}>
              You're on a job. Your hands are busy. Your phone rings. It could be your next customer.
            </p>
            <p className={`text-base mb-8 ${muted}`}>
              RingBoss helps answer incoming calls, capture
              customer details, and respond to new business opportunities—even when you
              can't get to the phone.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <button onClick={() => scrollTo("pricing")} className="btn-primary text-center">
                See RingBoss Plans →
              </button>
              <button onClick={() => scrollTo("how-it-works")} className="btn-secondary text-center">
                See How It Works
              </button>
            </div>
            <p className="text-xs text-[rgba(255,255,255,0.5)]">
              Starter $39 USD/month · Pro $99 USD/month. Find the right fit for your calls.
            </p>
          </div>
          <div className="relative">
            <img
              src={heroImg}
              alt="Plumber working under a sink while an incoming call lights up his phone"
              width={1280}
              height={896}
              className="w-full h-auto rounded-2xl border border-[rgba(255,255,255,0.1)] shadow-2xl"
            />
            <div className="glass-card absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-72 p-4 text-sm">
              <div className="text-xs uppercase tracking-wider text-gradient font-bold mb-1">AI Receptionist · Live call</div>
              <p className="text-[rgba(255,255,255,0.8)]">
                "Thanks for calling. Can I get your name and the address where you need service?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="px-6 py-20">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Every Missed Call Could Be a Missed Opportunity.</h2>
          <p className={`mb-4 ${muted}`}>
            Running a service business means being on the road, working with customers, managing jobs,
            and solving problems. You can't always stop what you're doing to answer the phone.
          </p>
          <p className={`mb-4 ${muted}`}>Meanwhile, potential customers may be calling to ask about:</p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-6">
            {["An urgent plumbing repair", "A broken furnace or air conditioner", "An electrical problem", "A renovation estimate", "Your availability for an upcoming project"].map((i) => (
              <li key={i} className="glass-card px-4 py-3 text-sm flex gap-3"><Check />{i}</li>
            ))}
          </ul>
          <p className={`mb-2 ${muted}`}>When nobody answers, a potential customer may simply call the next company.</p>
          <p className="font-semibold">You shouldn't have to choose between doing the work and answering the phone.</p>
        </div>
      </section>

      {/* Solution */}
      <section className="px-6 py-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[760px] mb-10">
            <span className="section-label">The Solution</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Meet Your AI Receptionist.</h2>
            <p className={muted}>
              Imagine having a receptionist available to answer calls when you're busy, after hours, or
              unable to pick up. Explore RingBoss with your business, services, and
              preferred call-handling process in mind.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map(([t, d]) => (
              <div key={t} className="glass-card p-6">
                <h3 className="font-bold text-lg mb-2">{t}</h3>
                <p className={`text-sm ${muted}`}>{d}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[rgba(255,255,255,0.5)] mt-6">
            Features depend on the selected software, integrations, and configuration. We confirm what's
            supported before launch.
          </p>
          <button onClick={() => scrollTo("pricing")} className="btn-primary mt-6">Get Started Today →</button>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-20 scroll-mt-40">
        <div className="max-w-[1200px] mx-auto">
          <span className="section-label">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10">Up and Running Without the Technical Headache.</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="glass-card p-6">
                <div className="text-gradient text-3xl font-extrabold mb-3">0{i + 1}</div>
                <h3 className="font-bold mb-2">{t}</h3>
                <p className={`text-sm ${muted}`}>{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 font-semibold">You run your business. Choose the call-handling plan that fits.</p>
        </div>
      </section>

      {/* Who */}
      <section className="px-6 py-20">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Built for Businesses That Can't Always Answer the Phone.</h2>
          <p className={`mb-6 ${muted}`}>Explore RingBoss for:</p>
          <ul className="flex flex-wrap gap-3 mb-6">
            {audiences.map((a) => (
              <li key={a} className="glass-card px-4 py-2 text-sm">{a}</li>
            ))}
          </ul>
          <p className={muted}>
            Whether you're a solo operator or managing a small team, the goal is the same: make it easier
            to handle incoming inquiries while you focus on your work.
          </p>
        </div>
      </section>

      {/* RingBoss offer — shared public prices and service-specific inquiries */}
      <section id="pricing" className="px-6 py-20 scroll-mt-40">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-[700px] mx-auto mb-10">
            <span className="section-label">Answer Every Call</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">RingBoss AI Receptionist</h2>
            <p className={muted}>An AI receptionist that picks up when you&apos;re on the job, so callers aren&apos;t left with voicemail.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {RINGBOSS_PLANS.map((plan) => (
              <div key={plan.id} className="glass-card p-6 md:p-8 flex flex-col">
                <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                <p className="my-3 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-4xl font-extrabold">{formatPlanPrice(plan)}</span>
                  <span className={`text-sm ${muted}`}>{planCadenceLabel(plan)}</span>
                </p>
                <p className={`${muted} mb-6`}>{plan.tagline}</p>
                <Link to="/contact" search={{ service: plan.inquiry }} className="btn-primary text-center mt-auto" aria-label={`Get started with ${plan.name}`}>
                  Get Started →
                </Link>
              </div>
            ))}
          </div>
          <p className={`text-xs text-center mt-5 ${muted}`}>RingBoss plans are priced in US dollars. Get Started opens a contact request with your selected plan, not checkout. We&apos;ll confirm features, limits, and applicable terms before you subscribe.</p>
          <div className="text-center mt-8">
            <Link to="/book-a-call" className="btn-secondary inline-block">Book a Free Consultation →</Link>
          </div>
        </div>
      </section>

      {/* Business case */}
      <section className="px-6 py-20">
        <div className="max-w-[800px] mx-auto glass-card p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-4">What Could One Additional Job Be Worth to You?</h2>
          <div className={`space-y-4 ${muted}`}>
            <p>Consider what a typical service call or new project is worth to your business.</p>
            <p>If your AI receptionist helps you capture an inquiry that would otherwise have gone unanswered, that opportunity could be valuable.</p>
            <p>Your results will depend on your call volume, service pricing, lead quality, and ability to convert inquiries into paying customers.</p>
            <p>We don't promise a specific number of leads or jobs. We help you put a better call-handling process in place so potential customers have a better chance of reaching you.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20">
        <div className="max-w-[860px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="glass-card p-5 group">
                <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4">
                  {q}
                  <span className="text-gradient group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className={`mt-3 text-sm ${muted}`}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final consultation CTA */}
      <section id="get-started" className="px-6 py-20 scroll-mt-40">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              You're Busy Running Your Business. <span className="text-gradient">Let Us Help With the Calls.</span>
            </h2>
            <p className={`${muted} max-w-[640px] mx-auto`}>
              Your next customer shouldn't have to wonder whether anyone will answer. Let's configure an
              AI receptionist around your business, your services, and the way you want calls handled.
            </p>
          </div>
          <div className="text-center">
            <button onClick={() => scrollTo("pricing")} className="btn-primary">Choose Your RingBoss Plan →</button>
          </div>
          <div className="text-center mt-6">
            <Link to="/book-a-call" className="btn-secondary inline-block">Talk Through Your Call-Handling Needs →</Link>
          </div>
          <p className="text-xs text-center text-[rgba(255,255,255,0.45)] mt-8">
            ClickAd Media — Practical AI solutions for service businesses. AI call handling and available
            features depend on the selected provider and configuration.
          </p>
        </div>
      </section>

    </>
  );
}
