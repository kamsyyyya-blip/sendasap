export const siteConfig = {
  name: "SendAsap",
  legalName: "SendAsap Procurement and Logistics",
  founder: "Ajayi Funmilola Ifeoluwa",
  description:
    "International procurement and logistics from Lagos, Nigeria. SendAsap sources products worldwide and ships from China, Turkey, the USA, the UK and Vietnam to your door.",
  location: {
    city: "Lagos",
    area: "Ipaja",
    address: "Ipaja, Lagos, Nigeria",
    landmark: "Also operating near Ayobo Market along Ipaja Road.",
  },
  contact: {
    // Phone is a placeholder until the company supplies it.
    whatsapp: "2348144374266",
    whatsappDisplay: "+234 814 437 4266",
    phone: null as string | null,
    email: "salesatsendasapinternational@gmail.com" as string | null,
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const placeholderContact = "Details coming soon";

export function whatsappHref(
  message = "Hello SendAsap, I would like to make an enquiry about procurement and shipping.",
): string {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/coaching", label: "Business Coaching" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceIcon =
  | "procurement"
  | "ship"
  | "plane"
  | "truck"
  | "bike"
  | "coaching";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  icon: ServiceIcon;
  image?: string;
  imageAlt?: string;
};

export const services: Service[] = [
  {
    slug: "international-procurement",
    title: "International Procurement",
    short:
      "We find, verify and negotiate with suppliers on your behalf.",
    description:
      "Tell us the product, specifications and quantity you need. Our team researches suppliers, compares options and confirms the details with you before you commit your money.",
    benefits: [
      "Supplier sourcing and comparison",
      "Specification and sample coordination",
      "A clear quote before ordering",
    ],
    icon: "procurement",
    image: "/images/warehouse.jpg",
    imageAlt:
      "Organised warehouse shelving stacked with packaged goods ready for dispatch",
  },
  {
    slug: "overseas-shipping",
    title: "Overseas Shipping",
    short:
      "Shipping and consolidation from China, Turkey, the USA, the UK and Vietnam to Lagos.",
    description:
      "We coordinate your goods from the supplier to Nigeria, whether the origin is China, Turkey, the United States, the United Kingdom or Vietnam, keeping you informed through handover, international transit and clearing in Lagos.",
    benefits: [
      "Consolidation across suppliers",
      "Lagos clearing coordination",
      "Status updates along the way",
    ],
    icon: "ship",
    image: "/images/shanghai-terminal.jpg",
    imageAlt: "Container ship docked at a busy international terminal",
  },
  {
    slug: "international-freight",
    title: "International & Express Freight",
    short: "Air and express options when speed matters.",
    description:
      "For urgent stock, samples or high-value goods, we arrange express international freight with careful handling from pickup to delivery.",
    benefits: [
      "Air express options",
      "Time-sensitive consignments",
      "Door-to-door coordination",
    ],
    icon: "plane",
    image: "/images/air-cargo.jpg",
    imageAlt: "Cargo aircraft being loaded with freight pallets",
  },
  {
    slug: "ground-shipping",
    title: "Ground Shipping",
    short: "Reliable road freight across Nigeria.",
    description:
      "Interstate and local ground shipping for goods that do not need air freight. We plan a practical route and coordinate handover at both ends.",
    benefits: [
      "Interstate movement",
      "Cost-effective for bulky goods",
      "Lagos delivery coordination",
    ],
    icon: "truck",
  },
  {
    slug: "same-day-delivery",
    title: "Same-Day Lagos Pickup & Delivery",
    short: "Fast dispatch across Lagos for urgent items.",
    description:
      "Book a pickup and delivery within Lagos for documents, samples or small parcels. We move quickly and confirm handover with you.",
    benefits: [
      "Lagos-wide dispatch",
      "Pickup and delivery",
      "Delivery confirmation",
    ],
    icon: "bike",
    image: "/images/lagos-street.jpg",
    imageAlt: "Street scene in Lagos, Nigeria with shops and busy road traffic",
  },
  {
    slug: "importation-coaching",
    title: "Importation & E-commerce Coaching",
    short: "Practical guidance for new and growing importers.",
    description:
      "Learn how sourcing, shipping and e-commerce fit together from a team doing the work in Lagos. We explain the moving parts without jargon or unrealistic promises.",
    benefits: [
      "Sourcing fundamentals",
      "Shipping and clearing basics",
      "E-commerce direction",
    ],
    icon: "coaching",
  },
];

export const serviceOptions = [
  ...services.map((service) => service.title),
  "Not sure yet",
] as const;

export const shippingOrigins = [
  "China",
  "Turkey",
  "USA",
  "UK",
  "Vietnam",
] as const;

export const trustPoints = [
  { icon: "procurement", label: "International procurement" },
  { icon: "ship", label: "Multi-country shipping" },
  { icon: "truck", label: "Reliable delivery" },
  { icon: "coaching", label: "Business support" },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share the product, quantity, origin and destination through our quote form or WhatsApp. A supplier link helps if you have one.",
    icon: "chat",
  },
  {
    number: "02",
    title: "We source your products",
    description:
      "We check suppliers, compare options and confirm specifications, then come back with a clear quote.",
    icon: "search",
  },
  {
    number: "03",
    title: "We arrange shipping",
    description:
      "Once you approve, we coordinate pickup, consolidation and the right freight route to Lagos.",
    icon: "ship",
  },
  {
    number: "04",
    title: "Receive your delivery",
    description:
      "We handle clearing and delivery in Lagos, or coordinate the next leg for interstate ground shipping.",
    icon: "package",
  },
] as const;

export const whyChoose = [
  {
    title: "Simplified international sourcing",
    description:
      "One team between you and suppliers abroad, with the back-and-forth handled for you.",
  },
  {
    title: "Support for individuals and businesses",
    description:
      "Single orders, retail stock or wholesale quantities are all welcome.",
  },
  {
    title: "Multiple shipping options",
    description:
      "Air express, sea cargo and ground shipping, matched to your goods and timeline.",
  },
  {
    title: "Procurement assistance",
    description:
      "Supplier checks, product details and pricing conversations before you commit.",
  },
  {
    title: "Business coaching",
    description:
      "Practical importation and e-commerce guidance for people building something.",
  },
] as const;

export const coachingTopics = [
  {
    title: "Importation fundamentals",
    description:
      "How importing works, what documents matter and how to plan a first order without guesswork.",
  },
  {
    title: "International supplier sourcing",
    description:
      "Where to look, how to compare suppliers, and what to confirm before sending money abroad.",
  },
  {
    title: "Product research",
    description:
      "Choosing products with real demand, checking quality, and understanding the full landed cost.",
  },
  {
    title: "Shipping and logistics basics",
    description:
      "Freight modes, consolidation, clearing and final delivery in Nigeria, explained in plain language.",
  },
  {
    title: "E-commerce business guidance",
    description:
      "Turning imported stock into a retail or online business with sensible margins and repeatable sourcing.",
  },
] as const;

export const faqs = [
  {
    question: "Which countries do you ship from?",
    answer:
      "We coordinate shipping from China, Turkey, the USA, the UK and Vietnam to Nigeria. If your supplier is in another country, tell us the origin and we will confirm what is possible.",
  },
  {
    question: "What do you need to prepare a quote?",
    answer:
      "The product, estimated quantity, origin country, destination and your timeline. A supplier link or photos help, but they are not required.",
  },
  {
    question: "Do you deliver outside Lagos?",
    answer:
      "Ground shipping can be arranged beyond Lagos. Tell us the destination in your request and we will confirm what is possible.",
  },
  {
    question: "Is there a minimum order?",
    answer:
      "It depends on the supplier and the product. We will tell you honestly if a supplier has a minimum before you order.",
  },
  {
    question: "Do you offer coaching for new importers?",
    answer:
      "Yes. We cover importation fundamentals, supplier sourcing, product research, shipping basics and e-commerce guidance. No fixed packages or prices are published yet; contact us to discuss what you need.",
  },
] as const;
