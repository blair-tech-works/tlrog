import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fly Shop",
  description:
    "The Last Resort fly shop in Bonners Ferry and New Meadows, Idaho. Serious fly fishing gear from outfitters who use what they sell.",
};

const LOCATIONS = [
  {
    name: "The Fly Shop in Bonners Ferry",
    address: "6418 Kootenai St, Bonners Ferry, ID 83805",
    phone: "(208) 301-1576",
    phoneHref: "tel:2083011576",
    email: "book@flyfishidaho.us",
  },
  {
    name: "The Last Resort",
    address: "5538 HWY 95, New Meadows, ID 83654",
    phone: null,
    phoneHref: null,
    email: null,
  },
];

export default function FlyShopPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Fly Shop
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            We&rsquo;re serious fly fishing outfitters who use the gear we sell. Stop in and
            fish the Kootenai River just down the street.
          </p>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <p className="text-lg" style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
          Online sales, deals, and inventory &mdash; coming soon.
        </p>
      </section>

      {/* Locations */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {LOCATIONS.map((loc) => (
              <div key={loc.name} className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
                <h3 className="text-2xl mb-4">{loc.name}</h3>
                <p className="mb-2" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                  {loc.address}
                </p>
                {loc.phone && (
                  <p className="mb-2" style={{ fontFamily: "var(--font-body)" }}>
                    <a href={loc.phoneHref!} className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                      {loc.phone}
                    </a>
                  </p>
                )}
                {loc.email && (
                  <p style={{ fontFamily: "var(--font-body)" }}>
                    <a href={`mailto:${loc.email}`} className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                      {loc.email}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
