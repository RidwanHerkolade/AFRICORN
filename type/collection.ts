export type Collection = {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

export const collections: Collection[] = [
  {
    id: 1,
    slug: "ankara-edit",
    title: "Ankara Edit",
    description:
      "Modern Ankara pieces with cleaner cuts, bold energy, and elevated everyday styling.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    href: "/collections/ankara-edit",
  },
  {
    id: 2,
    slug: "street-luxe",
    title: "Street Luxe",
    description:
      "Relaxed silhouettes, layered textures, and contemporary African streetwear direction.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    href: "/collections/street-luxe",
  },
  {
    id: 3,
    slug: "occasion-wear",
    title: "Occasion Wear",
    description:
      "Elegant statement looks designed for weddings, celebrations, and standout entrances.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    href: "/collections/occasion-wear",
  },
];