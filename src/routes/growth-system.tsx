import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, GrowthSystemSection, HowItWorksSection, ProblemSection } from "@/components/cam/GrowthSystem";

export const Route = createFileRoute("/growth-system")({
  head: () => ({
    meta: [
      { title: "The ClickAdMedia Growth System for Contractors | ClickAdMedia" },
      { name: "description", content: "A done-for-you growth system for contractors and local service businesses: get found, get leads, get connected and get booked, managed by one partner." },
      { property: "og:title", content: "The ClickAdMedia Growth System" },
      { property: "og:description", content: "Local marketing, websites, AI reception and customer follow-up connected into one managed system for contractors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrowthSystemPage,
});

function GrowthSystemPage() {
  return (
    <>
      <GrowthSystemSection headingLevel="h1" />
      <ProblemSection />
      <HowItWorksSection />
      <FinalCta />
    </>
  );
}
