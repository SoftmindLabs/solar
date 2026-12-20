/** /trust-centre. PLACEHOLDER POLICY COPY — have a lawyer review before launch. */
export const trust = {
  meta: {
    title: "Trust Centre — CGE Solar",
    description:
      "How CGE Solar protects personal data, uses website information and helps you exercise your data rights.",
  },
  hero: {
    eyebrow: "Trust & privacy",
    title: ["Trust", "Centre"],
    subtitle:
      "How CGE Solar protects personal data, uses website information and helps you exercise your data rights.",
  },
  policies: [
    { id: "privacy", index: "01", title: "General Privacy Notice", short: "Privacy" },
    { id: "cookies", index: "02", title: "Cookie Policy", short: "Cookies" },
    { id: "rights", index: "03", title: "Data Subject Rights", short: "Rights" },
  ],

  privacy: {
    lede: "Below you will find information about how we process your personal data (the Privacy Notice) and our use of cookies on this website.",
    sections: [
      {
        eyebrow: "Scope",
        title: "What does this Privacy Notice cover?",
        blocks: [
          { text: "The protection of personal data is important to CGE Solar, including all of its branches and affiliates in Ghana (referred to as CGE Solar, us, our or we). Safeguarding personal data is essential to everything we do, including for visitors to our websites and physical premises and other parties in contact with CGE Solar." },
          { text: "CGE Solar processes personal data when you choose to interact with us: when you visit our website and its subpages, visit our showrooms or service hubs, interact with us on social media, or exercise your rights under Ghana's Data Protection Act, 2012 (Act 843) and other applicable regulations." },
          { text: "CGE Solar acts as the data controller for the processing activities described below. Separate privacy notices may cover specific services, products, customers and financing partners where needed." },
        ],
      },
      {
        eyebrow: "Website",
        title: "The data generated when you visit",
        blocks: [
          { subheading: "When do we collect personal data?", text: "When you visit CGE Solar websites, including their subpages, your browser sends certain personal data to our web server for technical reasons." },
          { subheading: "What kind of personal data?", text: "Technical, browser and analytical information may be collected to operate the site, maintain security and continually improve our services." },
          { list: [
            "IP address",
            "Date and time of the server request",
            "Time-zone difference",
            "Subject of the request, including the specific page",
            "Operating system and access status or HTTP status code",
            "Data volume transmitted",
            "Referrer URL",
            "Browser, language and browser-software version",
            "Analytical and statistical data used to improve our services and websites",
          ] },
          { subheading: "What is the purpose?", text: "To provide the website's functionality, optimise the website, secure our information technology systems and direct visitors to relevant pages." },
          { subheading: "What is the legal basis?", text: "CGE Solar has a legitimate interest in registering and analysing activities and statistics relating to use of our website, to ensure and improve usability and related services." },
          { subheading: "Who are the recipients?", text: "We may share pseudonymised or aggregated data with third-party vendors to improve website usability and perform statistical analysis." },
          { subheading: "What is the storage period?", text: "Retention periods are based on business needs and local legal requirements. We retain personal data for as long as necessary for the purpose for which it was collected and any other permissible, related purpose." },
        ],
      },
      {
        eyebrow: "Physical visits",
        title: "At our showrooms and service hubs",
        blocks: [
          { text: "When you visit a CGE Solar location, including through video surveillance (CCTV), we may collect identification information such as your name, address, email address, phone number and organisation; your reason for visiting; and CCTV recordings." },
          { text: "We use CCTV and visitor information to maintain a high level of safety and security at our premises, on the basis of our legitimate interest in the safety of our people, customers and stock." },
          { text: "We share CCTV recordings only with the police, courts or competent national investigation authorities on the basis of a specific request. Recordings are stored for 30 days on a rolling basis." },
        ],
      },
      {
        eyebrow: "Installed systems",
        title: "Data from your solar system",
        blocks: [
          { subheading: "Product data", text: "Connected inverters and batteries report diagnostic, usage and performance information, including output, state of charge, firmware version and fault codes." },
          { subheading: "Device data", text: "Information about the phone, tablet or computer you use with our app may include IP address, device identifiers and operating system." },
          { subheading: "Location data", text: "Approximate location data may be derived from your installation address and IP address. Precise location is used only for service routing and can be turned off in your device settings." },
          { subheading: "Why we collect it", text: "To monitor system health, detect faults before they cause an outage, support warranty claims, and — on financed systems — share repayment-relevant status with your financing partner." },
        ],
      },
      {
        eyebrow: "Sources & recipients",
        title: "Where data comes from and who may receive it",
        blocks: [
          { subheading: "Where does your personal data come from?", text: "Personal data is mainly obtained from you. CGE Solar will not use it for purposes incompatible with the original purpose without your explicit consent." },
          { subheading: "Who is engaged when we process your personal data?", text: "Data may be disclosed to other entities in the CGE Solar group, external data processors such as our cloud hosting provider, relevant supervisory authorities, financing partners, and external consultants or lawyers." },
        ],
      },
      {
        eyebrow: "Transfers & security",
        title: "Safeguards across countries and systems",
        blocks: [
          { subheading: "Transfers outside Ghana", text: "Transfers take place subject to appropriate safeguards, including Standard Contractual Clauses or a specific legal basis under applicable law." },
          { subheading: "Security", text: "CGE Solar has adopted technical, legal and organisational measures that comply with applicable legislation to protect personal data from being destroyed, lost, altered or unlawfully disclosed." },
        ],
      },
      {
        eyebrow: "Contact us",
        title: "Contact the Data Protection Officer",
        blocks: [
          { text: "For privacy questions or to exercise your rights, contact the CGE Solar Data Protection Officer at dpo@cgesolar.example." },
        ],
      },
    ],
  },

  cookies: {
    lede: "This Cookie Policy explains how CGE Solar uses cookies and similar technologies when you visit our website.",
    choices: {
      title: "Your cookie choices",
      text: "Our website uses cookies and similar technologies to improve browsing, personalise content and ads, provide social media features, and analyse traffic. This policy is updated continuously, and protecting your online data is a priority for CGE Solar.",
      cta: "Manage my choices",
    },
    sections: [
      {
        index: "01 · The basics",
        title: "What are cookies?",
        blocks: [
          { text: "A cookie is a small file or tracker that is stored and read when you visit a website, use a mobile app, read an email, or install software — regardless of the type of device used." },
          { text: "When you browse a website, cookies may send information to your browser and allow it to send information back, for example a session ID or a language choice." },
          { text: "Cookies do not identify you directly. They gather information about your device, browser and interactions with the website and, in some cases, your approximate location." },
        ],
      },
      {
        index: "02 · Data",
        title: "What data is collected via cookies?",
        blocks: [
          { list: [
            "Device information, such as operating system, browser type and screen resolution",
            "IP address and general geographic location",
            "Website usage data, such as pages visited, time spent and click patterns",
            "Interaction data with our services, such as chat usage and preferences selected",
            "Advertising interaction data, such as views, clicks and conversions",
            "Login or session identifiers for authenticated users",
          ] },
          { text: "Some of this information may be linked with your account or other identifiers, and may be considered personal data under applicable laws." },
        ],
      },
      {
        index: "03 · Cookie types",
        title: "Technical cookies",
        blocks: [
          { text: "Technical cookies enable or facilitate electronic communication — detecting connection errors, maintaining website security — or provide services you specifically request, such as display preferences, saved form information and account access." },
          { text: "These cookies are necessary for the proper functioning of our website. You may not object to their use and your consent is not required, as services on our website rely on them." },
        ],
      },
      {
        index: "04 · Cookie types",
        title: "Social cookies",
        blocks: [
          { text: "Social cookies are used for advertising and analytics, including showing you CGE Solar ads when you are connected to social networks, and helping us understand engagement with those ads." },
          { text: "They also make the website more interactive by allowing social-network interaction and embedded content, such as videos. The use and storage of social cookies is subject to your consent." },
        ],
      },
      {
        index: "05 · Cookie types",
        title: "Third-party cookies",
        blocks: [
          { text: "We may use cookies provided by third-party analytics, advertising or service providers. These cookies help us analyse site usage, measure ad effectiveness, or deliver content through embedded elements." },
          { text: "We recommend reviewing the privacy and cookie practices of these providers directly, as they may collect and process personal data according to their own policies." },
        ],
      },
    ],
  },

  rights: {
    lede: "Depending on applicable law, you have the right to:",
    list: [
      "Request information about the personal data we process",
      "Rectify your personal data",
      "Request erasure of your personal data, subject to legal limitations",
      "Object to or restrict processing",
      "Object unconditionally to processing for direct marketing",
      "Withdraw consent at any time",
      "Request data portability",
    ],
    complaints: {
      title: "Complaints",
      text: "You may lodge a complaint with the Data Protection Commission of Ghana, or with the data protection authority in your country of residence.",
      authorities: ["Ghana — DPC", "Nigeria — NDPC", "Côte d'Ivoire — ARTCI", "Togo — IPDCP"],
    },
    contact: {
      title: "Contact the Data Protection Officer",
      text: "For privacy questions or to exercise your rights, contact the CGE Solar Data Protection Officer.",
      email: "dpo@cgesolar.example",
    },
  },
} as const;
