import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Special fishing and lodging packages at The Last Resort. Bass fishing, steelhead trips, and repeat guest discounts.",
};

export default function PackagesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Packages
          </h1>
        </div>
      </section>

      {/* Repeat Lodge Customers */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl mb-6">Repeat Lodge Customers</h2>
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
          >
            Past guests who subscribe to our promotions receive promo codes throughout the year
            for 20&ndash;50% off room rates. Subscribe to our newsletter to get the discounts.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Bass Fishing */}
          <div className="p-8 rounded flex flex-col" style={{ background: "var(--bg-warm)" }}>
            <h3 className="text-2xl mb-4">Bass Fishing &amp; Lodging</h3>
            <p
              className="leading-relaxed mb-6"
              style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
            >
              Idaho bass fishing covers most of the state&rsquo;s waters, from desert flats to
              high mountains, in clear water. Stay at the lodge near Riggins, Idaho.
            </p>
            <p
              className="text-lg font-semibold mb-2"
              style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}
            >
              Book for June through August and get one night free!
            </p>
            <div className="space-y-2 mt-4 mb-6" style={{ fontFamily: "var(--font-body)" }}>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>1 Day Fishing</span>
                <span style={{ color: "var(--text-primary)" }}>$450</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>Per Night Lodge</span>
                <span style={{ color: "var(--text-primary)" }}>$150</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>1 Night Free</span>
                <span style={{ color: "var(--accent-dark)" }}>Included</span>
              </div>
            </div>
            <p className="mt-auto text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
              Call{" "}
              <a
                href="tel:2086283029"
                className="underline hover:no-underline"
                style={{ color: "var(--accent-dark)" }}
              >
                (208) 628-3029
              </a>{" "}
              to book.
            </p>
          </div>

          {/* Steelhead */}
          <div className="p-8 rounded flex flex-col" style={{ background: "var(--bg-warm)" }}>
            <h3 className="text-2xl mb-4">Steelhead Fishing &amp; Lodge</h3>
            <p
              className="leading-relaxed mb-6"
              style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
            >
              Book a guided steelhead fishing trip and get a 50% discount on your first lodge
              night near Riggins, ID.
            </p>
            <div className="space-y-2 mt-4 mb-6" style={{ fontFamily: "var(--font-body)" }}>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>1 Day Fishing</span>
                <span style={{ color: "var(--text-primary)" }}>$450</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>1 Night Lodge</span>
                <span style={{ color: "var(--text-primary)" }}>$75</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-body)" }}>Each Night After</span>
                <span style={{ color: "var(--text-primary)" }}>$150</span>
              </div>
            </div>
            <p className="mt-auto text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
              Call{" "}
              <a
                href="tel:2086283029"
                className="underline hover:no-underline"
                style={{ color: "var(--accent-dark)" }}
              >
                (208) 628-3029
              </a>{" "}
              to book.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "#1d1d1d" }}>
        <h2 className="text-3xl md:text-5xl mb-8" style={{ color: "#ffffff" }}>
          Ready to Book?
        </h2>
        <Link
          href="/booknow"
          className="inline-block px-8 py-3 border border-white/50 text-sm tracking-[0.2em] uppercase transition-all hover:bg-white hover:text-black"
          style={{ color: "#ffffff", fontFamily: "var(--font-body)" }}
        >
          Book Your Trip
        </Link>
      </section>
    </>
  );
}
