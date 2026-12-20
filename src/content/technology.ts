import { img, photo } from "./img";

/** /technology. ALL COPY AND NUMBERS ARE PLACEHOLDERS. */
export const technology = {
  meta: {
    title: "Technology — CGE Solar",
    description:
      "How CGE Solar's connected technology works: the home app, monitoring across systems and batteries, and PayTrack for financed systems.",
  },

  // 00 — intro
  intro: {
    title: ["The technology behind", "every CGE system"],
    subtitle:
      "From the app in your hand to the systems managing panels, batteries and financing, CGE technology keeps the whole thing connected.",
    image: img(photo.control, 2000),
  },

  // the app showcase (also used on /helios)
  app: {
    eyebrow: "CGE App",
    title: ["Everything you need,", "before you need it."],
    subtitle: "Production, battery charge and support — all just a tap away.",
    items: [
      { title: "Production and usage at a glance", text: "See what your roof made today, what the house used and what went to the battery." },
      { title: "Battery and backup awareness", text: "Know your charge level and how long it will last at your current load." },
      { title: "Support and alerts", text: "Get fault alerts, service reminders and a direct line to your local team." },
    ],
    image: img(photo.app, 1400),
  },

  // 01–03 — platform features
  features: [
    {
      eyebrow: "CGE Connect",
      title: "Every system stays connected",
      text: "CGE Connect links panels, inverters and batteries, helping our teams monitor performance and keep every home running reliably.",
      image: img(photo.inverter, 1400),
      points: [
        { title: "Live visibility", text: "Track the status and output of every connected system." },
        { title: "Remote diagnostics", text: "Spot issues earlier and resolve many of them without a visit." },
        { title: "Network intelligence", text: "Use real-world performance to improve service and planning." },
      ],
    },
    {
      eyebrow: "PayTrack",
      title: "Smarter tools for financed systems",
      text: "PayTrack gives financing partners better visibility into installed systems, their output and repayment activity.",
      image: img(photo.meeting, 1400),
      points: [
        { title: "Track every system in real time", text: "Monitor output, uptime and service history." },
        { title: "Understand how each home uses power", text: "See consumption patterns and seasonal demand." },
        { title: "Keep repayment activity visible", text: "View payment status alongside operational signals." },
        { title: "Take authorised action remotely", text: "Manage alerts, service access and approved controls." },
      ],
    },
    {
      eyebrow: "SunMap",
      title: "Roof intelligence built for Ghana",
      text: "SunMap combines satellite imagery, shading analysis and local irradiance data to size a system before anyone climbs a ladder.",
      image: img(photo.city, 1400),
      points: [
        { title: "Instant roof assessment", text: "Measure usable roof area and orientation from the address alone." },
        { title: "Shading and yield modelling", text: "Predict annual output before the survey." },
        { title: "Network planning", text: "Understand demand street by street across every city we serve." },
      ],
    },
  ],

  // 04 — always on
  alwaysOn: {
    title: "The always-on platform",
    lede: "CGE Solar is always on",
    subtitle:
      "Even if the grid, the internet, your payment provider or our cloud goes down, your home keeps its power.",
    prompt: "Don't believe us? Switch something off.",
    systems: [
      { id: "grid", label: "Power grid", text: "Supplies the house when the sun is down and the battery is empty." },
      { id: "internet", label: "Internet", text: "Links the system and the app to the CGE platform." },
      { id: "payments", label: "Payment provider", text: "Handles the monthly payment on financed systems." },
      { id: "cloud", label: "Cloud services", text: "The third-party services the CGE platform runs on." },
    ],
    proof: {
      eyebrow: "Proven under load",
      text: "During the nationwide load-shedding weeks of early 2026, grid supply across whole districts was off for days at a time. CGE homes kept their lights on throughout, and not one system needed an emergency visit.",
      stats: [
        { value: "2,400+", label: "homes powered through the outage" },
        { value: "100%", label: "back to full output once supply returned" },
      ],
    },
  },
} as const;
