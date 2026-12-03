import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of The Last Resort Lodge and Idaho's finest fly fishing waters.",
};

const PHOTOS = Array.from({ length: 30 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return { id: i + 1, src: `/images/gallery/photo-${num}.jpg`, alt: `Gallery photo ${i + 1}` };
});

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6" style={{ color: "#ffffff" }}>
            Gallery
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Explore The Last Resort and Idaho&rsquo;s finest waters
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square overflow-hidden rounded group"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
