import { albums } from "@/lib/album";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AlbumDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const album = albums.find((a) => a.id === id);

  if (!album) {
    return <div className="p-8">Album not found.</div>;
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      {
        <Link href="/" className="text-sm text-gray-500">
          ← Back to albums
        </Link>
      }

      <h1 className="text-3xl font-bold mt-4">{album.title}</h1>
      <p className="text-gray-500">
        {album.artist} · {album.year}
      </p>
      <p>{"★".repeat(album.rating)}</p>

      <Image
        src={album.coverUrl}
        alt={album.title}
        width={300}
        height={300}
        className="rounded my-4 aspect-square object-cover"
      />

      <div className="flex gap-1 mb-4">
        {album.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      <div>
        <h2 className="text-sm font-semibold text-gray-500">NOTES</h2>
        <p>{album.notes}</p>
      </div>

      <div className="flex gap-2 mt-6">
        <Link href={`/album/${album.id}/edit`}>
          <Button>Edit</Button>
        </Link>
        <Button variant="destructive">Delete</Button>
      </div>
    </main>
  );
}
