import { img, photo } from "./img";

/**
 * Homepage sections 02–13 — the ones mirrored from the reference site's section list.
 * Sections 00/01/03/05/06/08/14/15 live in site.ts (hero, stats, savings, features,
 * financing, testimonials, quote, footer) because the original components read them from there.
 *
 * ALL COPY AND NUMBERS BELOW ARE PLACEHOLDERS.
 */
export const home = {
  // 02 — product spec band ("Bikes" on the reference)
  product: {
    title: "The system that pays you back",
    subtitle: "Every unit costs less. Every month keeps more.",
    specs: [
      { value: "2.5", unit: "kWp", label: "PV panels" },
      { value: "5", unit: "kW", label: "Inverter power" },
      { value: "5", unit: "kWh", label: "Battery storage" },
      { value: "5", unit: "yrs", label: "Warranty" },
    ],
    wordmark: "ENTRY TIER",
    cta: { label: "Explore Entry Tier", href: "/packages#entry-tier" },
    disclaimer: "Specifications are indicative and tested under standard test conditions.",
    image: "/solar.jpeg",
  },

  // 04 — coverage map ("Find us V2")
  findUs: {
    title: "Largest rooftop network in Ghana",
    filters: ["All", "Service hub"],
    country: "Ghana",
    cityLabel: "Select city",
    stats: [
      { value: 42, label: "Service hubs" },
      { value: 18, label: "Showrooms" },
    ],
    growing: "and growing ...",
    cities: ["Tema", "Accra", "Kumasi"],
    places: [
      { name: "CGE Tema", area: "Tema, Greater Accra", kind: "Service hub", lat: 5.6698, lng: -0.0166 },
      { name: "CGE Accra", area: "Accra, Greater Accra", kind: "Service hub", lat: 5.6037, lng: -0.187 },
      { name: "CGE Kumasi", area: "Kumasi, Ashanti", kind: "Service hub", lat: 6.6885, lng: -1.6244 },
    ],
  },

  // 07 — service & support ("Service")
  service: {
    title: ["Support that keeps", "your lights on"],
    promises: [
      {
        title: "Service teams in every city we cover",
        text: "Authorised engineers, never more than a day away.",
      },
      {
        title: "Report a fault and track it in the app",
        text: "Raise a request, follow its status, and get updates — without calling anyone.",
      },
      {
        title: "Genuine spare parts, always in stock",
        text: "Authorised components, available at every service hub.",
      },
    ],
    directions: "Get directions",
  },

  // 09 — technology banner
  techBanner: {
    title: "Partnering with top brands",
    subtitle:
      "Every CGE system is built with manufacturers, insurers and financiers we trust to stand behind it.",
    // Drop a logo file in /public and point `logo` at it; tiles with an empty
    // `logo` fall back to showing the partner name as a wordmark.
    partners: [
      { name: "Deye", logo: "/deye-solar.webp" },
      { name: "Jinko Solar", logo: "/jinko-solar.png" },
      { name: "Felicity Solar", logo: "/felicity-solar.webp" },
      // Converted from the supplied .jxl: browsers other than Safari cannot
      // decode JPEG XL, so the original would have rendered as a broken tile.
      { name: "SRNE", logo: "/srne-solar.png" },
      // Annotated so `logo: ""` stays valid: without it TypeScript infers the
      // literal paths and treats the wordmark fallback as unreachable.
    ] as { name: string; logo: string }[],
  },

  // 10 — footprint counters
  footprint: {
    title: ["CGE Solar is building", "more than rooftops.."],
    stats: [
      { value: 160, suffix: "+", label: "Homes powered" },
      { value: 42, label: "Service hubs" },
      { value: 18.6, suffix: " K", label: "Tonnes of CO₂ avoided" },
      { value: 7, label: "Regions covered" },
    ],
  },

  // 11 — impact mosaic
  impact: {
    title: ["… it is building a reliable", "energy system for Ghana"],
    awards: [
      { text: "Solar Installer of the Year, Ghana 2025", image: img(photo.meeting, 1200) },
      { text: "Ghana Climate Innovation Award, 2024", image: img(photo.community, 1200) },
      { text: "Best Residential Energy Provider at the West Africa Energy Awards, 2024", image: img(photo.training, 1200) },
    ],
    // The reference's gold marks, in its own pairings: a coin stack for savings,
    // a briefcase for jobs, a bolt for energy. The first stat renders as a photo
    // overlay, so its icon is never drawn.
    stats: [
      { value: "31.2 GWh", label: "of clean electricity generated", icon: "/thunderavif.avif" },
      { value: "More money saved", label: "every month vs grid power", icon: "/coin.avif" },
      { value: "1,200+ jobs", label: "supported across the value chain", icon: "/suitcaseavif.avif" },
      { value: "1.7 MW", label: "of solar installed", icon: "/thunderavif.avif" },
    ],
    photos: [
      img(photo.community, 1200),
      img(photo.warehouse, 1200),
      img(photo.training, 1200),
      img(photo.installerCrew, 1200),
      img(photo.homeEvening, 1200),
      img(photo.engineer, 1200),
    ],
    closing: "See how we're creating measurable impact across people, products and the planet.",
    cta: { label: "Learn more", href: "/about" },
  },

  // 12 — "Factory" / made locally
  factory: {
    title: ["Built for Ghanaian roofs,", "by Ghanaian teams"],
    statement:
      "We are building more than rooftops. Our teams size every system for Ghanaian homes and real daily use, while building the service network that keeps them running for decades.",
    points: [
      { text: "Systems sized for real roofs and real bills", image: img(photo.engineer, 900) },
      { text: "Scaling locally, city by city", image: img(photo.city, 900) },
      { text: "Tested for heat, harmattan dust and storms", image: img(photo.panelCloseup, 900) },
      { text: "Continuously improving from system data", image: img(photo.control, 900) },
    ],
    image: img(photo.installerCrew, 2000),
  },
} as const;
