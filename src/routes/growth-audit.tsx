import { createFileRoute } from "@tanstack/react-router";
import { GrowthAuditSection } from "@/components/cam/GrowthAuditForm";

export const Route = createFileRoute("/growth-audit")({
  head: () => ({
    meta: [
      { title: "Free Growth Audit for Contractors | ClickAdMedia" },
      { name: "description", content: "Request a free, personalized growth audit covering your visibility, lead generation, lead response and lead conversion. No obligation." },
      { property: "og:title", content: "Free Growth Audit for Contractors" },
      { property: "og:description", content: "Find out where your business is missing customer opportunities. Free, personalized and no obligation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <GrowthAuditSection headingLevel="h1" />,
});
