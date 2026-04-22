export type ShowroomItem = {
  id: number;
  slug: string;
  title: string;
  category: string;
  vibe: string;
  image: string;
  description: string;
  fabric?: string;
  bestFor?: string;
  stylingNotes?: string[];
  price?: string;
  designer?: string;
  colors?: string[];
  collectionSlug?: string;
  productSlugs?: string[];
  href: string;
  tags?: string[];
};

export const showroomItems: ShowroomItem[] = [
  {
    id: 1,
    slug: "midnight-senator",
    title: "Midnight Senator",
    category: "Senator",
    vibe: "Refined evening presence",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    description:
      "A sharp senator silhouette designed for clean presence, elevated tailoring, and understated luxury.",
    fabric: "Premium suiting cotton",
    bestFor: "Dinner events, receptions, premium casual settings",
    stylingNotes: [
      "Pair with loafers or clean leather sandals",
      "Keep accessories minimal and polished",
      "Best in darker tones for a stronger luxury feel",
    ],
    colors: ["Black", "Midnight Blue", "Charcoal"],
    collectionSlug: "occasion-wear",
    productSlugs: ["occasion-flow"],
    href: "/showroom/midnight-senator",
    tags: ["luxury", "evening", "senator", "formal", "dark"],
  },
  {
    id: 2,
    slug: "royal-agbada-edit",
    title: "Royal Agbada Edit",
    category: "Agbada",
    vibe: "Bold ceremonial luxury",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
    description:
      "A fuller ceremonial look with confident volume, structured layering, and a regal African statement.",
    fabric: "Textured brocade blend",
    bestFor: "Weddings, grand entrances, formal cultural events",
    stylingNotes: [
      "Use refined embroidery, not overly busy patterns",
      "Add a matching cap for a complete presentation",
      "Choose one strong focal color and build around it",
    ],
    colors: ["Ivory", "Gold", "Wine"],
    collectionSlug: "occasion-wear",
    productSlugs: ["occasion-flow"],
    href: "/showroom/royal-agbada-edit",
    tags: ["agbada", "wedding", "ceremonial", "luxury", "bold"],
  },
  {
    id: 3,
    slug: "minimal-native-set",
    title: "Minimal Native Set",
    category: "Native Two-Piece",
    vibe: "Clean modern tailoring",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    description:
      "A modern native two-piece that leans into simplicity, clean lines, and contemporary fit.",
    fabric: "Soft matte cotton blend",
    bestFor: "Office looks, smart casual outings, daily elevated wear",
    stylingNotes: [
      "Works best with clean monochrome palettes",
      "Focus on fit and sleeve finishing",
      "White sneakers or loafers both work well",
    ],
    colors: ["White", "Stone", "Blue"],
    collectionSlug: "modern-minimal",
    productSlugs: ["minimal-adire"],
    href: "/showroom/minimal-native-set",
    tags: ["minimal", "native", "office", "clean", "modern"],
  },
  {
    id: 4,
    slug: "weekend-luxe-fit",
    title: "Weekend Luxe Fit",
    category: "Casual African",
    vibe: "Relaxed but elevated",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    description:
      "A relaxed African-inspired fit that still feels premium, stylish, and intentional.",
    fabric: "Breathable textured linen",
    bestFor: "Weekend outings, travel looks, creative meetups",
    stylingNotes: [
      "Keep the silhouette easy but not oversized",
      "Neutral colors make it feel more expensive",
      "Layer with a light outer piece when needed",
    ],
    colors: ["Sand", "Olive", "Cream"],
    collectionSlug: "street-luxe",
    productSlugs: ["street-luxe-set"],
    href: "/showroom/weekend-luxe-fit",
    tags: ["casual", "luxe", "weekend", "linen", "relaxed"],
  },
];