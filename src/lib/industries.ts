/** Industries shown on the homepage and /industries. `design` is a slug in designs.ts (fictional concept). */
export const INDUSTRIES = [
  { name: "Plumbing", blurb: "Be the plumber locals find first, and catch the urgent calls that come in while you're on a job.", design: "plumbing" },
  { name: "HVAC", blurb: "Stay visible through heating and cooling season, and respond quickly when a system goes down.", design: "hvac" },
  { name: "Electrical", blurb: "Show up for the electrical work you want, with a clear way for customers to request a quote.", design: "electrical" },
  { name: "Roofing", blurb: "Get in front of homeowners comparing roofers, and follow up before they choose someone else.", design: "roofing" },
  { name: "Concrete", blurb: "Show your finished work and turn interest in driveways, patios and slabs into quote requests.", design: null },
  { name: "Landscaping", blurb: "Keep inquiries coming for the season ahead, with photos that show the quality of your work.", design: "landscaping" },
  { name: "Renovations", blurb: "Reach homeowners planning a project and keep longer sales conversations moving.", design: null },
  { name: "General Contracting", blurb: "Present your business professionally and keep track of every project inquiry.", design: "contracting" },
] as const;
