import type { CaseStudyTile } from "./types";

export const tiles: CaseStudyTile[] = [
  {
    id: "soho-tencourse",
    tag: "Chef-led · Soho",
    title: "A ten-course menu that never changes",
    body: "One table for four, every service identical. Talk with Flavour built the reel around the dish that opens every seating — the part of the room the owner already knew was the story.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/img1.jpg",
      alt: "Moody restaurant interior used as a gallery example",
    },
    layout: { x: 0, y: 0.1, z: 0, scale: [1.2, 1.5] },
  },
  {
    id: "hackney-monday-lunch",
    tag: "Neighbourhood Italian · Hackney",
    title: "Monday lunch, Friday queue",
    body: "Not a destination restaurant — the opposite. A weekday supper-club crowd and a pasta list that reads like a rota. Three edits from one weekend, one per audience.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/img6.jpg",
      alt: "Warm service detail used as a gallery example",
    },
    layout: { x: 1.6, y: -0.05, z: -0.4, scale: [1.0, 1.3] },
  },
  {
    id: "peckham-natural-wine",
    tag: "Natural wine bar · Peckham",
    title: "Eighteen bottles by the glass",
    body: "Zero marketing copy, all atmosphere. Sound design led this one — a Thursday service cut to the room's own register, not a voiceover. Bookings were up the following week.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/trip2.jpg",
      alt: "Vertical bar detail used as a gallery example",
    },
    layout: { x: 3.0, y: 0.15, z: 0.2, scale: [1.3, 1.6] },
  },
  {
    id: "fitzrovia-tasting",
    tag: "Tasting menu · Fitzrovia",
    title: "The brief was the dining room, not the food",
    body: "A room that does the work — bone-white walls, one painting, candle at every cover. The edit pulled focus off the plate and onto the table; the restaurant felt smaller, on purpose.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/img8.jpg",
      alt: "Dining room texture used as a gallery example",
    },
    layout: { x: 4.6, y: -0.08, z: -0.3, scale: [1.1, 1.4] },
  },
  {
    id: "shoreditch-cocktails",
    tag: "Cocktail bar · Shoreditch",
    title: "An eight-second loop, on repeat",
    body: "A bar whose entire identity is one drink built tableside. The edit lives or dies on the pour. Eight seconds, looped — the version that runs on the in-room screen during service.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/trip4.jpg",
      alt: "Close-up drink detail used as a gallery example",
    },
    layout: { x: 6.2, y: 0.05, z: 0.1, scale: [1.0, 1.3] },
  },
  {
    id: "bermondsey-bakery",
    tag: "Bakery · Bermondsey",
    title: "Six AM, three Saturdays running",
    body: "A bakery that opens before the road wakes up. Same shoot weekend across three Saturdays so the kitchen could keep working. Same light, same routine, no closure of trade.",
    media: {
      kind: "image",
      src: "/scroll-minimap-demo/img3.jpg",
      alt: "Early service preparation used as a gallery example",
    },
    layout: { x: 7.8, y: -0.1, z: -0.5, scale: [1.2, 1.5] },
  },
];
