import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Kootenai River",
  description:
    "Guided fly fishing on the Kootenai River in Northern Idaho. Drift boat trips for 1-3 guests starting at $599. Brook, brown, cutthroat, rainbow trout and more.",
};

const SEASONS = [
  { species: "Brook Trout", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Bull Trout", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Brown Trout", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Cutthroat Trout", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Rainbow Trout", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Trout Hybrids", months: [false, false, false, false, false, true, true, true, true, false, false, false] },
  { species: "Kokanee", months: [false, false, false, false, false, false, false, false, true, false, false, false] },
];

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const BOOK_URL =
  "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000hxPpMAI/guided-fly-fishing-float-kootenai-river-last-resort-outfitters?selected-offering=a1XRn000000TPekMAG";

export default function KootenaiPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] -mt-16 flex items-center">
        <Image src="/images/fishing/kootenai.png" alt="Kootenai River" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Kootenai River
          </h1>
        </div>
      </section>

      {/* Prices */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-12">Prices</h2>
          <div className="inline-block text-left p-8 rounded" style={{ background: "var(--bg-warm)" }}>
            <div className="space-y-3" style={{ fontFamily: "var(--font-body)" }}>
              <p className="text-lg">
                <span style={{ color: "var(--text-primary)" }}>Drift boat, 1&ndash;2 guests:</span>{" "}
                <strong>$599</strong>
              </p>
              <p className="text-lg">
                <span style={{ color: "var(--text-primary)" }}>Third guest adds:</span>{" "}
                <strong>$150</strong>
              </p>
              <p className="text-sm" style={{ color: "var(--text-body)" }}>
                Taxes and fees not included.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
              style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
            >
              Book Now
            </a>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">Seasons</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ fontFamily: "var(--font-body)" }}>
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4" style={{ color: "var(--text-primary)" }}>Species</th>
                  {MONTH_LABELS.map((m) => (
                    <th key={m} className="py-2 px-1 text-center" style={{ color: "var(--text-body)" }}>{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SEASONS.map((row) => (
                  <tr key={row.species} className="border-t" style={{ borderColor: "var(--stone)" }}>
                    <td className="py-2 pr-4 whitespace-nowrap" style={{ color: "var(--text-primary)" }}>{row.species}</td>
                    {row.months.map((active, i) => (
                      <td key={i} className="py-2 px-1 text-center">
                        {active ? (
                          <span className="inline-block w-5 h-5 rounded-full" style={{ background: "var(--accent-dark)" }} />
                        ) : (
                          <span className="inline-block w-5 h-5 rounded-full" style={{ background: "var(--stone)" }} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* River Description */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto space-y-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
          <p className="text-lg leading-relaxed">
            The Kootenai is a productive but little-known trout river in Northern Idaho with
            limited access, so few boats are seen in a day. Fish are unpressured and willing to
            take flies. Native species include bull trout and Kokanee, which run red in the fall.
          </p>
          <p className="text-lg leading-relaxed">
            This is a large river for big trout. We recommend 5, 6, or 7 weight rods in 9.5 to
            10+ foot lengths. New trophy regulations from Idaho Fish &amp; Game have created a
            catch-and-release fishery that continues to improve in quality.
          </p>
          <p className="text-lg leading-relaxed">
            Accommodations in Bonners Ferry can be arranged, or you can book our Idaho fly
            fishing package on the Kootenai.
          </p>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">What Should I Bring?</h2>
          <div className="grid md:grid-cols-3 gap-8" style={{ fontFamily: "var(--font-body)" }}>
            <div className="p-6 rounded" style={{ background: "var(--bg)" }}>
              <h3 className="text-lg mb-4" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                You Bring
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-body)" }}>
                <li>Idaho fishing license valid for the day of the trip</li>
                <li>Weather-appropriate rain gear</li>
                <li>Hat, sunscreen, sunglasses</li>
                <li>Camera</li>
              </ul>
            </div>
            <div className="p-6 rounded" style={{ background: "var(--bg)" }}>
              <h3 className="text-lg mb-4" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                Tell Your Outfitter
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-body)" }}>
                <li>PFD / life jacket size</li>
                <li>Whether you cast right- or left-handed</li>
                <li>Any casting preferences</li>
              </ul>
            </div>
            <div className="p-6 rounded" style={{ background: "var(--bg)" }}>
              <h3 className="text-lg mb-4" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                We Provide
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-body)" }}>
                <li>Rods, reels, all flies, tippet, and needed gear</li>
                <li>Satellite texting device &amp; beacon</li>
                <li>Bear spray</li>
                <li>Throwable flotation devices</li>
                <li>PFDs (medium to XL)</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-center mt-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            Cell coverage is likely unavailable on the river. If someone needs to reach you, our
            guides may be able to relay messages.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <blockquote className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
              <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                &ldquo;The float on the nine-mile section was excellent. Our guide was
                knowledgeable and kept us on fish all day. The wild fish were the highlight.
                Already planning to book two trips for September.&rdquo;
              </p>
              <footer style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
                &mdash; David B.
              </footer>
            </blockquote>
            <blockquote className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
              <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                &ldquo;Guide Leanna Young was an excellent teacher. My wife had never fly fished
                before and Leanna had her casting and catching fish in no time. We&rsquo;re
                already planning to book again next year.&rdquo;
              </p>
              <footer style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
                &mdash; Dan H.
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Places to Stay */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">Places To Stay</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded overflow-hidden" style={{ background: "var(--bg)" }}>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4 -mx-8 -mt-8">
                <Image src="/images/kootenai/twin-rivers.jpg" alt="Twin Rivers Resort" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-xl mb-3">Twin Rivers Resort</h3>
              <p className="mb-2" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                At the confluence of the Kootenai and Moyie rivers. Cabins plus tent and RV
                camping. Where our day trips put in and take out, about 20 minutes from Bonners Ferry.
              </p>
              <div className="space-y-1" style={{ fontFamily: "var(--font-body)" }}>
                <p>
                  <a href="tel:18882585952" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                    1-888-258-5952
                  </a>
                </p>
                <p>
                  <a href="http://www.twinriversresort.com/" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                    twinriversresort.com
                  </a>
                </p>
              </div>
            </div>
            <div className="p-8 rounded overflow-hidden" style={{ background: "var(--bg)" }}>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4 -mx-8 -mt-8">
                <Image src="/images/kootenai/best-western.jpg" alt="Best Western Plus, Bonners Ferry" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-xl mb-3">Best Western Plus, Bonners Ferry</h3>
              <p className="mb-2" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                Kootenai River Inn Casino &amp; Spa in Bonners Ferry, Idaho.
              </p>
              <p style={{ fontFamily: "var(--font-body)" }}>
                <a href="tel:2082678511" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                  (208) 267-8511
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Things to Do */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">Other Things To Do</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded overflow-hidden" style={{ background: "var(--bg-warm)" }}>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4 -mx-8 -mt-8">
                <Image src="/images/kootenai/myrtle-falls.jpg" alt="Myrtle Falls trail" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-xl mb-3">Myrtle Falls</h3>
              <p style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                A short trail next to the Kootenai Wildlife Area with waterfalls and streams. A
                great family day hike.
              </p>
            </div>
            <div className="p-8 rounded overflow-hidden" style={{ background: "var(--bg-warm)" }}>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4 -mx-8 -mt-8">
                <Image src="/images/kootenai/schweitzer.jpg" alt="Schweitzer Mountain Resort" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-xl mb-3">Schweitzer Mountain Resort</h3>
              <p className="mb-2" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                Winter skiing and snowboarding, plus summer hiking and mountain biking. The Sky
                House at the top has a view of Lake Pend Oreille. Worth the trip from Bonners Ferry.
              </p>
              <a
                href="https://www.schweitzer.com/explore/sky-house/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline hover:no-underline"
                style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}
              >
                schweitzer.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "#1d1d1d" }}>
        <h2 className="text-3xl md:text-5xl mb-8" style={{ color: "#ffffff" }}>
          Ready to Fish the Kootenai?
        </h2>
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 border border-white/50 text-sm tracking-[0.2em] uppercase transition-all hover:bg-white hover:text-black"
          style={{ color: "#ffffff", fontFamily: "var(--font-body)" }}
        >
          Book Now
        </a>
      </section>
    </>
  );
}
