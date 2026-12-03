function shot(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;
}

export const photos = {
  taipei: shot("1621584728858-616080e4bd01"),
  skyline: shot("1470004914212-05527e49370b"),
  learner: shot("1513258496099-48168024aec0"),
  portrait: shot("1548142813-c348350df52b"),
  meeting: shot("1551836022-d5d88e9218df"),
  grads: shot("1541339907198-e08756dedf3f"),
  cap: shot("1523580846011-d3a5bc25702b"),
  circuit: shot("1581092918056-0c4c3acd3789"),
  books: shot("1456513080510-7bf3a84b82f8"),
  bulbs: shot("1481627834876-b7833e8f5570"),
  curve: shot("1524995997946-a1c2e315a42f"),
  stack: shot("1497633762265-9d179a990aa6"),
  welder: shot("1504328345606-18bbc8c9d7d1"),
  ward: shot("1551076805-e1869033e561"),
  stethoscope: shot("1576091160550-2173dba999ef"),
  hands: shot("1600880292089-90a7e086ee0c"),
  aisle: shot("1427504494785-3a9ca7044f45"),
  writing: shot("1434030216411-0b793f4b4173"),
  coffee: shot("1544716278-ca5e3f4abd8c"),
  laptop: shot("1516321318423-f06f85e504b3"),
  taroko: "/taiwan/taroko.webp",
  lake: "/taiwan/lake.webp",
  tea: "/taiwan/tea.webp",
  temple: "/taiwan/temple.webp",
  jiufen: "/taiwan/jiufen.webp",
  market: "/taiwan/market.webp",
  festival: "/taiwan/festival.webp",
  care: "/path/care.webp",
  dining: "/path/dining.webp",
  dorm: "/path/dorm.webp",
  kitchen: "/path/kitchen.webp",
  room: "/path/room.webp",
  sign: "/path/sign.webp",
} as const;

export function photoForPlace(text: string): string {
  const value = text.toLowerCase();
  if (value.includes("thực tập") || value.includes("văn phòng")) return photos.meeting;
  if (value.includes("y tế") || value.includes("chăm sóc")) return photos.ward;
  if (value.includes("kỹ thuật") || value.includes("lao động") || value.includes("việc")) return photos.welder;
  if (value.includes("học") || value.includes("trường")) return photos.books;
  return photos.skyline;
}
