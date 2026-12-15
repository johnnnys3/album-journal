export type Album = {
  id: string;
  title: string;
  artist: string;
  year: number;
  coverUrl: string;
  rating: number;
  notes: string;
  tags: string[];
};

export const albums: Album[] = [
  {
    id: "1",
    title: "Made in Lagos",
    artist: "Wizkid",
    year: 2020,
    coverUrl:
      "https://images.unsplash.com/photo-1549383433-0d8ef3f38afa?q=80&w=1387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
    notes: "Smooth, laid-back Afrobeats classic.",
    tags: ["Afrobeats", "R&B", "Soul"],
  },
  {
    id: "2",
    title: "African Giant",
    artist: "Burna Boy",
    year: 2019,
    coverUrl:
      "https://images.unsplash.com/photo-1516900448138-898720b936c7?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
    notes: "Blends Afrobeats, dancehall, reggae.",
    tags: ["Afrobeats", "Dancehall", "Reggae"],
  },
  {
    id: "3",
    title: "A Good Time",
    artist: "Davido",
    year: 2019,
    coverUrl:
      "https://images.unsplash.com/photo-1617173097223-5d9a368f7dbd?q=80&w=2721&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4,
    notes: "High energy, party vibes",
    tags: ["Afrobeats", "Pop"],
  },
  {
    id: "4",
    title: "Twice as Tall",
    artist: "Burna Boy",
    year: 2020,
    coverUrl:
      "https://images.unsplash.com/photo-1697559008387-4c7a69fbdd0c?q=80&w=1285&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
    notes: "African pride throughout.",
    tags: ["Afrobeats", "Soul"],
  },
  {
    id: "5",
    title: "Rave & Roses",
    artist: "Rema",
    year: 2022,
    coverUrl:
      "https://images.unsplash.com/photo-1578439231583-9eca0a363860?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4,
    notes: "Afrorave sound, youthful energy.",
    tags: ["Afrobeats", "Pop", "Dance"],
  },
  {
    id: "6",
    title: "More Love, Less Ego",
    artist: "Wizkid",
    year: 2022,
    coverUrl:
      "https://images.unsplash.com/photo-1711601009603-911b04efe097?q=80&w=2274&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4,
    notes: "Mellow,Grown-man Afrobeats.",
    tags: ["Afrobeats", "R&B"],
  },
];

/** Case-insensitive match of `query` against an album's title or artist. */
export function filterAlbums(list: Album[], query: string): Album[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (album) =>
      album.title.toLowerCase().includes(q) ||
      album.artist.toLowerCase().includes(q),
  );
}
