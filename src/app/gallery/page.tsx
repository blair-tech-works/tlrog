import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of The Last Resort Lodge and Idaho's finest fly fishing waters.",
};

const PLACEHOLDERS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  aspect: i % 3 === 0 ? "aspect-[4/3]" : i % 3 === 1 ? "aspect-square" : "aspect-[3/4]",
}));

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
        <div className="max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {PLACEHOLDERS.map((item) => (
            <div
              key={item.id}
              className={`${item.aspect} rounded overflow-hidden break-inside-avoid`}
              style={{ background: "var(--stone)" }}
            >
              <div className="w-full h-full flex items-center justify-center" style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
                <span className="text-sm opacity-50">Photo {item.id}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
