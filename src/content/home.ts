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
      { value: "Up to 32", unit: "kWh", label: "Produced per day" },
      { value: "5", unit: "kW", label: "Inverter power" },
      { value: "10.2", unit: "kWh", label: "Battery storage" },
      { value: "25", unit: "yrs", label: "Panel warranty" },
    ],
    wordmark: "HELIOS H5",
    cta: { label: "Explore Helios H5", href: "/helios" },
    disclaimer: "Specifications are indicative and tested under standard test conditions.",
    image: img(photo.heroPanels, 1400),
  },

  // 04 — coverage map ("Find us V2")
  findUs: {
    title: "Largest rooftop network in Ghana",
    filters: ["All", "Service hub", "Showroom"],
    country: "Ghana",
    cityLabel: "Select city",
    stats: [
      { value: 42, label: "Service hubs" },
      { value: 18, label: "Showrooms" },
    ],
    growing: "and growing ...",
    cities: ["Accra", "Kumasi", "Tema", "Takoradi", "Tamale", "Cape Coast", "Ho", "Koforidua"],
    places: [
      { name: "CGE Solar East Legon", area: "East Legon, Accra", kind: "Service hub" },
      { name: "CGE Solar Osu", area: "Osu, Accra", kind: "Showroom" },
      { name: "Adenta Power Centre", area: "Adenta, Accra", kind: "Service hub" },
      { name: "Spintex Solar Point", area: "Spintex, Accra", kind: "Service hub" },
      { name: "Tema Community 7", area: "Tema, Greater Accra", kind: "Service hub" },
      { name: "Madina Energy Store", area: "Madina, Accra", kind: "Showroom" },
      { name: "Kasoa Solar Depot", area: "Kasoa, Central", kind: "Service hub" },
      { name: "Kumasi Adum Hub", area: "Adum, Kumasi", kind: "Showroom" },
      { name: "Asokwa Service Point", area: "Asokwa, Kumasi", kind: "Service hub" },
      { name: "Suame Energy Works", area: "Suame, Kumasi", kind: "Service hub" },
      { name: "Takoradi Market Circle", area: "Takoradi, Western", kind: "Showroom" },
      { name: "Tamale Central Hub", area: "Tamale, Northern", kind: "Service hub" },
      { name: "Cape Coast Solar Stop", area: "Cape Coast, Central", kind: "Service hub" },
      { name: "Ho Energy Centre", area: "Ho, Volta", kind: "Service hub" },
      { name: "Koforidua Power Point", area: "Koforidua, Eastern", kind: "Showroom" },
      { name: "Sunyani Solar Yard", area: "Sunyani, Bono", kind: "Service hub" },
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
    title: "Built to keep every home powered",
    subtitle:
      "From the app on your phone to the systems behind every inverter, CGE technology keeps working even when the grid, the signal or the payment network doesn't.",
    chips: ["CGE App", "CGE Connect", "SunMap", "PayTrack"],
    cta: { label: "Explore our technology", href: "/technology" },
    image: img(photo.control, 2000),
  },

  // 10 — footprint counters
  footprint: {
    title: ["CGE Solar is building", "more than rooftops.."],
    stats: [
      { value: 2400, suffix: "+", label: "Homes powered" },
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
    stats: [
      { value: "31.2 GWh", label: "of clean electricity generated", emoji: "\u26a1" },
      { value: "More money saved", label: "every month vs grid power", emoji: "\ud83e\ude99" },
      { value: "1,200+ jobs", label: "supported across the value chain", emoji: "\ud83d\udcbc" },
      { value: "18.6 MW", label: "of solar installed", emoji: "\u2600\ufe0f" },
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
    cta: { label: "Learn more", href: "/esg" },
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
