"use client";
import { albums } from "@/lib/album";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  const [search, setSearch] = useState("");

  const filteredAlbums = albums.filter(
    (album) =>
      album.title.toLowerCase().includes(search.toLowerCase()) ||
      album.artist.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold">Your Albums</h1>
      <p className="text-sm text-gray-500 mb-4">
        {filteredAlbums.length} albums logged
      </p>
      <Input
        placeholder="Search by title or artist..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6"
      />
      ;
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredAlbums.map((album) => (
        <Link key={album.id} href={`/album/${album.id}`}>
          <Card key={album.id} className="p-4">
            <Image
              src={album.coverUrl}
              alt={album.title}
              width={300}
              height={300}
              className="rounded mb-2 aspect-square object-cover"
            />
            <h2 className="font-semibold">{album.title}</h2>
            <p className="text-sm text-gray-500">
              {album.artist} · {album.year}
            </p>
            <p className="text-sm">{"★".repeat(album.rating)}</p>
            <div className="flex gap-1 mt-2">
              {album.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        </Link>
        ))}
      </div>
      ;

  
    
    </main>
  );
}
