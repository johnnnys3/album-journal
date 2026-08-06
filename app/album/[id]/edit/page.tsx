"use client";
import { useState } from "react";
import { albums } from "@/lib/album";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { use } from "react";

export default function EditAlbum({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const album = albums.find((a) => a.id === id);

  const [title, setTitle] = useState(album?.title ?? "");
  const [artist, setArtist] = useState(album?.artist ?? "");
  const [year, setYear] = useState(album?.year ?? 0);
  const [rating, setRating] = useState(album?.rating ?? 0);
  const [tags, setTags] = useState(album?.tags.join(", ") ?? "");
  const [notes, setNotes] = useState(album?.notes ?? "");

  if (!album) {
    return <div className="p-8">Album not found.</div>;
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">Edit Album</h1>
      <p className="text-sm text-gray-500 mb-6">
        Update the details for this album.
      </p>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">Album title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div>
          <label className="text-sm font-medium">Artist</label>
          <Input value={artist} onChange={(e) => setArtist(e.target.value)} />
        </div>

        <div>
          <label className="text-sm font-medium">Year</label>
          <Input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Your rating (1-5)</label>
          <Input
            type="number"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Tags / genres (comma separated)
          </label>
          <Input value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>

        <div>
          <label className="text-sm font-medium">Notes</label>
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        <div className="flex gap-2">
          <Button>Save Changes</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </div>
    </main>
  );
}
