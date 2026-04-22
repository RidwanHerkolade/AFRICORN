
import {
  Music2,
  PinIcon,
  Sparkles,
  Heart,
  Layers3,
  ShoppingBag,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaPinterestP,
} from "react-icons/fa";

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "TikTok", href: "https://tiktok.com", icon: FaTiktok },
  { label: "Pinterest", href: "https://pinterest.com", icon: FaPinterestP },
];

export const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Products", href: "/products" },
  { label: "AI Showroom", href: "/showroom" },
  { label: "Saved Looks", href: "/saved" },
];

export const collectionLinks = [
  { label: "Ankara Edit", href: "/collections/ankara-edit" },
  { label: "Street Luxe", href: "/collections/street-luxe" },
  { label: "Occasion Wear", href: "/collections/occasion-wear" },
  { label: "Modern Minimal", href: "/collections/modern-minimal" },
];

export const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
export const quickActions = [
  {
    title: "Browse collections",
    description: "Explore curated African fashion edits.",
    href: "/collections",
    icon: Layers3,
  },
  {
    title: "Shop products",
    description: "Discover standout looks and signature pieces.",
    href: "/products",
    icon: ShoppingBag,
  },
  {
    title: "Try AI showroom",
    description: "Generate a styled concept from your preferences.",
    href: "/showroom",
    icon: Sparkles,
  },
  {
    title: "Saved looks",
    description: "Keep track of pieces and concepts you love.",
    href: "/saved",
    icon: Heart,
  },
];