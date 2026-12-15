import { describe, expect, it } from "vitest";
import { albums, filterAlbums, type Album } from "./album";

describe("albums data", () => {
  it("has unique ids", () => {
    const ids = albums.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has ratings between 1 and 5 and at least one tag each", () => {
    for (const a of albums) {
      expect(a.rating).toBeGreaterThanOrEqual(1);
      expect(a.rating).toBeLessThanOrEqual(5);
      expect(a.tags.length).toBeGreaterThan(0);
    }
  });
});

describe("filterAlbums", () => {
  const sample: Album[] = [
    { id: "1", title: "Made in Lagos", artist: "Wizkid", year: 2020, coverUrl: "", rating: 5, notes: "", tags: [] },
    { id: "2", title: "African Giant", artist: "Burna Boy", year: 2019, coverUrl: "", rating: 5, notes: "", tags: [] },
  ];

  it("returns everything for an empty or whitespace query", () => {
    expect(filterAlbums(sample, "")).toHaveLength(2);
    expect(filterAlbums(sample, "   ")).toHaveLength(2);
  });

  it("matches by title, case-insensitively", () => {
    expect(filterAlbums(sample, "LAGOS").map((a) => a.id)).toEqual(["1"]);
  });

  it("matches by artist", () => {
    expect(filterAlbums(sample, "burna").map((a) => a.id)).toEqual(["2"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterAlbums(sample, "zzz")).toEqual([]);
  });
});
