import { img, photo } from "./img";

export type Article = {
  slug: string;
  source: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  external?: string;
  kind: "news" | "blog";
  body?: { heading?: string; lead?: boolean; text: string }[];
};

/** /news and /news/[slug]. ALL COPY, DATES AND QUOTES ARE PLACEHOLDERS. */
export const news = {
  meta: {
    title: "News & Blog — CGE Solar",
    description: "The latest coverage of CGE Solar's rooftop solar and home battery network across Ghana.",
  },
  header: { title: "Newsroom" },
  tabs: ["News", "Blog"],
  teaser: { title: "News & Blog", viewAll: "View all" },

  articles: [
    {
      slug: "cge-solar-appoints-group-cfo",
      source: "CGE Solar",
      date: "Sep 25, 2026",
      kind: "news",
      title: "CGE Solar strengthens leadership team with appointment of Ama Darko as Group CFO",
      summary:
        "CGE Solar appoints Ama Darko, a finance leader with two decades across energy and banking, as Group Chief Financial Officer.",
      image: img(photo.meeting, 1600),
      body: [
        {
          lead: true,
          text: "CGE Solar has appointed Ama Darko as Group Chief Financial Officer, bringing two decades of finance and leadership experience as the company continues to scale its rooftop solar and home battery business across Ghana.",
        },
        {
          lead: true,
          text: "Ama has held senior leadership roles across energy infrastructure and commercial banking, with extensive experience in strategic finance, capital raising, treasury and corporate governance.",
        },
        {
          heading: "Accra, Ghana — September 25, 2026",
          text: "CGE Solar, one of Ghana's leading residential solar companies, today announced the appointment of Ama Darko as Group Chief Financial Officer (CFO).",
        },
        {
          text: "Ama joins CGE Solar with twenty years of finance and general management experience across energy infrastructure, development finance and commercial banking. Her career spans strategic and operational finance, project finance, treasury, corporate governance and performance management across multiple markets.",
        },
        {
          text: "Prior to joining CGE Solar, Ama held senior finance leadership roles at two pan-African energy developers and a tier-one Ghanaian bank. Over her career she has helped arrange more than USD 400 million in equity and debt financing for energy projects across West Africa.",
        },
        {
          text: "As Group CFO, Ama will lead the finance function and support the company's long-term financial strategy as it expands across Ghana. Her responsibilities include financial planning and performance, capital allocation, treasury, governance and financing, while supporting continued investment in warehousing, training and service infrastructure.",
        },
        {
          heading: "Kwame Mensah, Founder & Chairman of CGE Solar, said:",
          text: "“Ama brings a depth of financial and strategic leadership that will be highly valuable as we continue to scale. Her experience across project finance, treasury and governance will strengthen our capabilities and support the next phase of our growth across Ghana.”",
        },
        {
          heading: "Ama Darko, Group Chief Financial Officer, said:",
          text: "“CGE Solar has built an exceptional platform at the intersection of energy, finance and technology, with the scale and ambition to change how Ghanaian homes are powered. I am excited to join at such an important point in its development.”",
        },
        {
          heading: "About CGE Solar",
          text: "CGE Solar designs, installs and maintains rooftop solar and home battery systems across Ghana. With more than 2,400 homes powered, 18.6 MW installed and 42 service hubs, the company is building the service network that keeps clean power running for decades. For more information, visit www.cgesolar.example.",
        },
      ],
    },
    {
      slug: "panel-partner-expands-ghana-supply",
      source: "CGE Solar",
      date: "Sep 11, 2026",
      kind: "news",
      title:
        "World's largest panel manufacturer partners with CGE Solar to accelerate rooftop solar across Ghana",
      summary:
        "A new supply partnership secures tier-1 panel volumes for Ghanaian homes and brings local warehousing to Tema.",
      image: img(photo.warehouse, 1600),
      body: [
        {
          lead: true,
          text: "CGE Solar has signed a multi-year supply partnership with one of the world's largest solar panel manufacturers, securing tier-1 module volumes for the Ghanaian residential market.",
        },
        {
          heading: "Tema, Ghana — September 11, 2026",
          text: "The agreement brings dedicated warehousing to Tema, shortening lead times for homeowners from several weeks to a matter of days and reducing exposure to shipping volatility.",
        },
        {
          text: "Under the partnership, CGE Solar becomes an authorised installation partner for the manufacturer's residential range in Ghana, with direct technical support, extended warranty handling in-country, and installer certification delivered through CGE Academy.",
        },
        {
          text: "The two companies will also co-fund a local testing facility to validate module performance under harmattan dust loading and coastal humidity — conditions that standard test certificates do not capture.",
        },
        {
          heading: "About CGE Solar",
          text: "CGE Solar designs, installs and maintains rooftop solar and home battery systems across Ghana. For more information, visit www.cgesolar.example.",
        },
      ],
    },
    {
      slug: "cge-solar-appoints-chief-development-officer",
      source: "CGE Solar",
      date: "Aug 12, 2026",
      kind: "news",
      title:
        "CGE Solar appoints Yaw Boateng as Chief Development Officer to strengthen product and installation scale-up",
      summary:
        "A new development lead to take the Helios range and CGE's installation capacity through its next phase of growth.",
      image: img(photo.engineer, 1600),
      body: [
        {
          lead: true,
          text: "CGE Solar has appointed Yaw Boateng as Chief Development Officer, with responsibility for product development and installation scale-up across Ghana.",
        },
        {
          heading: "Accra, Ghana — August 12, 2026",
          text: "Yaw joins from a regional engineering, procurement and construction firm where he led residential and commercial solar delivery across three West African markets.",
        },
        {
          text: "In his new role he will lead the Helios product roadmap, supplier qualification and the standardisation of installation methods across every CGE service hub, with a focus on cutting install time without cutting quality.",
        },
        {
          heading: "About CGE Solar",
          text: "CGE Solar designs, installs and maintains rooftop solar and home battery systems across Ghana. For more information, visit www.cgesolar.example.",
        },
      ],
    },
    {
      slug: "",
      source: "Citi Newsroom",
      date: "Jul 7, 2026",
      kind: "news",
      external: "#",
      title: "CGE Solar capitalising on higher demand for home solar in Ghana",
      summary: "Rising tariffs and unreliable supply are pushing Ghanaian households toward rooftop solar.",
      image: img(photo.city, 1200),
    },
    {
      slug: "",
      source: "Joy Business",
      date: "Jul 9, 2026",
      kind: "news",
      external: "#",
      title: "2,400 homes and counting: inside CGE Solar's plan to put a battery in every Ghanaian home",
      summary: "How a small Accra installer became a national service network.",
      image: img(photo.rooftopInstall, 1200),
    },
    {
      slug: "",
      source: "B&FT",
      date: "Aug 7, 2026",
      kind: "news",
      external: "#",
      title: "CGE Solar expands service network with new regional hub in Tamale",
      summary: "The company's first northern hub cuts response times for customers in five regions.",
      image: img(photo.warehouse, 1200),
    },
    {
      slug: "",
      source: "CGE Solar",
      date: "Jul 21, 2026",
      kind: "blog",
      external: "#",
      title: "How many panels does a Ghanaian home actually need?",
      summary: "A plain-language guide to sizing a system from your last three ECG bills.",
      image: img(photo.panelCloseup, 1200),
    },
    {
      slug: "",
      source: "CGE Solar",
      date: "Jul 15, 2026",
      kind: "blog",
      external: "#",
      title: "Dumsor-proofing your home: what to put on backup, and what to leave off",
      summary: "Which circuits are worth the battery capacity, and which ones quietly drain it.",
      image: img(photo.battery, 1200),
    },
    {
      slug: "",
      source: "CGE Solar",
      date: "Jun 1, 2026",
      kind: "blog",
      external: "#",
      title: "Harmattan season: why cleaning your panels matters more than you think",
      summary: "Dust can cost a system a fifth of its output. Here is how often to wash it.",
      image: img(photo.rooftopWide, 1200),
    },
  ] as Article[],
} as const;

export const findArticle = (slug: string) => news.articles.find((a) => a.slug === slug && a.body);
export const publishedArticles = news.articles.filter((a) => a.slug && a.body);
