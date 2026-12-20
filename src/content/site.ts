// All homepage copy and settings live here — edit this file to rebrand.
// NOTE: stats, prices and testimonials below are PLACEHOLDERS. Replace with real data before launch.

import { img } from "./img";

export const site = {
  brand: "CGE Solar",
  currency: "GH₵",
  phone: "+233 20 000 0000", // PLACEHOLDER,
  email: "hello@cgesolar.example",

  nav: {
    links: [
      { label: "Helios H5", href: "/helios" },
      { label: "Storage & Backup", href: "/storage" },
      { label: "Technology", href: "/technology" },
    ],
    dropdown: {
      label: "About us",
      items: [
        { label: "Our story", href: "/about" },
        { label: "Our team", href: "/leadership" },
        { label: "Sustainability", href: "/esg" },
        { label: "News & Blog", href: "/news" },
        { label: "Support", href: "/support" },
        { label: "Trust Centre", href: "/trust-centre" },
      ],
    },
    cta: { label: "Book free survey", href: "/#quote" },
  },

  hero: {
    title: "The smarter way to power your home",
    subtitle: "Solar designed, installed and monitored for you from day one.",
    cta: { label: "Get a free quote", href: "#quote" },
    // slideshow order; local files go in /public. `mobile` = optional portrait crop used on phones.
    slides: [
      { src: img("1613665813446-82a78c468a1d", 2400) },
      { src: "/solar.jpg", mobile: "/solar-mobile.jpg" },
    ],
  },

  stats: {
    eyebrow: "Powering homes with clean energy",
    items: [
      { icon: "sun", value: 2400, suffix: "+", label: "Homes powered" },
      { icon: "bolt", value: 18.6, decimals: 1, suffix: " MW", label: "Solar installed" },
      { icon: "leaf", value: 31.2, decimals: 1, suffix: "K", label: "Tonnes of CO₂ avoided" },
      { icon: "shield", value: 25, suffix: " yrs", label: "Panel warranty" },
    ],
  },

  savings: {
    title: ["Shine more,", "save more!"],
    subtitle: "See what solar could save you on your electricity bill.",
    question: "What's your average monthly electric bill?",
    min: 100,
    max: 3000,
    step: 50,
    defaultBill: 600,
    // assumptions used by the calculator
    offset: 0.9, // share of bill covered by solar
    years: 25,
    utilityInflation: 0.03,
    pricePerKwh: 2.0, // GH₵ per kWh — PLACEHOLDER, set to current ECG tariff
    sunHours: 4.5,
    disclaimer:
      "Indicative figures assuming 90% bill offset, 4.5 peak sun hours and 3% yearly utility price increase. Actual savings vary by roof, location, usage and tariff.",
  },

  features: {
    title: "Engineered for every rooftop",
    subtitle: "Built to handle the sun, storms and seasons you live with.",
    items: [
      { title: "Installed in a single day", text: "Survey, design, install. Going solar as easy as 1..2..3..", image: img("1624397640148-949b1732bb0a", 900) },
      { title: "Tier-1 panels and inverters", text: "Premium hardware built for decades of reliable output.", image: img("1559302504-64aae6ca6b6d", 900) },
      { title: "Track your energy live", text: "Live visibility of your production & savings on demand.", image: img("1509391366360-2e959784a276", 900) },
      { title: "Backed by expert crews", text: "Licensed installers who handle permits and inspections.", image: img("1542336391-ae2936d8efe4", 900) },
    ],
  },

  financing: {
    title: "Start saving from the first day",
    subtitle: "Flexible ways to go solar, designed around your budget.",
    background: img("1508514177221-188b1cf16e9d", 2000),
    plans: [
      { id: "loan", label: "Solar loan", from: "1,100", unit: "/month", badge: "No upfront payment required", points: ["Own your system from day one", "Fixed low monthly payments", "Terms from 5 to 20 years"], note: "Subject to credit approval" },
      { id: "cash", label: "Pay upfront", from: "110,000", unit: " one-time", badge: "Highest lifetime savings", points: ["Fastest payback period", "Full ownership and incentives", "Typical payback in 6–8 years"], note: "Price varies by system size" },
      { id: "lease", label: "Lease", from: "850", unit: "/month", badge: "Maintenance included", points: ["Nothing down to get started", "Monitoring and repairs covered", "Option to buy out anytime"], note: "Subject to approval by leasing partners" },
    ],
    cta: { label: "Apply", href: "#quote" },
  },

  testimonials: {
    title: "Real homes. Real savings.",
    items: [
      { quote: "Our bill dropped by almost 90% the first month. The crew was fast, tidy and friendly.", name: "Sarah" },
      { quote: "I love checking the app and seeing the panels pay for themselves. Would recommend to anyone.", name: "James" },
      { quote: "Financing was simple and we paid nothing upfront. Best home upgrade we've made.", name: "Amara" },
      { quote: "Install took one day. Power has been rock solid even through the storms.", name: "Daniel" },
    ],
  },

  quote: {
    title: ["Ready to make", "the switch?"],
    subtitle: "Leave your number and we'll get in touch with a free quote.",
    button: "I'm interested",
    image: img("1611365892117-00ac5ef43c90", 2400),
  },

  // About page (/about). PLACEHOLDER copy, team and projects: replace with real details.
  about: {
    hero: {
      title: "Powering Ghanaian homes with the sun",
      subtitle: "Local engineers bringing clean, reliable power to families across Ghana.",
      image: img("1508514177221-188b1cf16e9d", 2400),
    },
    story: {
      eyebrow: "Our story",
      title: "Started in Accra, built for every home",
      paragraphs: [
        "We started in 2016 with a simple idea: power cuts and rising bills shouldn't decide how a family lives. A small team of engineers began fitting rooftop systems for neighbours in Accra.",
        "Today we design, install and look after solar systems for homes across Ghana, using quality panels and batteries and crews we train ourselves.",
        "Every system is sized to your home, installed properly and backed by people you can call.",
      ],
      image: img("1624397640148-949b1732bb0a", 1400),
    },
    values: {
      title: "What we stand for",
      items: [
        { icon: "sun", title: "Quality panels", text: "Tier-1 panels, inverters and batteries built to last in Ghana's heat." },
        { icon: "shield", title: "Honest pricing", text: "Clear quotes with no hidden costs, and savings estimates you can trust." },
        { icon: "leaf", title: "Local installers", text: "Our own trained crews, from survey to switch-on." },
        { icon: "bolt", title: "Support for 25 years", text: "Monitoring, maintenance and a team that answers the phone." },
      ],
    },
    team: {
      title: "Meet the team",
      subtitle: "The people who design, install and look after your system.",
      members: [
        { name: "Kwame Mensah", role: "Founder & CEO" },
        { name: "Akosua Boateng", role: "Head of Operations" },
        { name: "Kofi Asante", role: "Lead Engineer" },
        { name: "Efua Owusu", role: "Customer Success" },
      ],
    },
    projects: {
      title: "Recent projects",
      subtitle: "A few of the homes we've powered.",
      items: [
        { image: "/solar.jpg", place: "East Legon, Accra", detail: "8 kW system with battery backup" },
        { image: img("1613665813446-82a78c468a1d", 1200), place: "Kumasi", detail: "5 kW rooftop system" },
        { image: img("1509391366360-2e959784a276", 1200), place: "Tema", detail: "12 kW system for a family home" },
      ],
    },
  },

  footer: {
    columns: [
      {
        title: "Products",
        links: [
          { label: "Helios H5", href: "/helios" },
          { label: "Storage & Backup", href: "/storage" },
        ],
      },
      {
        title: "Ecosystem",
        links: [
          { label: "Technology", href: "/technology" },
          { label: "Coverage", href: "/#coverage" },
        ],
      },
      {
        title: "About us",
        links: [
          { label: "Our story", href: "/about" },
          { label: "Our team", href: "/leadership" },
          { label: "News & Blog", href: "/news" },
          { label: "Support", href: "/support" },
          { label: "Sustainability", href: "/esg" },
          { label: "Trust Centre", href: "/trust-centre" },
        ],
      },
    ],
    social: [
      { label: "LinkedIn", href: "#" },
      { label: "Facebook", href: "#" },
      { label: "Instagram", href: "#" },
    ],
    region: "Ghana",
  },
} as const;

export type Site = typeof site;
