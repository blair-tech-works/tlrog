import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Snake River",
  description:
    "Guided fly fishing float through Hells Canyon on the Snake River. Over 200 miles of trout, bass, and carp fishing near Boise, Idaho.",
};

export default function SnakeRiverPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] -mt-16 flex items-center">
        <Image src="/images/fishing/snake-river.png" alt="Snake River Hells Canyon" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Snake River
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            More than 200 miles of trout, bass, and carp fishing through Hells Canyon. Close to
            Boise and less crowded than you&rsquo;d expect.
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
          Riggins, ID &bull; Taxes and fees not included
        </p>
        <a
          href="https://www.guidetimebooking.com/s/guided-activity/a1YRn000000htcLMAQ/guided-fly-fishing-float-hells-canyon-snake-river-last-resort-outfitters"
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
            The Snake River through Hells Canyon offers over 200 miles of diverse fishing. Target
            trout in the upper reaches, bass in the warmer stretches, and hard-fighting carp on
            the flats. The Birds of Prey National Conservation Area adds dramatic desert canyon
            scenery to every float.
          </p>
          <p className="text-lg leading-relaxed">
            Despite being relatively close to Boise, the Snake River sees far less pressure than
            many Idaho rivers. Our guided drift boat floats put you on productive water with room
            to cast and fish to work &mdash; no fighting for a spot.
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
                  {["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((m) => (
                    <th key={m} className="py-3 px-3 text-center">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { species: "Trout", months: [true, true, true, true, true, true, true, true] },
                  { species: "Bass", months: [false, false, true, true, true, true, true, false] },
                  { species: "Carp", months: [false, false, true, true, true, true, false, false] },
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
        <h2 className="text-3xl md:text-5xl mb-6">Ready to Fish the Snake?</h2>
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
