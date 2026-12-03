const taipeiDay =
  "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1800&q=85";
const taipeiSunset =
  "https://images.unsplash.com/photo-1621584728858-616080e4bd01?auto=format&fit=crop&w=1800&q=85";

export const photos = {
  taipei: taipeiSunset,
  skyline: taipeiDay,
  campus: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85",
  students: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
  classroom: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85",
  study: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=85",
  intern: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
  work: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85",
  care: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
} as const;

export function photoForPlace(text: string): string {
  const value = text.toLowerCase();
  if (value.includes("thực tập") || value.includes("văn phòng")) return photos.intern;
  if (value.includes("y tế") || value.includes("chăm sóc")) return photos.care;
  if (value.includes("kỹ thuật") || value.includes("lao động") || value.includes("việc")) return photos.work;
  if (value.includes("học") || value.includes("trường")) return photos.campus;
  return photos.taipei;
}
