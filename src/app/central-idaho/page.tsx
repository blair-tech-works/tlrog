import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Central Idaho",
  description:
    "Guided walk and wade fly fishing in remote central Idaho backcountry. Cutthroat, rainbow, and bull trout in pristine creeks and alpine lakes.",
};

export default function CentralIdahoPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] -mt-16 flex items-center">
        <Image src="/images/fishing/central-idaho.jpg" alt="Central Idaho backcountry" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Central Idaho
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Remote backcountry wade fishing for cutthroat and rainbow trout in pristine creeks,
            bull trout in larger bouldery streams, and still-water trout in high alpine lakes.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-4xl mb-4">Prices</h2>
        <p className="text-2xl mb-2" style={{ fontFamily: "var(--font-body)" }}>
          Guided Walk/Wade Fly Fishing &mdash; <strong>Starting at $595</strong>
        </p>
        <p className="text-sm mb-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
          Yellow Pine, ID &bull; Taxes and fees not included
        </p>
        <a
          href="https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iFWPMA2/guided-walk-wade-fly-fishing-salmon-river-last-resort-outfitters"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
          style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
        >
          Book Now
        </a>
      </section>

      {/* Description */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto space-y-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
          <p className="text-lg leading-relaxed">
            Central Idaho&rsquo;s backcountry is some of the most remote and wild landscape in
            the lower 48. Wade-fishing creeks hold native cutthroat and rainbow trout that rarely
            see a fly. Larger bouldery streams harbor bull trout, and high alpine lakes offer
            pristine still-water trout fishing.
          </p>
          <p className="text-lg leading-relaxed">
            Our walk and wade trips take you deep into country most anglers never reach. Expect
            solitude, dramatic scenery, and fish that are eager to strike. This is Idaho fly
            fishing at its most authentic.
          </p>
        </div>
      </section>

      {/* Seasons */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Seasons</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ fontFamily: "var(--font-body)" }}>
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--stone)" }}>
                  <th className="text-left py-3 pr-4">Species</th>
                  {["Jun", "Jul", "Aug", "Sep", "Oct"].map((m) => (
                    <th key={m} className="py-3 px-3 text-center">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { species: "Cutthroat Trout", months: [true, true, true, true, false] },
                  { species: "Rainbow Trout", months: [true, true, true, true, false] },
                  { species: "Bull Trout (C&R)", months: [true, true, true, true, true] },
                ].map((row) => (
                  <tr key={row.species} className="border-b" style={{ borderColor: "var(--stone)" }}>
                    <td className="py-3 pr-4">{row.species}</td>
                    {row.months.map((open, i) => (
                      <td key={i} className="py-3 px-3 text-center">{open ? "✓" : ""}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-12">What Should I Bring?</h2>
          <div className="grid md:grid-cols-2 gap-8" style={{ fontFamily: "var(--font-body)" }}>
            <div>
              <h3 className="text-xl mb-4" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>You Bring</h3>
              <ul className="space-y-2 list-disc pl-5" style={{ color: "var(--text-body)" }}>
                <li>Idaho fishing license valid for the day of the trip</li>
                <li>Weather-appropriate clothing and rain gear</li>
                <li>Hat, sunscreen, sunglasses, and camera</li>
                <li>Sturdy wading boots (felt or rubber sole)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl mb-4" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>We Provide</h3>
              <ul className="space-y-2 list-disc pl-5" style={{ color: "var(--text-body)" }}>
                <li>Rods, reels, all flies, and tippet</li>
                <li>Safety equipment and satellite communication</li>
                <li>Bear spray and first aid</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-5xl mb-6">Ready to Explore Central Idaho?</h2>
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
