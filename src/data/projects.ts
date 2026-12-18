import theLayerHausImg from "../assets/images/TheLayerHaus-preview.webp";
import KitroImg from "../assets/images/KITRO-preview.webp";
import AutoStudioImg from "../assets/images/AutoStudio-preview.webp";

import KitroStorefront from "../assets/images/kitro-storefront.webp";
import KitroProduct from "../assets/images/kitro-product.webp";
import KitroCart from "../assets/images/kitro-cart.webp";
import KitroAdmin from "../assets/images/kitro-admin.webp";
import KitroDevelopment from "../assets/images/kitro-development.webp";

import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "KITRO",
    slug: "kitro",
    description:
      "A full-stack football jersey ecommerce platform designed to deliver a seamless shopping experience, combining product discovery, secure checkout and order management.",

    overview:
      "KITRO is an online football jersey store built to make discovering and purchasing football jerseys easier. The platform brings together product discovery, jersey categories, size selection, checkout, payment processing and order management in one shopping experience.",

    role: "Founder & Full-Stack Developer",
    year: "2026",
    category: "E-commerce Platform",

    challenge:
      "Build a complete ecommerce experience for a football jersey brand, with support for different jersey categories, product variations, online payments and nationwide delivery.",

    solution:
      "I developed a full-stack ecommerce platform with a responsive storefront, product management system, order processing and payment integration. The architecture uses a relational database to manage products, variants and orders.",

    features: [
      {
        title: "Product Discovery",
        description:
          "Customers can explore current, retro and national team jerseys through an organised product catalogue.",
      },
      {
        title: "Product Variations",
        description:
          "Product variants support jersey sizes and availability, including pre-order and ready-stock products.",
      },
      {
        title: "Payment Integration",
        description:
          "Paystack integration supports online payment processing during checkout.",
      },
      {
        title: "Order Management",
        description:
          "An order management system handles customer orders and their processing status.",
      },
      {
        title: "Delivery Pricing",
        description:
          "Location-based delivery pricing allows delivery fees to be calculated according to the customer's destination.",
      },
      {
        title: "Product Management",
        description:
          "An administrative dashboard supports product creation, editing and image management.",
      },
    ],

    process: [
      {
        title: "Planning & Architecture",
        description:
          "Defined the ecommerce structure, product categories, database models and order workflow.",
      },
      {
        title: "Frontend Development",
        description:
          "Built the storefront and responsive shopping experience using Next.js and TypeScript.",
      },
      {
        title: "Backend Development",
        description:
          "Implemented application logic, database operations and product and order management using Prisma and PostgreSQL.",
      },
      {
        title: "Integrations",
        description:
          "Integrated Paystack for payments and Cloudinary for product image management.",
      },
    ],

    gallery: [
      {
        image: KitroStorefront,
        title: "The storefront",
        description:
          "A bold ecommerce homepage designed around football culture, with clear navigation and prominent product discovery.",
      },
      {
        image: KitroProduct,
        title: "Product experience",
        description:
          "A detailed product page featuring jersey imagery, product information, size selection and pre-order availability.",
      },
      {
        image: KitroCart,
        title: "Shopping cart",
        description:
          "A streamlined cart experience with quantity controls, pricing breakdown and a clear path to checkout.",
      },
      {
        image: KitroAdmin,
        title: "Admin dashboard",
        description:
          "A dedicated store management interface for managing the football jersey catalogue, monitoring inventory and tracking product availability.",
      },
    ],

    development: {
      image: KitroDevelopment,
      title: "From concept to reality.",
      description:
        "A behind-the-scenes look at the development of KITRO. From designing the storefront to building the ecommerce experience, every part of the platform was brought together through hands-on development.",
    },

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
    slug: "the-layer-haus",
    description:
      "A premium digital presence for an interior design studio, showcasing curated interiors, services and completed projects through an elegant, responsive experience.",
    tech: ["React", "TypeScript", "Framer Motion", "CSS"],
    link: "https://the-layer-haus.com",
    image: theLayerHausImg,
  },

  {
    title: "AutoStudio",
    slug: "autostudio",
    description:
      "A premium automotive website concept featuring refined visual presentation, modern layouts and an engaging browsing experience.",
    tech: ["React", "TypeScript", "Vite", "CSS"],
    link: "https://rainbow-dusk-68a6e4.netlify.app/",
    image: AutoStudioImg,
  },
];