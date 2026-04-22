export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
  collection: string;
  description: string;
  fabric: string;
  color: string;
  tags: string[];
  featured?: boolean;
  href: string;
  descr: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "tailored-ankara",
    name: "Tailored Ankara",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    category: "Ankara",
    collection: "ankara-edit",
    description:
      "A modern Ankara silhouette with a sharper structure for elevated day-to-night wear.",
    fabric: "Ankara Cotton",
    color: "Multicolor",
    tags: ["bold", "tailored", "occasion"],
    featured: true,
    href: "/products/tailored-ankara",
    descr: "Bold pattern, cleaner cut.",
  },
  {
    id: 2,
    slug: "minimal-adire",
    name: "Minimal Adire",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    category: "Modern Minimal",
    collection: "modern-minimal",
    description:
      "Clean and understated Adire styling with a soft luxury feel.",
    fabric: "Adire",
    color: "Blue",
    tags: ["minimal", "soft", "refined"],
    featured: true,
    href: "/products/minimal-adire",
    descr: "Relaxed energy, elevated finish.",
  },
  {
    id: 3,
    slug: "street-luxe-set",
    name: "Street Luxe Set",
    price: 165,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0f06ba2fe65?auto=format&fit=crop&w=1200&q=80",
    category: "Street Luxe",
    collection: "street-luxe",
    description:
      "Relaxed African streetwear styling with a more premium finish.",
    fabric: "Cotton Blend",
    color: "Black",
    tags: ["street", "layered", "modern"],
    featured: true,
    href: "/products/street-luxe-set",
    descr: "Classic ease, current shape.",
  },
  {
    id: 4,
    slug: "occasion-flow",
    name: "Occasion Flow",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    category: "Occasion Wear",
    collection: "occasion-wear",
    description:
      "A standout occasion piece designed for weddings and elegant events.",
    fabric: "Luxury Blend",
    color: "Gold",
    tags: ["wedding", "luxury", "statement"],
    featured: true,
    href: "/products/occasion-flow",
    descr: "Light, sharp, everyday cool.",
  },
];