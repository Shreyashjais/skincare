import { ICollection } from "@/interface/collection";



export const collections: ICollection[] = [
  {
    id: "collection_001",
    collection_id: "COL001",
    title: "Lipid & Barrier Repair",
    description:
      "Cold-pressed facial oils and ceramides to calm reactivity.",
    image: "/assets/oil.jpg",
    isActive: true,
  },
  {
    id: "collection_002",
    collection_id: "COL002",
    title: "Complete Daily Rituals",
    description:
      "Three-step morning and evening regimens at 15% savings.",
    image: "/assets/beautySet.jpg",
    isActive: true,
  },
  {
    id: "collection_003",
    collection_id: "COL003",
    title: "Travel & Gift Sets",
    description:
      "Carry-on essentials housed in our woven linen travel pouch.",
    image: "/assets/travel-kit.jpg",
    isActive: true,
  },
];
