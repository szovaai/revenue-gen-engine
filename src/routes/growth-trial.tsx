import { createFileRoute } from "@tanstack/react-router";
import { TrialApplySection, TrialFaqSection, TrialStepsSection } from "@/components/cam/GrowthTrial";

export const Route = createFileRoute("/growth-trial")({
  head: () => ({
    meta: [
      { title: "14-Day Growth Trial for Contractors | ClickAdMedia" },
      { name: "description", content: "Try the ClickAdMedia Growth System for 14 days: a $210 CAD advertising budget, $0 management fees during the trial and no obligation to continue." },
      { property: "og:title", content: "Start Your 14-Day Growth Trial" },
      { property: "og:description", content: "$210 in advertising, 14 days of management at no charge, then $299 CAD/month plus advertising if you choose to continue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrowthTrialPage,
});

function GrowthTrialPage() {
  return (
    <>
      <TrialApplySection headingLevel="h1" />
      <TrialStepsSection />
      <TrialFaqSection />
    </>
  );
}
