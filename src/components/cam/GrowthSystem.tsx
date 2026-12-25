import { Link } from "@tanstack/react-router";
import { CalendarCheck, ClockAlert, Inbox, MapPin, MapPinOff, MousePointerClick, PhoneCall, PhoneMissed, type LucideIcon } from "lucide-react";

const muted = "text-[rgba(255,255,255,0.62)]";
const section = "px-6 py-20 border-t border-white/10";

const PROBLEMS: { icon: LucideIcon; text: string }[] = [
  { icon: MapPinOff, text: "Customers can't easily find your business online." },
  { icon: MousePointerClick, text: "Your website isn't generating enough inquiries." },
  { icon: PhoneMissed, text: "Incoming calls go unanswered while you're working." },
  { icon: ClockAlert, text: "Potential customers don't receive timely follow-up." },
];

export function ProblemSection() {
  return (
    <section className={section} aria-label="Missed customers">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-10">How Many Customers Are You Missing?</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {PROBLEMS.map(({ icon: Icon, text }) => (
            <li key={text} className="glass-card p-6">
              <Icon className="size-7 text-[#4da3ff] mb-4" aria-hidden="true" />
              <p className="font-semibold leading-snug">{text}</p>
            </li>
          ))}
        </ul>
        <p className="text-lg md:text-xl font-semibold max-w-[760px]">
          You don&apos;t need more software. You need a system that helps turn customer interest into business opportunities.
        </p>
      </div>
    </section>
  );
}

const STAGES: { icon: LucideIcon; name: string; lead: string; items: string[] }[] = [
  { icon: MapPin, name: "Get Found", lead: "Help local customers discover your business through:", items: ["Google Business Profile optimization", "Google Maps visibility", "Local SEO", "Managed advertising"] },
  { icon: Inbox, name: "Get Leads", lead: "Turn customer interest into inquiries through:", items: ["Professional conversion-focused websites", "Landing pages", "Quote request forms", "Lead capture and tracking"] },
  { icon: PhoneCall, name: "Get Connected", lead: "Respond to potential customers faster through:", items: ["RingBoss AI receptionist", "24/7 inbound call answering", "Lead notifications", "Permission-based text message follow-up"] },
  { icon: CalendarCheck, name: "Get Booked", lead: "Help convert inquiries into appointments through:", items: ["Lead qualification", "Automated follow-up", "Appointment scheduling", "CRM pipeline management"] },
];

/** The four connected stages. `showLink` adds a link to the full Growth System page. */
export function GrowthSystemSection({
  showLink = false,
  headingLevel = "h2",
  heading = "One Connected Path From Search to Booked Job.",
  intro = "Four stages that work together as one customer journey, set up and managed for you — not four separate software subscriptions.",
}: { showLink?: boolean; headingLevel?: "h1" | "h2"; heading?: string; intro?: string }) {
  const Heading = headingLevel;
  return (
    <section className={headingLevel === "h1" ? "px-6 pt-16 md:pt-24 pb-20" : section} aria-label="The ClickAdMedia Growth System">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[760px] mb-10">
          <span className="section-label">The ClickAdMedia Growth System</span>
          <Heading className={`${headingLevel === "h1" ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"} font-extrabold tracking-[-0.02em] mb-3`}>
            {heading}
          </Heading>
          <p className={muted}>{intro}</p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {STAGES.map(({ icon: Icon, name, lead, items }, i) => (
            <li key={name} className="relative lg:px-3 first:lg:pl-0 last:lg:pr-0">
              <div className="glass-card p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#3978F6]/15 border border-[#3978F6]/40">
                    <Icon className="size-5 text-[#4da3ff]" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#4da3ff]">STAGE {i + 1}</span>
                </div>
                <h3 className="text-xl font-extrabold mb-2">{name}</h3>
                <p className={`text-sm ${muted} mb-3`}>{lead}</p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-sm flex gap-2"><span className="text-[#3978F6]">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
              {i < STAGES.length - 1 && (
                <span className="hidden lg:flex absolute top-10 -right-3 z-10 size-6 items-center justify-center rounded-full bg-[#3978F6] text-white text-xs font-bold" aria-hidden="true">→</span>
              )}
            </li>
          ))}
        </ol>
        <p className="text-xs text-[rgba(255,255,255,0.5)] mt-6 max-w-[760px]">
          What&apos;s included depends on the package you choose. Your growth plan confirms each part before you commit.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/growth-trial" className="btn-primary">Start My 14-Day Growth Trial →</Link>
          {showLink ? (
            <Link to="/growth-system" className="btn-secondary">Explore the Growth System</Link>
          ) : (
            <Link to="/pricing" className="btn-secondary">See Packages &amp; Pricing</Link>
          )}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Free Growth Audit", d: "We review your current online presence, customer acquisition opportunities and lead-management process." },
  { t: "Your Growth Plan", d: "We recommend the right solution based on your business goals, service area and budget." },
  { t: "We Launch Your Growth System", d: "We configure the agreed tools, marketing campaigns and customer communication workflows." },
  { t: "Measure and Improve", d: "We monitor performance, provide transparent reporting and identify opportunities for improvement." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className={`${section} scroll-mt-32`} aria-label="How it works">
      <div className="max-w-[1200px] mx-auto">
        <span className="section-label">How It Works</span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-10">Your Business Growth, Simplified.</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t-2 border-[#3978F6] pt-5">
              <p className="font-mono text-xs text-[#4da3ff] mb-2">STEP {i + 1}</p>
              <h3 className="font-bold mb-2">{s.t}</h3>
              <p className={`text-sm ${muted}`}>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Closing block for pages that don't carry the audit form themselves. */
export function FinalCta() {
  return (
    <section className={`${section} py-24 text-center`} aria-label="Free growth audit">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Win More Local Business?</h2>
      <p className={`${muted} mb-8 max-w-[620px] mx-auto`}>
        Find out where you&apos;re missing customer opportunities and discover how ClickAdMedia can help build a connected growth system for your business.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/growth-trial" className="btn-primary">Start My 14-Day Growth Trial →</Link>
        <Link to="/growth-audit" className="btn-secondary">Get My Free Growth Audit</Link>
      </div>
      <p className="text-sm text-[rgba(255,255,255,0.55)] mt-4">No management fees during your trial. No obligation to continue.</p>
    </section>
  );
}
