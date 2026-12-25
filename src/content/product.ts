import { img, photo } from "./img";

/** /helios — the flagship home system page. ALL COPY AND NUMBERS ARE PLACEHOLDERS. */
export const product = {
  name: "Entry Tier",
  slug: "/helios",
  meta: {
    title: "Entry Tier — CGE Solar",
    description:
      "The Entry Tier home solar system — output, storage, backup and daily running cost, built for Ghanaian homes.",
  },

  // 00 — hero
  hero: {
    rotating: ["Ghana's most complete home system", "Ghana's quietest home backup", "Ghana's best-value home system"],
    suffix: ", starting from GH₵ 1,100/month.",
    cta: { label: "Book free survey", href: "#quote" },
    image: img(photo.rooftopWide, 2400),
  },

  // 01 — spec row
  specs: {
    eyebrow: "Everything you need, in one system",
    items: [
      { value: "Up to 32", unit: "kWh", label: "Produced per day" },
      { value: "5", unit: "kW", label: "Inverter power" },
      { value: "10.2", unit: "kWh", label: "Battery storage" },
      { value: "25", unit: "yrs", label: "Panel warranty" },
    ],
    disclaimer: "Figures are indicative and measured under standard test conditions.",
  },

  // 02 — highlights
  highlights: {
    title: ["Built for how", "you actually live"],
    items: [
      {
        title: "Built for heat, dust and storms",
        text: "Handles harmattan dust, coastal salt air and the rainy season without losing output. Designed and tested on real Ghanaian roofs.",
        image: img(photo.panelCloseup, 1400),
      },
      {
        title: "Lower monthly running cost",
        text: "No fuel. No generator servicing. Fewer parts to replace. Spend less every month and keep more of what you earn.",
        image: img(photo.inverter, 1400),
      },
      {
        title: "Power the moment the grid drops",
        text: "Switches over in under 20 milliseconds. No flicker, no restarting the fridge, no going outside to pull a cord.",
        image: img(photo.battery, 1400),
      },
    ],
  },

  // 03 — finishes ("360° view")
  finishes: {
    title: "Get a closer look",
    options: [
      { label: "All black", swatch: "#1b1d1c", image: img(photo.rooftopInstall, 1600) },
      { label: "Silver frame", swatch: "#b9bdc0", image: img(photo.panelCloseup, 1600) },
      { label: "Bifacial", swatch: "#6f7d86", image: img(photo.rooftopWide, 1600) },
      { label: "Tile-match", swatch: "#8c5a3c", image: img(photo.homeEvening, 1600) },
      { label: "Ground mount", swatch: "#4a6b43", image: img(photo.field, 1600) },
    ],
  },

  // 04 — engineering
  engineering: {
    title: ["Engineered for", "real-world performance"],
    points: [
      { title: "Strong output in low light", text: "Keeps producing through cloud, haze and harmattan." },
      { title: "Reinforced mounting", text: "Rail system rated for storm-season wind loads." },
      { title: "Cooler running inverter", text: "Tuned thermals for long afternoons above 35°C." },
    ],
    modes: {
      title: ["Three power modes for", "different needs"],
      items: [
        { label: "Saver", text: "Saver for maximum bill offset" },
        { label: "Home", text: "Home for everyday living" },
        { label: "Backup", text: "Backup for holding charge through outages" },
      ],
    },
    image: img(photo.engineer, 1600),
  },

  // 05 — design
  design: {
    title: "Designed with intent",
    subtitle: "The Entry Tier balances output, roof load and how a home actually looks.",
    items: [
      { title: "Low-profile mounting", text: "Sits close to the roof line so the system reads as part of the house.", image: img(photo.homeEvening, 1200) },
      { title: "Tidy, labelled wiring", text: "Conduit, isolators and labels to standard — inspection-ready on day one.", image: img(photo.inverter, 1200) },
      { title: "Clear indoor display", text: "A plain-language panel showing production, use and battery charge at a glance.", image: img(photo.control, 1200) },
    ],
  },

  // 06 — everyday utility
  utility: {
    title: "Built for everyday use",
    items: [
      { title: "Runs the whole house or just essentials", text: "Choose which circuits stay live when the grid is down." },
      { title: "Expandable battery bay", text: "Add a second 10.2 kWh pack later without replacing the inverter." },
      { title: "Companion app included", text: "Track production, battery charge and savings from your phone." },
    ],
    image: img(photo.control, 1600),
  },

  // 09 — protection
  protection: {
    title: ["Protected from", "the first day"],
    subtitle: "Coverage, support and safety built into your system.",
    items: [
      { title: "Up to 10 years system warranty*", text: "Inverter, battery, mounting and key components covered by part and age." },
      { title: "Insurance support available", text: "Protection for your system and your home." },
      { title: "Monitored around the clock", text: "We see a fault before you do, and call you first." },
    ],
    cta: { label: "Product support", href: "/support" },
    note: "*Coverage varies by component: up to 10 years on the inverter, 25 years on panel output. Terms and exclusions apply.",
  },
} as const;
