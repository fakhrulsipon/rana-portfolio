// All personal content lives here. Edit this file to update the site.

export const CONTENT = {
  name: "Rana",
  firstName: "Rana",
  lastName: "",
  initials: "RN",
  role: "Full Stack & CMS Developer",
  tagline:
    "Full stack developer who also builds on CMS platforms. I design and build clean, fast websites, online stores and web apps that help businesses grow online, from the first sketch to launch day.",
  available: "Available for freelance & full-time",

  email: "mdhelalu6269@gmail.com",
  phoneDisplay: "+880 1317-686169",
  phoneHref: "tel:+8801317686169",
  whatsapp: "https://wa.me/8801317686169",

  photo: "/images/rana.webp",
  avatar: "/images/rana-card.webp",

  // Small badges under the hero buttons
  tools: [
    { short: "FS", name: "Full stack" },
    { short: "CMS", name: "CMS sites" },
    { short: "Sh", name: "Online stores" },
    { short: "UI", name: "Responsive UI" },
  ],

  // Floating labels beside the hero photo
  heroChips: [
    { icon: "</>", label: "Full Stack Developer" },
    { icon: "CMS", label: "CMS Developer" },
  ],

  // Endless sideways strip
  skills: ["Full Stack Development", "CMS Development", "WordPress", "Shopify", "E-commerce Stores", "Responsive Websites", "Web Apps"],

  projects: [
    {
      name: "Maison Duo",
      kind: "Fashion e-commerce store",
      summary:
        "An online fashion store for womenswear and menswear, with collections, bestsellers, product search and a smooth path from browsing to checkout, for a brand that sells online and in-store.",
      tags: ["Online store", "Collections & search", "Promotions"],
      url: "https://maisonduo.co/",
      domain: "maisonduo.co",
      image: "/work/maisonduo.webp",
    },
    {
      name: "Coral Concept Store",
      kind: "Designer fashion store",
      summary:
        "A designer fashion store that ships worldwide, with shopping by designer, category and occasion, a maternity line, a wishlist and a clean, image-led layout.",
      tags: ["Online store", "Shop by occasion", "Worldwide shipping"],
      url: "https://coralconceptstore.com/",
      domain: "coralconceptstore.com",
      image: "/work/coral.webp",
    },
    {
      name: "Ryan 360°",
      kind: "Real estate & wealth advisory",
      summary:
        "A premium website for a Kolkata firm offering real estate, plot booking, wealth management, legal documentation and home loan help under one roof, built to book 1-on-1 consultations.",
      tags: ["Custom build", "Consultation booking", "Blog"],
      url: "https://ryan360realty.com/",
      domain: "ryan360realty.com",
      image: "/work/ryan360.webp",
    },
    {
      name: "Invest Cube Realtors",
      kind: "Real estate · Property listings",
      summary:
        "A property website for a real estate and property management company in Kolkata, with property listings, news, search and visit booking for buyers and investors.",
      tags: ["CMS website", "Property listings", "Visit booking"],
      url: "https://investcube.in/",
      domain: "investcube.in",
      image: "/work/investcube.webp",
    },
  ],

  process: [
    {
      title: "Plan",
      text: "We agree on the goal, the pages and the features that matter most, so the build starts with a clear map.",
    },
    {
      title: "Design",
      text: "Layouts and components designed mobile-first, so the site looks sharp and reads well on every screen.",
    },
    {
      title: "Develop",
      text: "A custom full stack build or a CMS site, whichever fits the job best, built and reviewed in small steps.",
    },
    {
      title: "Launch & support",
      text: "Tested, optimised for speed and SEO, deployed live, and looked after once real visitors arrive.",
    },
  ],

  about: [
    "I'm Rana, a full stack developer and CMS developer. I build custom websites and web apps from the interface to the server and the database, and I also build and customise sites and online stores on CMS platforms like WordPress and Shopify.",
    "That means I can pick the right tool for each project: a custom build when you need something unique, or a CMS site you can update yourself. I care about clean code, responsive layouts and the small details that make a site feel finished.",
  ],
  aboutClosing: "Got a website, online store or web app in mind? I'd love to hear about it.",
  aboutCaption: "Full stack · CMS · Web",
  strengths: ["Full stack development", "CMS development", "Responsive design"],

  stackGroups: [
    { label: "Full stack", items: ["Custom websites", "Web apps", "APIs & databases", "Admin dashboards"] },
    { label: "CMS", items: ["WordPress sites", "Shopify stores", "Theme customisation", "Easy content editing"] },
    { label: "E-commerce", items: ["Product catalogues", "Collections & filters", "Checkout setup", "Promotions"] },
    { label: "Quality", items: ["Mobile-first design", "Speed", "SEO-ready", "Launch & support"] },
  ],

  // Small texts used around the site
  repoLabel: "rana/client-website · release v1.8.0",
  loaderLabel: "npm run build · rana",
} as const;

export type Project = (typeof CONTENT.projects)[number];
