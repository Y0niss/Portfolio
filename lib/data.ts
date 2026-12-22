export type Project = {
  title: string;
  text: string;
  links: { label: string; url: string }[];
  /** Files in public/shots, shown when 3D isn't available */
  shots: { src: string; alt: string }[];
};

// Order matters: each project has a matching set in lib/scene.js (numbered 1 to 5).
export const projects: Project[] = [
  {
    title: "Arqen",
    text: "An online store for a clothing brand built on ancient Egypt. One button turns the whole shop from English to Arabic, left to right and back.",
    links: [{ label: "Open the store", url: "https://arqen-pi.vercel.app/" }],
    shots: [
      { src: "arqen", alt: "Arqen store home page, gold logo on dark teal" },
      { src: "arqen-ar", alt: "Arqen product page in Arabic" },
    ],
  },
  {
    title: "IT Digitalize",
    text: "Networks, servers and support for offices in Cairo and Giza. Visitors choose what they need and see an estimate before they ever call.",
    links: [{ label: "Try the calculator", url: "https://it-digitalize.online/pricing.html" }],
    shots: [{ src: "itd", alt: "IT Digitalize price calculator" }],
  },
  {
    title: "Awtad Al Fahd",
    text: "An engineering consultancy serving the Gulf. The 2025 site stands behind; the 2026 redesign in front gets you to the projects sooner.",
    links: [
      { label: "Visit the 2026 site", url: "https://awtadalfahd-ec.com" },
      { label: "See 2025", url: "https://y0niss.github.io/Awtad-Alfahd-Old/" },
    ],
    shots: [
      { src: "awtad26", alt: "Awtad Al Fahd 2026 site" },
      { src: "awtad25", alt: "Awtad Al Fahd 2025 site" },
    ],
  },
  {
    title: "Gourmet",
    text: "A restaurant menu made for the phone in your hand. Three taps from the welcome screen to the burgers.",
    links: [{ label: "Open the menu", url: "https://y0niss.github.io/Gurmet/" }],
    shots: [
      { src: "g1", alt: "Gourmet welcome screen" },
      { src: "g2", alt: "Choice of eat or drink" },
      { src: "g3", alt: "Food categories" },
    ],
  },
  {
    title: "Business Cards",
    text: "One digital card, fifteen themes. Scroll to turn the ring, then try the rest yourself.",
    links: [{ label: "Try all fifteen", url: "https://y0niss.github.io/Business-Cards/" }],
    shots: [
      { src: "c-cyberpunk", alt: "Card in the Cyberpunk theme" },
      { src: "c-vangogh", alt: "Card in the Van Gogh theme" },
    ],
  },
];

export const skills = {
  Design: "UI design, UX research, wireframes, prototypes and design systems in Figma",
  Build: "HTML, CSS, JavaScript, Next.js, PHP, WordPress and Elementor",
};

export const links = {
  whatsapp: "https://wa.me/201123674523?text=Hi!%20I%20saw%20your%20portfolio",
  phone: "+20 11 2367 4523",
  social: [
    ["GitHub", "https://github.com/Y0niss"],
    ["LinkedIn", "https://www.linkedin.com/in/ahmad-abdelsalam-91a7a5329/"],
    ["X", "https://x.com/YOUNIS_58"],
  ],
};
