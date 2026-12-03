import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guided Fly Fishing",
  description:
    "Idaho's true fly fishing experience. Exclusive access to remote rivers with over 350 miles of water. Kootenai, Salmon, Snake, and Payette guided trips.",
};

const RIVERS = [
  {
    name: "Kootenai River",
    href: "/kootenai",
    image: "/images/fishing/kootenai.png",
    desc: "A little-known fishery near the Montana and Canada border with more than 60 miles of productive water. Native trout, bull trout, and fall Kokanee runs.",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000hxPpMAI/guided-fly-fishing-float-kootenai-river-last-resort-outfitters?selected-offering=a1XRn000000TPekMAG",
  },
  {
    name: "Central Idaho",
    href: "/central-idaho",
    image: "/images/fishing/central-idaho.jpg",
    desc: "Remote backcountry with wade-fishing creeks for cutthroat and rainbow trout, larger bouldery streams for bull trout, and high alpine lakes for still-water trout.",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iFWPMA2/guided-walk-wade-fly-fishing-salmon-river-last-resort-outfitters",
  },
  {
    name: "Snake River",
    href: "/snake-river",
    image: "/images/fishing/snake-river.png",
    desc: "More than 200 miles of trout, bass, and carp fishing through Hells Canyon. Close to Boise and less crowded than you&rsquo;d expect.",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000htcLMAQ/guided-fly-fishing-float-hells-canyon-snake-river-last-resort-outfitters",
  },
  {
    name: "Upper Salmon River",
    href: "/upper-salmon-river",
    image: "/images/fishing/upper-salmon.jpg",
    desc: "Steelhead and other anadromous fish runs, with many riffles and fishable spots. Set aside plenty of time for this area.",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iDcfMAE/guided-fly-fishing-float-upper-salmon-river-last-resort-outfitters",
  },
];

export default function FlyFishingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Idaho&rsquo;s <em>True</em> Fly Fishing Experience
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Exclusive access to remote Idaho fly fishing. Step back to the 1890s with over
            350 miles of Idaho fishing rivers at your fingertips.
          </p>
        </div>
      </section>

      {/* Rivers */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {RIVERS.map((river, i) => (
            <div
              key={river.name}
              className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <Link href={river.href} className="md:w-1/2 relative aspect-[4/3] rounded overflow-hidden block">
                <Image src={river.image} alt={river.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </Link>
              <div className="md:w-1/2">
                <h3 className="text-3xl mb-4">
                  <Link href={river.href} className="hover:opacity-70 transition-opacity">
                    {river.name}
                  </Link>
                </h3>
                <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                  {river.desc}
                </p>
                <a
                  href={river.bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
                  style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
                >
                  Book Now
                </a>
              </div>
            </div>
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
