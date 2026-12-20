import { img, photo } from "./img";

/** /esg — sustainability & impact. ALL COPY AND NUMBERS ARE PLACEHOLDERS. */
export const esg = {
  meta: {
    title: "Sustainability & Impact — CGE Solar",
    description:
      "CGE Solar's environmental and social impact — clean kilowatt-hours generated, CO₂ avoided and cleaner power across Ghana.",
  },

  hero: {
    title: ["Building a cleaner, more reliable,", "and responsible Ghana."],
    image: img(photo.field, 2400),
  },

  // 01 — framework
  pillars: {
    title: ["Four pillars guide", "how we grow"],
    subtitle:
      "Our C3P sustainability framework builds environmental and social responsibility into our products, our operations and our long-term decisions.",
    items: [
      { title: "Climate", text: "Advancing low-carbon power and increasing the share of clean energy on Ghana's rooftops." },
      { title: "Product", text: "Designing safer, more efficient systems and managing their impact across the full lifecycle." },
      { title: "Planet", text: "Improving resource efficiency and building circular systems for batteries and components." },
      { title: "People", text: "Supporting safe workplaces, customer savings, local skills and stronger communities." },
    ],
  },

  // 02 — measured progress
  progress: {
    title: "Cleaner power, backed by data",
    subtitle:
      "We measure the lifecycle impact of every system we install to improve our products, our supply chain and our operations.",
    items: [
      {
        title: "Lower lifecycle impact",
        text: "Our assessment found 74% lower climate impact and 81% lower particulate emissions than the diesel generators our systems replace.",
      },
      {
        title: "Independent lifecycle assessment",
        text: "An accredited assessor compared CGE systems against grid-plus-generator baselines under ISO lifecycle standards.",
      },
      {
        title: "Renewable-powered operations",
        text: "Our Accra warehouse and training centre run on a 180 kW rooftop array, cutting our own grid draw to near zero.",
      },
      {
        title: "Battery circularity",
        text: "We extend battery life through monitoring, repair, refurbishment, second-life storage and accredited recycling.",
      },
    ],
    image: img(photo.warehouse, 1600),
  },

  // 03 — founder's note
  founder: {
    quote:
      "At CGE Solar, our responsibility as founders is not only to scale clean power, but to ensure that the systems we build endure economically, socially, & environmentally for generations to come.",
    name: "Kwame Mensah",
    role: "Founder & Chairman of the Board",
    image: img(photo.engineer, 1200),
  },

  // 04 — people and communities
  people: {
    title: ["Progress", "that includes everyone"],
    subtitle:
      "Our impact reaches beyond rooftops to the customers, employees and communities that keep Ghana running.",
    items: [
      {
        title: "Helping households spend less on power",
        text: "Through energy audits, usage coaching and our Know Your System programme, we help families understand and manage what they use.",
        image: img(photo.community, 1200),
      },
      {
        title: "Creating skills for the clean-energy future",
        text: "CGE Academy and local partnerships build technical capability, employment pathways and opportunity across every region we serve.",
        image: img(photo.training, 1200),
      },
      {
        title: "Building a stronger safety culture",
        text: "Employees and contractors take part in safety inductions, hazard identification, working-at-height drills and practical workplace training.",
        image: img(photo.installerCrew, 1200),
      },
    ],
  },

  // 05 — governance
  governance: {
    title: "Growing with accountability",
    subtitle:
      "Strong governance helps us manage risk, protect customers and scale responsibly.",
    items: [
      { title: "ESG oversight", text: "Board and leadership oversight connect sustainability priorities with business decisions." },
      { title: "Risk and compliance", text: "Our Environmental and Social Management System supports structured risk identification, mitigation and monitoring." },
      { title: "Responsible sourcing", text: "Supplier policies and due diligence strengthen environmental, labour and ethical standards across our value chain." },
      { title: "Data and cybersecurity", text: "Privacy, system security and responsible digital management are built into our connected products." },
      { title: "Stakeholder engagement", text: "Formal feedback, grievance and whistleblowing channels help employees, customers, suppliers and communities raise concerns." },
      { title: "Ethics and integrity", text: "Group-wide policies guide transparent, ethical and accountable decision-making." },
    ],
  },

  // 06 — reports
  reports: {
    title: "Follow our progress",
    subtitle: "Explore our annual sustainability reporting, policies and supporting disclosures.",
    featured: {
      eyebrow: "Featured report",
      title: "2025 Sustainability Report",
      text: "Our first annual report covering climate, circularity, people, governance, responsible technology and value-chain performance.",
      cta: "Download",
      image: img(photo.meeting, 1400),
    },
    documents: [
      { title: "ESG Policy", meta: "Our group environmental, social and governance policy · PDF" },
      { title: "Supplier Code of Conduct", meta: "Standards we expect across our value chain · PDF" },
      { title: "Battery Stewardship Policy", meta: "Collection, refurbishment and recycling commitments · PDF" },
    ],
  },
} as const;
