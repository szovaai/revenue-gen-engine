import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { camLogo } from "@/lib/cam-assets";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { useAuth } from "@/hooks/use-auth";

export function CamLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Growth System", to: "/growth-system" },
    { label: "Industries", to: "/industries" },
    { label: "Results", to: "/portfolio" },
    { label: "Pricing", to: "/pricing" },
    { label: "About", to: "/about" },
  ] as const;

  const serviceItems = [
    { label: "Professional Website", desc: "$1,000 CAD, free preview first", to: "/services/website-design" },
    { label: "SEO", desc: "Rank in local search", to: "/services/seo" },
    { label: "Paid Ads", desc: "Google + Facebook", to: "/services/paid-ads" },
    { label: "AI Receptionist", desc: "Never miss a call", to: "/services/ai-receptionist" },
    { label: "All Services", desc: "See everything", to: "/services" },
  ] as const;

  return (
    <div className="cam-root relative min-h-screen flex flex-col">
      <PaymentTestModeBanner />
      <nav className="fixed top-0 left-0 right-0 z-50 h-[110px] md:h-[140px] bg-black/95 backdrop-blur-md border-b border-white/10 shadow-sm">

        <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-6">
          <Link to="/" className="relative z-10">
            <img
              src={camLogo}
              alt="ClickAdMedia.co — Launch. Grow. Scale."
              className="h-[84px] md:h-[112px] w-auto"
            />
          </Link>

          <div className="hidden xl:flex items-center gap-5">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors ${
                  isActive(l.to) ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`text-sm font-medium flex items-center gap-1 transition-colors ${
                  location.pathname.startsWith("/services")
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Services{" "}
                <span className={`text-xs transition-transform ${servicesOpen ? "rotate-180" : ""}`}>
                  &#9662;
                </span>
              </button>
              {servicesOpen && (
                <div className="absolute top-full right-0 pt-2 w-56 z-50">
                  <div
                    className="bg-[#0f1f38] shadow-2xl border border-white/10 p-2 space-y-1"
                    style={{ borderRadius: "var(--cam-radius-card)" }}
                  >
                    {serviceItems.map((s) => (
                      <Link
                        key={s.to}
                        to={s.to}
                        className={`flex flex-col px-3 py-2.5 rounded-lg transition-colors ${
                          isActive(s.to) ? "bg-white/10" : "hover:bg-white/5"
                        }`}
                      >
                        <span className="text-sm font-medium text-white">{s.label}</span>
                        <span className="text-[11px] text-white/55">{s.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to={user ? "/dashboard" : "/auth"}
              className={`text-sm font-medium transition-colors ${
                isActive("/dashboard") || isActive("/auth") ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {user ? "Account" : "Sign in"}
            </Link>
            <Link to="/growth-trial" className="cam-btn-primary text-xs !py-3 !px-5">
              14-Day Growth Trial &#8594;
            </Link>
          </div>

          <button
            className="xl:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {menuOpen && (
          <div className="xl:hidden absolute top-full left-0 right-0 h-[calc(100dvh-110px)] md:h-[calc(100dvh-140px)] overflow-y-auto z-40 bg-[#0a1628] border-t border-white/10">
            <div className="flex flex-col items-center gap-6 py-10">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-lg text-white font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/services"
                className="text-lg text-white font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Services
              </Link>
              {serviceItems.filter((s) => s.to !== "/services").map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="text-sm text-white/55"
                  onClick={() => setMenuOpen(false)}
                >
                  - {s.label}
                </Link>
              ))}
              <Link
                to="/growth-trial"
                className="cam-btn-primary mt-4"
                onClick={() => setMenuOpen(false)}
              >
                14-Day Growth Trial &#8594;
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1 pt-[110px] md:pt-[140px]">
        <Outlet />
      </main>

      <footer className="relative py-14 px-6 bg-[#0a1628] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col items-center mb-8">
            <nav className="flex flex-wrap justify-center gap-6 mb-4">
              {(
                [
                  { label: "Growth System", to: "/growth-system" },
                  { label: "Industries", to: "/industries" },
                  { label: "Results", to: "/portfolio" },
                  { label: "Pricing", to: "/pricing" },
                  { label: "14-Day Growth Trial", to: "/growth-trial" },
                  { label: "Free Growth Audit", to: "/growth-audit" },
                  { label: "Services", to: "/services" },
                  { label: "Website Design", to: "/services/website-design" },
                  { label: "SEO", to: "/services/seo" },
                  { label: "Paid Ads", to: "/services/paid-ads" },
                  { label: "AI Receptionist", to: "/services/ai-receptionist" },
                  { label: "Website Designs", to: "/website-designs" },
                  { label: "Free Website Preview", to: "/free-preview" },
                  { label: "About", to: "/about" },
                  { label: "Contact", to: "/contact" },
                  { label: "Process", to: "/process" },
                  { label: "Blog", to: "/blog" },
                  { label: "Book a Call", to: "/book-a-call" },
                ] as const
              ).map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <nav className="flex flex-wrap justify-center gap-6 mb-4">
              {(
                [
                  { label: "Privacy", to: "/privacy" },
                  { label: "Terms", to: "/terms" },
                  { label: "Refund Policy", to: "/refund-policy" },
                ] as const
              ).map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-xs text-white/45 hover:text-white/80 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="text-center text-xs text-white/45 tracking-wider">
            &copy; 2026 ClickAdMedia.co &middot; Your Done-for-You Business Growth Partner
          </div>

        </div>
      </footer>
    </div>
  );
}
