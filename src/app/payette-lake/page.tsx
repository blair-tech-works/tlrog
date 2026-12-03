import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payette Lake",
  description:
    "Guided jet boat fly fishing on Payette Lake near McCall, Idaho. Lake trout and bass in a stunning mountain lake setting.",
};

export default function PayetteLakePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] -mt-16 flex items-center">
        <Image src="/images/lodge/amenities.jpg" alt="Payette Lake" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Payette Lake
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            Guided jet boat fishing in the heart of Idaho&rsquo;s mountain lake country near
            McCall. Target lake trout and bass in one of the most scenic settings in the state.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-4xl mb-4">Prices</h2>
        <p className="text-2xl mb-2" style={{ fontFamily: "var(--font-body)" }}>
          Guided Jet Boat Fishing &mdash; <strong>$585</strong>
        </p>
        <p className="text-sm mb-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
          McCall, ID &bull; Taxes and fees not included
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
            Payette Lake sits at over 5,000 feet in the mountains near McCall, Idaho. The lake
            offers excellent fishing for lake trout (mackinaw) and bass, with crystal-clear water
            and dramatic mountain backdrops on every side.
          </p>
          <p className="text-lg leading-relaxed">
            Our guided jet boat trips put you on the best water quickly, covering more of the lake
            than you could reach from shore or by kayak. Whether you&rsquo;re chasing trophy
            mackinaw in the deep or working the shallows for bass, this is a world-class day on
            the water.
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
                  {["Jun", "Jul", "Aug", "Sep"].map((m) => (
                    <th key={m} className="py-3 px-3 text-center">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { species: "Lake Trout (Mackinaw)", months: [true, true, true, true] },
                  { species: "Bass", months: [true, true, true, false] },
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
        <h2 className="text-3xl md:text-5xl mb-6">Ready to Fish Payette Lake?</h2>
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
