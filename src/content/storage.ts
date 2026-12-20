import { img, photo } from "./img";

/** /storage — the battery & backup network page. ALL COPY AND NUMBERS ARE PLACEHOLDERS. */
export const storage = {
  meta: {
    title: "Storage & Backup — CGE Solar",
    description:
      "CGE Solar's connected battery storage: fast switchover, wide service coverage and backup built for long outages.",
  },

  // 00 — intro
  intro: {
    title: "A battery system built for daily outages",
    blocks: [
      {
        title: "Enough storage for a long evening",
        text: "CGE batteries are sized to carry a home through the hours that matter — lights, fans, fridge, Wi-Fi and a TV, from dusk until the grid returns.",
        image: img(photo.battery, 1600),
      },
      {
        title: "Switchover you never notice",
        text: "The changeover happens in under 20 milliseconds. Nothing reboots, nothing flickers, and nobody has to go outside.",
        image: img(photo.inverter, 1600),
      },
      {
        title: "A connected battery network",
        text: "Every pack reports its state of health. We use that data to plan service visits before a battery becomes a problem.",
        image: img(photo.control, 1600),
      },
    ],
  },

  // 01 — built for conditions
  built: {
    title: ["Batteries built for", "Ghanaian conditions"],
    subtitle:
      "CGE batteries are engineered for the realities of home power across Ghana — heat, humidity, dust, deep cycling and daily use.",
    points: [
      { title: "Tough enough for heat and humidity", text: "Tested for coastal salt air, harmattan dust and 40°C afternoons." },
      { title: "Holds capacity through deep cycles", text: "Designed to retain strong charge performance over thousands of cycles." },
      { title: "Validated before it reaches a roof", text: "Every pack is cycle-tested and certified before deployment." },
      { title: "Smart monitoring in every pack", text: "Connected to report charge, health and performance in real time." },
    ],
  },

  // 02 — simulator header
  simulatorHeader: { title: ["How long", "can you run?"] },

  // the simulator itself
  simulator: {
    loads: [
      { id: "essentials", label: "Essentials", detail: "Lights, Wi-Fi, fridge, fans", watts: 450 },
      { id: "family", label: "Family evening", detail: "Essentials + TV, laptops, phones", watts: 850 },
      { id: "whole", label: "Whole home", detail: "Family + AC in one room", watts: 1900 },
    ],
    capacityKwh: 10.2,
    usableShare: 0.9,
    note: "Figures are illustrative. Actual backup time varies with appliances, battery age, temperature and how full the battery was when the grid went down.",
    howItWorks: "How does it work?",
  },

  // 03 — coverage
  findUs: { title: "Find us" },
} as const;
