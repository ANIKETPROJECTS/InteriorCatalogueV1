import { type Project } from "@shared/schema";

export const projects: Project[] = [
  {
    id: "1",
    title: "Luxury Living Room - Sky Villa",
    description: "A breathtaking living space designed for a premium sky villa in Navi Mumbai. This project features high-end Italian marble flooring, custom-designed velvet seating, and a state-of-the-art home theater integration. The work involved complete civil changes, false ceiling design with hidden ambient lighting, and hand-picked décor elements that reflect modern luxury with a touch of warmth.",
    category: "living",
    style: "modern",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Ulwe, Navi Mumbai",
    area: "450 sq ft",
    year: "2024",
    featured: true,
    collection: "trending"
  },
  {
    id: "2",
    title: "Minimalist Master Bedroom",
    description: "Designed for tranquility and rest, this master bedroom project focuses on 'less is more'. The work included custom-built platform bedding with integrated storage, acoustic wall paneling in soft gray felt, and automated blackout window treatments. We incorporated a walk-in wardrobe with tinted glass doors and internal sensor lighting.",
    category: "bedroom",
    style: "minimalist",
    images: [
      "https://images.unsplash.com/photo-1616594868991-07370e4793cb?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Kharghar, Navi Mumbai",
    area: "280 sq ft",
    year: "2023",
    featured: true,
    collection: "new"
  },
  {
    id: "3",
    title: "Contemporary Modular Kitchen",
    description: "A high-performance modular kitchen designed for a family that loves to cook. This project features anti-fingerprint acrylic finishes, quartz countertops with a waterfall edge, and fully integrated Bosch appliances. The work involved re-routing plumbing and electrical points for a more ergonomic triangle layout.",
    category: "kitchen",
    style: "contemporary",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15224bbafb0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Seawoods, Navi Mumbai",
    area: "180 sq ft",
    year: "2024",
    featured: false,
    collection: "exclusive"
  },
  {
    id: "4",
    title: "Executive Office Suite",
    description: "A professional yet inspiring office suite for a boutique legal firm. The design emphasizes authority and comfort with a large mahogany desk, ergonomic leather seating, and custom-built library shelving with integrated LED strips. We managed the entire commercial fit-out including acoustic ceiling tiles and carpet flooring.",
    category: "office",
    style: "modern",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Vashi, Navi Mumbai",
    area: "1200 sq ft",
    year: "2023",
    featured: true,
    collection: "exclusive"
  },
  {
    id: "5",
    title: "Scandinavian Kids Room",
    description: "A playful and adaptive room for two young children. The work focused on creating a flexible space that grows with the children, featuring modular bunk beds, a climbing wall, and dedicated study zones. We used non-toxic paints and sustainable birch plywood.",
    category: "bedroom",
    style: "scandinavian",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693419173-42b925886275?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Nerul, Navi Mumbai",
    area: "220 sq ft",
    year: "2024",
    featured: false,
    collection: "new"
  },
  {
    id: "6",
    title: "Opulent Master Bathroom",
    description: "A spa-like bathroom transformation featuring floor-to-ceiling Statuario marble, a freestanding soaking tub, and a spacious walk-in rain shower with digital temperature controls. The work involved complete waterproofing and new plumbing fixtures.",
    category: "bathroom",
    style: "modern",
    images: [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1620626011761-9963d7521576?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Palm Beach Road, Navi Mumbai",
    area: "120 sq ft",
    year: "2024",
    featured: true,
    collection: "trending"
  },
  {
    id: "7",
    title: "Industrial Style Studio",
    description: "A creative studio space featuring exposed brickwork, raw concrete textures, and custom metal fixtures. Perfect for a modern artist or photographer needing a bright, open-plan work environment.",
    category: "commercial",
    style: "industrial",
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Belapur, Navi Mumbai",
    area: "850 sq ft",
    year: "2024",
    featured: true,
    collection: "new"
  },
  {
    id: "8",
    title: "Modern Zen Garden Balcony",
    description: "An urban escape featuring vertical gardens, weather-resistant teak flooring, and a stone water feature. Designed to bring peace and tranquility to high-rise living.",
    category: "living",
    style: "minimalist",
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Seawoods, Navi Mumbai",
    area: "120 sq ft",
    year: "2023",
    featured: false,
    collection: "trending"
  },
  {
    id: "9",
    title: "Traditional Indian Drawing Room",
    description: "A culturally rich drawing room featuring carved teak wood furniture, traditional brass artifacts, and warm terracotta-toned walls. The space celebrates Indian heritage with a modern functional twist.",
    category: "living",
    style: "traditional",
    images: [
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Panvel, Navi Mumbai",
    area: "320 sq ft",
    year: "2024",
    featured: true,
    collection: "exclusive"
  },
  {
    id: "10",
    title: "High-Tech Gaming Lounge",
    description: "The ultimate entertainment hub featuring acoustic treatment, custom RGB lighting zones, and a built-in wall unit for multiple displays. Designed for peak performance and immersive gaming sessions.",
    category: "living",
    style: "modern",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Kharghar, Navi Mumbai",
    area: "200 sq ft",
    year: "2024",
    featured: false,
    collection: "new"
  },
  {
    id: "11",
    title: "Boutique Fashion Showroom",
    description: "A high-end retail space featuring golden metallic hangers, velvet-upholstered trial rooms, and strategic track lighting to highlight luxury fashion collections.",
    category: "commercial",
    style: "contemporary",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "Vashi, Navi Mumbai",
    area: "1500 sq ft",
    year: "2024",
    featured: true,
    collection: "exclusive"
  },
  {
    id: "12",
    title: "Rooftop Cafe & Lounge",
    description: "An open-air dining experience featuring industrial-style bar seating, hanging planters, and panoramic views of the city. Designed for social gatherings and relaxed evenings.",
    category: "commercial",
    style: "industrial",
    images: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1200"
    ],
    location: "CBD Belapur, Navi Mumbai",
    area: "2500 sq ft",
    year: "2024",
    featured: true,
    collection: "trending"
  }
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter(p => p.category === category);
}

export function getProjectsByCollection(collection: string): Project[] {
  return projects.filter(p => p.collection === collection);
}
