export type Stage = {
  id: string;
  label: string;
  short: string;
  heading: string;
  accent: string;
  description: string;
  image?: string;
  alt?: string;
  caption: string;
  x: number;
  y: number;
};

export const stages: readonly Stage[] = [
  {
    id: "kitchen-waste", label: "Kitchen waste", short: "Kitchen",
    heading: "Every scrap has a future.", accent: "It begins at home.",
    description: "Vegetable peels. Fruit scraps. Yesterday’s leftovers. What remains after a meal can be the beginning of something valuable. Keeping suitable organic waste separate is the first small act in a much bigger cycle.",
    image: "kitchen-waste.webp", alt: "Vegetable scraps being swept from a chopping board into a kitchen waste bag",
    caption: "A small everyday action. A whole new possibility.", x: 22, y: 17,
  },
  {
    id: "segregation", label: "AI-powered segregation", short: "Segregation",
    heading: "The right waste.", accent: "In the right place.",
    description: "Better sorting begins at the source. Our proposed approach separates wet, dry and domestic hazardous waste. Only suitable, uncontaminated organic material continues into the biogas stream.",
    image: "waste-segregation.webp", alt: "A person separating plastic bottles into a recycling container",
    caption: "Human care, supported by thoughtful technology.", x: 53, y: 19,
  },
  {
    id: "biogas", label: "Biogas production", short: "Biogas",
    heading: "Nature meets technology.", accent: "Unlocking organic potential.",
    description: "Inside an oxygen-free digester, microorganisms break down suitable organic waste. This natural process creates two valuable outputs: energy-rich biogas and nutrient-containing digestate.",
    image: "biogas-facility.webp", alt: "A real anaerobic digestion and composting facility in Sundern, Germany, seen from above",
    caption: "One biological process. Two valuable pathways.", x: 83, y: 27,
  },
  {
    id: "renewable-energy", label: "Renewable energy", short: "Energy",
    heading: "Power from what we discard.", accent: "A cleaner tomorrow.",
    description: "Recovered biogas can fuel cooking and generate electricity. With appropriate purification and upgrading, it can become biomethane for wider energy applications — putting the energy in organic waste to work.",
    image: "renewable-energy.webp", alt: "Blue flames burning beneath a cooking pot on a gas stove; illustrative of a potential biogas application",
    caption: "From the kitchen. To the energy that powers it.", x: 85, y: 62,
  },
  {
    id: "organic-compost", label: "Organic compost", short: "Compost",
    heading: "Give back to the earth.", accent: "Nutrients become nourishment.",
    description: "The story continues with digestate. Through appropriate treatment, stabilization and quality checks, it can become organic fertilizer or a useful soil amendment, returning nutrients and organic matter to the land.",
    image: "organic-compost.webp", alt: "A gardener’s gloved hands examining rich soil in a garden",
    caption: "Treated with care. Returned with purpose.", x: 54, y: 79,
  },
  {
    id: "farmers", label: "Farmers & food", short: "Farmers",
    heading: "Better soil. Better harvests.", accent: "Growing a greener future.",
    description: "Used responsibly, organic fertilizer can support soil health and nourish crops. Farmers carry the cycle forward — growing the food that finds its way back to our kitchens.",
    image: "farmers-agriculture.webp", alt: "An Indian farmer wearing a white turban, standing in an agricultural field in Amaravati",
    caption: "The land gives. We give back.", x: 20, y: 75,
  },
  {
    id: "reports", label: "Reports & impact", short: "Reports",
    heading: "Make every contribution count.", accent: "Measure. Learn. Improve.",
    description: "A digital feedback layer connects the whole journey. Tracking collection, sorting, energy recovery and fertilizer production can help communities and partners understand what works — and what can work better.",
    caption: "Better information. More informed action.", x: 10, y: 47,
  },
];

export const stageNumber = (index: number) => String(index + 1).padStart(2, "0");
