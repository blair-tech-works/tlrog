import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All Guided Trip Areas",
  description:
    "Explore all guided fly fishing areas with The Last Resort. Kootenai, Payette Lake, Central Idaho, Snake River, Main Salmon, and Upper Salmon.",
};

const AREAS = [
  {
    name: "Kootenai River",
    href: "/kootenai",
    location: "Bonners Ferry, ID",
    desc: "A little-known fishery near the Montana and Canada border with more than 60 miles of productive water.",
    image: "/images/fishing/kootenai.png",
  },
  {
    name: "Payette Lake",
    href: "/payette-lake",
    location: "McCall, ID",
    desc: "Guided jet boat fishing for lake trout and bass in a stunning mountain lake setting.",
    image: "/images/lodge/amenities.jpg",
  },
  {
    name: "Central Idaho",
    href: "/central-idaho",
    location: "Yellow Pine, ID",
    desc: "Remote backcountry wade fishing for cutthroat, rainbow, and bull trout in pristine creeks and alpine lakes.",
    image: "/images/fishing/central-idaho.jpg",
  },
  {
    name: "Snake River",
    href: "/snake-river",
    location: "Riggins, ID",
    desc: "Over 200 miles of trout, bass, and carp fishing through Hells Canyon. Close to Boise and less crowded.",
    image: "/images/fishing/snake-river.png",
  },
  {
    name: "Main Salmon River",
    href: "/upper-main-salmon",
    location: "Riggins, ID",
    desc: "The River of No Return — the longest free-flowing river in the lower 48. Trout and steelhead.",
    image: "/images/lodge/hero.jpg",
  },
  {
    name: "Upper Salmon River",
    href: "/upper-salmon-river",
    location: "Salmon, ID",
    desc: "Steelhead and anadromous fish runs with many riffles and fishable spots.",
    image: "/images/fishing/upper-salmon.jpg",
  },
];

export default function AllAreasPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] -mt-16 flex items-center">
        <Image src="/images/fishing/upper-salmon.jpg" alt="Idaho fly fishing" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            All Guided Trip Areas
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Over 350 miles of Idaho&rsquo;s finest fly fishing water. Choose your adventure.
          </p>
        </div>
      </section>

      {/* Area Grid */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AREAS.map((area) => (
            <Link
              key={area.href}
              href={area.href}
              className="group p-8 rounded transition-colors hover:shadow-lg"
              style={{ background: "var(--bg-warm)" }}
            >
              <div className="relative aspect-[4/3] rounded mb-6 overflow-hidden group-hover:opacity-90 transition-opacity">
                <Image src={area.image} alt={area.name} fill className="object-cover" />
              </div>
              <h3 className="text-2xl mb-1 group-hover:opacity-80 transition-opacity">{area.name}</h3>
              <p className="text-sm mb-3" style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
                {area.location}
              </p>
              <p style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                {area.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-5xl mb-6">Ready to Fish?</h2>
        <Link
          href="/booknow"
          className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
          style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
        >
          Book Your Trip
        </Link>
      </section>
    </>
  );
}
