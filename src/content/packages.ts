import { img, photo } from "./img";

/**
 * /packages — the six home system tiers.
 *
 * ess.jpg covers the first three tiers: they are the same single-storey
 * build, differing only in panel, inverter and battery size.
 *
 * Specs, appliance lists, prices and warranty are transcribed from the CGE
 * package artwork. Prices are shown with site.currency; the artwork writes
 * them as "Ghc".
 */
export const packages = {
  meta: {
    title: "Packages — CGE Solar",
    description:
      "Six CGE Solar home packages, from the 2.5 kWp Entry Tier to the 15 kWp Premium Tier — panels, inverter, battery, what each one runs and what it costs.",
  },

  hero: {
    title: ["Find the system", "that fits your home"],
    subtitle:
      "Every package is sized for 24/7 power, installed and maintained by CGE teams, and covered by a 5–10 year warranty.",
    image: img(photo.rooftopInstall, 2000),
  },

  intro: {
    title: "Six tiers, one standard of work",
    subtitle:
      "Pick by the home you live in and the appliances you run. Not sure which fits? Book a free survey and we will size it for you.",
  },

  // Each tier's `id` is the anchor other pages link to, e.g. /packages#entry-tier
  tiers: [
    {
      id: "entry-tier",
      image: "/ess.jpg",
      name: "Entry Tier",
      home: "2 bedroom house",
      specs: [
        { value: "2.5", unit: "kWp", label: "PV panels" },
        { value: "5", unit: "kW", label: "Inverter" },
        { value: "5", unit: "kWh", label: "Battery" },
      ],
      runs: "1 fridge, lights, sockets and more",
      price: "36,450",
    },
    {
      id: "standard-tier",
      image: "/ess.jpg",
      name: "Standard Tier",
      home: "2 bedroom house",
      specs: [
        { value: "5", unit: "kWp", label: "PV panels" },
        { value: "6", unit: "kW", label: "Inverter" },
        { value: "10", unit: "kWh", label: "Battery" },
      ],
      runs: "1 fridge, lights, sockets and more",
      price: "58,500",
    },
    {
      id: "standard-plus-tier",
      image: "/ess.jpg",
      name: "Standard Plus Tier",
      home: "2 bedroom house",
      specs: [
        { value: "7.4", unit: "kWp", label: "PV panels" },
        { value: "8", unit: "kW", label: "Inverter" },
        { value: "15", unit: "kWh", label: "Battery" },
      ],
      runs: "1 fridge, AC, lights, sockets, washing machine and more",
      price: "82,500",
    },
    {
      id: "intermediate-tier",
      image: "/intermediate.jpg",
      name: "Intermediate Tier",
      home: "2 bedroom house",
      specs: [
        { value: "10", unit: "kWp", label: "PV panels" },
        { value: "12", unit: "kW", label: "Inverter" },
        { value: "25", unit: "kWh", label: "Battery" },
      ],
      runs: "2 ACs, 1 fridge, water pump, lights and more",
      price: "107,435",
    },
    {
      id: "advanced-tier",
      image: "/advanced.jpg",
      name: "Advanced Tier",
      home: "3–4 bedroom house",
      specs: [
        { value: "12", unit: "kWp", label: "PV panels" },
        { value: "15", unit: "kW", label: "Inverter" },
        { value: "30", unit: "kWh", label: "Battery" },
      ],
      runs: "3 ACs, 2 fridges, 1 water pump, lights and more",
      price: "126,000",
    },
    {
      id: "premium-tier",
      image: "/premium.jpg",
      name: "Premium Tier",
      home: "4–6 bedroom house",
      specs: [
        { value: "15", unit: "kWp", label: "PV panels" },
        { value: "15", unit: "kW", label: "Inverter" },
        { value: "50", unit: "kWh", label: "Battery" },
      ],
      runs: "5 ACs, 2 fridges, 2 water pumps, lights and more",
      price: "202,500",
    },
  ],

  warranty: "5–10 yr warranty",
  powerLine: "power for your",
  getLabel: "What you get",
  runsLabel: "Runs",
  // Each card appends ?package=<id>, which the contact form reads to open with
  // that tier already written into the message.
  cta: { label: "Book free survey", href: "/contact" },
  note: "Prices are indicative and cover supply and installation. Final pricing depends on your roof, load profile and site survey.",
} as const;
