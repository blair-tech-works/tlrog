import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Upper Salmon River",
  description:
    "Guided fly fishing float on the Upper Salmon River near Salmon, Idaho. Steelhead and anadromous fish runs with many riffles and fishable spots.",
};

export default function UpperSalmonPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] -mt-16 flex items-center">
        <Image src="/images/fishing/upper-salmon.jpg" alt="Upper Salmon River steelhead fishing" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Upper Salmon River
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Steelhead and anadromous fish runs through some of Idaho&rsquo;s most productive
            water. Many riffles and fishable spots &mdash; set aside plenty of time for this area.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-4xl mb-4">Prices</h2>
        <p className="text-2xl mb-2" style={{ fontFamily: "var(--font-body)" }}>
          Guided Fly Fishing Float &mdash; <strong>Starting at $530</strong>
        </p>
        <p className="text-sm mb-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
          Salmon, ID &bull; Taxes and fees not included
        </p>
        <a
          href="https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iDcfMAE/guided-fly-fishing-float-upper-salmon-river-last-resort-outfitters"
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
            The Upper Salmon River near Salmon, Idaho, is one of the premier steelhead
            destinations in the Pacific Northwest. Anadromous fish runs bring steelhead, Chinook
            salmon, and other species up from the Pacific through hundreds of miles of river to
            reach these spawning grounds.
          </p>
          <p className="text-lg leading-relaxed">
            The river here is loaded with riffles, runs, and pocket water &mdash; the kind of
            structure that holds fish and rewards attentive anglers. Our drift boat floats cover
            miles of productive water, giving you shot after shot at trophy fish.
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
                  {["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((m) => (
                    <th key={m} className="py-3 px-3 text-center">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { species: "Rainbow Trout", months: [true, true, true, true, true, true, true, true, false] },
                  { species: "Cutthroat Trout", months: [false, false, true, true, true, true, true, false, false] },
                  { species: "Steelhead", months: [false, false, false, false, false, false, true, true, true] },
                  { species: "Chinook Salmon", months: [false, false, false, true, true, true, false, false, false] },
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

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl md:text-5xl mb-6">Ready for the Upper Salmon?</h2>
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
