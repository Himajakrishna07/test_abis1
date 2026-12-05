/*
===============================================================================
HOW TO ADD A NEW JOB OPENING (TEMPLATE BELOW)
Copy everything between the "START TEMPLATE" and "END TEMPLATE" lines,
paste it inside `export const jobs: JobListing[] = [ ... ];` below,
and replace the placeholder values with your real job details.
Make sure each `id` is unique and lowercase-with-hyphens (no spaces).
===============================================================================

  // START TEMPLATE
  {
    id: "senior-rtl-design-engineer-hyderabad",
    title: "Senior RTL Design Engineer",
    category: "VLSI", // Allowed: "IT" | "VLSI" | "Embedded" | "Semicon" | "AI"
    location: "Hyderabad",
    type: "Full-time", // e.g. "Full-time", "Contract"
    experience: "5-8 years",
    postedOn: "2026-12-01", // ISO date: YYYY-MM-DD
    summary:
      "We are looking for an experienced RTL Design Engineer to work on SoC front-end architecture and IP development.",
    responsibilities: [
      "Develop micro-architecture specifications and synthesizable RTL in SystemVerilog/Verilog.",
      "Collaborate with verification and physical design teams on timing closure and lint checks.",
      "Support synthesis, CDC, and sign-off reviews.",
    ],
    requirements: [
      "Bachelor's or Master's degree in ECE, EE, or Computer Science.",
      "5+ years of hands-on SoC/ASIC RTL design experience.",
      "Strong knowledge of AMBA AXI/AHB protocols and low-power design.",
    ],
    skills: ["SystemVerilog", "Verilog", "RTL Design", "AMBA AXI", "CDC", "Lint"],
  },
  // END TEMPLATE

*/

export const JOB_CATEGORIES = ["IT", "VLSI", "Embedded", "Semicon", "AI"] as const;

export type JobCategory = (typeof JOB_CATEGORIES)[number];

export interface JobListing {
  id: string;
  title: string;
  category: JobCategory;
  location: string;
  type: string;
  experience: string;
  postedOn: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

export const jobs: JobListing[] = [];
