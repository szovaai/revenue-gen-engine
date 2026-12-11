import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/free-preview-confirmed")({
  head: () => ({ meta: [
    { title: "Preview Request Received | ClickAdMedia" },
    { name: "description", content: "Your free website preview request has been received." },
    { name: "robots", content: "noindex" },
    { property: "og:title", content: "Preview Request Received | ClickAdMedia" },
    { property: "og:description", content: "We're designing your personalized website preview." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <section className="px-6 py-24">
      <div className="max-w-[640px] mx-auto text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-3xl" style={{ background: "var(--cam-gradient)" }}>✓</div>
        <h1 className="text-4xl font-extrabold mb-4">Your preview request is in.</h1>
        <p className="text-lg text-[rgba(255,255,255,0.65)] mb-8">We're designing a website personalized for your business. When it's ready, you'll get a private link by email to view it on desktop and mobile.</p>
        <ol className="text-left space-y-3 mb-10 text-[rgba(255,255,255,0.8)]">
          <li>1. We design your personalized preview.</li>
          <li>2. You review it from your private link.</li>
          <li>3. Love it? Make it yours. Not for you? You owe nothing.</li>
        </ol>
        <Link to="/website-designs" className="btn-secondary">Browse sample designs</Link>
      </div>
    </section>
  ),
});
