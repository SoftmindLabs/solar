import { img, photo } from "./img";

/** /contact. ALL CONTACT DETAILS AND ANSWERS ARE PLACEHOLDERS. */
export const support = {
  meta: {
    title: "Contact — CGE Solar",
    description:
      "Talk to CGE Solar about a new system, a quote for your home, or help with an installation. Send a message and the right team will come back to you.",
  },
  hero: {
    title: "Let's talk.",
    subtitle: "Tell us what you need and the right CGE Solar team will come back to you.",
    image: img(photo.installerCrew, 2000),
  },

  form: {
    title: "Send us a message",
    regions: ["Greater Accra", "Ashanti", "Western", "Central", "Northern", "Volta", "Eastern", "Bono"],
    reasons: [
      "Buying a solar system",
      "Battery and backup",
      "Product or service support",
      "Commercial or business enquiry",
      "Partnership or dealership",
      "Media & press",
      "Something else",
    ],
    submit: "Submit",
  },

  documents: {
    title: "Product support",
    items: [
      { title: "Owner manuals", text: "Setup, operation and care instructions for every CGE system." },
      { title: "Warranty policies", text: "Coverage details, warranty terms and claim guidance for each product." },
      { title: "Quality policy", text: "How we keep our products safe, reliable and consistently up to standard." },
    ],
  },

  teams: {
    title: "Talk to your local team",
    subtitle: "Customers get the fastest answer from the team covering their region.",
    labels: { call: "Call centre", whatsapp: "WhatsApp", email: "Email" },
    offices: [
      { region: "Greater Accra", phone: "+233 30 000 0001", whatsapp: "+233 20 000 0001", email: "accra@cgesolar.example" },
      { region: "Ashanti", phone: "+233 32 000 0002", whatsapp: "+233 20 000 0002", email: "kumasi@cgesolar.example" },
      { region: "Western & Central", phone: "+233 31 000 0003", whatsapp: "+233 20 000 0003", email: "takoradi@cgesolar.example" },
      { region: "Northern", phone: "+233 37 000 0004", whatsapp: "+233 20 000 0004", email: "tamale@cgesolar.example" },
    ],
  },

  faq: {
    title: "Frequently asked questions",
    subtitle: "Quick answers about CGE systems, batteries, ownership and support.",
    items: [
      {
        q: "What is CGE Solar?",
        a: "CGE Solar designs, installs and maintains rooftop solar and home battery systems across Ghana, with its own trained installation crews and a national service network.",
      },
      {
        q: "How does the battery backup work?",
        a: "Your panels charge the battery during the day. When grid supply drops, the inverter switches the house over in under 20 milliseconds — fast enough that nothing in the house reboots.",
      },
      {
        q: "Which parts of Ghana do you cover?",
        a: "We operate in Greater Accra, Ashanti, Western, Central, Northern, Volta, Eastern and Bono, with 42 service hubs and 18 showrooms.",
      },
      {
        q: "How do I get in touch?",
        a: "Call your regional team on the numbers above, send a message through this page, or email info@cgesolar.com.",
      },
      {
        q: "What system sizes do you offer?",
        a: "Systems from 3 kW to 15 kW for homes, and larger builds for small businesses. Every system is sized from your last three electricity bills and a roof survey.",
      },
      {
        q: "How does solar cut my bill?",
        a: "Your roof covers most of what the house uses during daylight, so you buy far less from the grid. Most of our customers see 70–90% of their bill disappear.",
      },
      {
        q: "Can I finance a system?",
        a: "Yes. We offer a solar loan, an upfront purchase and a lease, with terms from 5 to 20 years. All financing is subject to approval by our partners.",
      },
      {
        q: "What support do I get after installation?",
        a: "Remote monitoring, scheduled maintenance, genuine spare parts and a regional service team. We usually see a fault before you do.",
      },
      {
        q: "How long does installation take?",
        a: "Most home systems are installed in a single day, after a survey and design visit. Grid paperwork and inspection can add a week or two.",
      },
      {
        q: "What happens in the rainy season?",
        a: "Output drops on heavily overcast days but does not stop. Systems are sized against a full year of weather, not the best month.",
      },
      {
        q: "How can I work with CGE Solar?",
        a: "Explore careers and partnership opportunities on this site, or follow us on LinkedIn.",
      },
    ],
    more: "View more",
  },
} as const;
