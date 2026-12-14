export type Project = {
  title: string;
  role: string;
  description: string;
  url: string;
  thumbnail: string;
  color: string;
  year: string;
  /** Show a live, scaled-down preview of the site instead of the thumbnail */
  embed?: boolean;
};

export const projects: Project[] = [
  {
    title: "Arqen",
    role: "UI/UX · E-commerce",
    description: "Bilingual online store for an ancient-Egypt-inspired clothing brand.",
    url: "https://arqen-pi.vercel.app/",
    thumbnail: "",
    color: "#0F2E2A",
    year: "2026",
    embed: true,
  },
  {
    title: "IT Digitalize",
    role: "UI/UX · Web",
    description: "Website for a Cairo IT company: networks, servers, CCTV and support.",
    url: "https://it-digitalize.online/",
    thumbnail: "",
    color: "#0A0F1F",
    year: "2026",
    embed: true,
  },
  {
    title: "Awtad Al Fahd",
    role: "UI/UX · Web",
    description: "Corporate website for an engineering consulting firm.",
    url: "https://awtadalfahd-ec.com",
    thumbnail:
      "https://res.cloudinary.com/o4uwuwtd/image/upload/v1793988583/AFEC-logo.png",
    color: "#1B2A41",
    year: "2026",
    embed: true,
  },
  {
    title: "Gourmet Menu",
    role: "Mobile UI",
    description: "A light, mobile-first digital restaurant menu.",
    url: "https://y0niss.github.io/Gurmet/",
    thumbnail:
      "https://res.cloudinary.com/o4uwuwtd/image/upload/v1793986442/resturant_menu.jpg",
    color: "#3B2418",
    year: "2026",
    embed: true,
  },
  {
    title: "Digital Business Cards",
    role: "Visual Design",
    description: "Shareable business cards in multiple themes.",
    url: "https://y0niss.github.io/Business-Cards/",
    thumbnail:
      "https://res.cloudinary.com/o4uwuwtd/image/upload/v1793987936/tie.png",
    color: "#2A1B3D",
    year: "2026",
    embed: true,
  },
  {
    title: "Construction Company",
    role: "Web Design",
    description: "Minimal, classic static website.",
    url: "https://y0niss.github.io/Awtad-Alfahd-Old/",
    thumbnail:
      "https://res.cloudinary.com/o4uwuwtd/image/upload/v1794144475/white-logo.webp",
    color: "#14302A",
    year: "2025",
    embed: true,
  },
];

export const skills = {
  design: ["UI Design", "UX Research", "Wireframing", "Prototyping", "Figma", "Design Systems"],
  build: ["HTML", "CSS", "JavaScript", "Next.js", "PHP", "WordPress", "Elementor"],
};

export const links = {
  whatsapp: "https://wa.me/201123674523?text=Hi!%20I%20saw%20your%20portfolio",
  email: "", // TODO: add your email
  github: "https://github.com/Y0niss",
  linkedin: "https://www.linkedin.com/in/ahmad-abdelsalam-91a7a5329/",
  x: "https://x.com/YOUNIS_58",
};
