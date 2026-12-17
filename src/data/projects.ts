
import theLayerHausImg from "../assets/images/TheLayerHaus-preview.webp";
import KitroImg from "../assets/images/KITRO-preview.webp";
import AutoStudioImg from "../assets/images/AutoStudio-preview.webp";
import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "KITRO",
    description:
      "A full-stack football jersey ecommerce platform designed to deliver a seamless shopping experience, combining product discovery, secure checkout and order management.",
    tech: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Paystack",
      "Cloudinary",
    ],
    link: "https://kitro.ng",
    image: KitroImg,
  },
  {
    title: "The Layer Haus",
    description:
      "A premium digital presence for an interior design studio, showcasing curated interiors, services and completed projects through an elegant, responsive experience.",
    tech: [
      "React",
      "TypeScript",
      "Framer Motion",
      "CSS",
    ],
    link: "https://the-layer-haus.com",
    image: theLayerHausImg,
  },
  {
    title: "AutoStudio",
    description:
      "A premium automotive website concept featuring refined visual presentation, modern layouts and an engaging browsing experience.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
    ],
    link: "https://rainbow-dusk-68a6e4.netlify.app/",
    image: AutoStudioImg,
  },
];
