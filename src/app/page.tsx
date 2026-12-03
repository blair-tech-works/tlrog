import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] -mt-16">
        <Image
          src="/images/lodge/hero.jpg"
          alt="The Last Resort Lodge on the Little Salmon River"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl mb-4"
            style={{ color: "#ffffff", fontFamily: "var(--font-display)" }}
          >
            The Last Resort
          </h1>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-white/40" />
            <p className="text-sm tracking-[0.3em] uppercase" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
              Lodging &amp; Fishing Outfitting
            </p>
            <div className="w-12 h-px bg-white/40" />
          </div>
          <p className="text-white/70 text-lg mb-8" style={{ fontFamily: "var(--font-body)" }}>
            (208) 628-3029
          </p>
          <Link
            href="/booknow"
            className="inline-block px-8 py-3 border border-white/50 text-sm tracking-[0.2em] uppercase transition-all hover:bg-white hover:text-black"
            style={{ color: "#ffffff", fontFamily: "var(--font-body)" }}
          >
            Book Your Stay
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-sm tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}
          >
            New Meadows, Idaho
          </p>
          <h2 className="text-3xl md:text-5xl mb-8">An Inviting Escape</h2>
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-body)" }}>
            Nested in the central Pacific Northwest wilderness, The Last Resort Lodge provides
            the perfect location to reach all the best fishing in Idaho. Located along U.S.
            Highway 95 in New Meadows, the lodge sits on the banks of the Little Salmon River.
          </p>
        </div>
      </section>

      {/* Image Cards */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { title: "Gallery", href: "/gallery", desc: "Explore the lodge and its surroundings", img: "/images/home/gallery-card.jpg" },
            { title: "The Lodge", href: "/lodge", desc: "Rooms, amenities, and more", img: "/images/home/amenities-card.jpg" },
            { title: "Packages", href: "/packages", desc: "Special deals on trips and lodging", img: "/images/home/packages-card.jpg" },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative aspect-[4/3] overflow-hidden rounded"
            >
              <Image src={card.img} alt={card.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-6">
                <h3 className="text-2xl mb-2" style={{ color: "#ffffff", fontFamily: "var(--font-display)" }}>{card.title}</h3>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* History / About teaser */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Image src="/images/home/hero-badge.png" alt="The Last Resort badge" width={80} height={80} className="mx-auto mb-6 opacity-60" />
          <p
            className="text-sm tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}
          >
            Est. 2019
          </p>
          <h2 className="text-3xl md:text-5xl mb-8">Our History</h2>
          <p className="text-lg leading-relaxed mb-10" style={{ color: "var(--text-body)" }}>
            The Last Resort was born out of a passion for Idaho&rsquo;s wild rivers and rugged
            landscapes. What started as a small guide operation has grown into a full-service
            outfitter and lodge, offering world-class fly fishing on some of the most iconic
            waters in the Pacific Northwest.
          </p>
          <Link
            href="/aboutus"
            className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
            style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-32 px-6" style={{ background: "#1d1d1d" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-6" style={{ color: "#ffffff" }}>
            We can&rsquo;t wait to see you
          </h2>
          <p className="text-lg mb-10" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-body)" }}>
            Book your Idaho adventure today and experience some of the finest fly fishing in the West.
          </p>
          <Link
            href="/booknow"
            className="inline-block px-8 py-3 border border-white/50 text-sm tracking-[0.2em] uppercase transition-all hover:bg-white hover:text-black"
            style={{ color: "#ffffff", fontFamily: "var(--font-body)" }}
          >
            Book Your Trip
          </Link>
        </div>
      </section>

      {/* Map */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-6">Find Us</h2>
          <p style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            5538 Hwy 95, New Meadows, ID 83654
          </p>
        </div>
        <div className="max-w-4xl mx-auto rounded overflow-hidden" style={{ height: "400px", border: "1px solid var(--stone)" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2800!2d-116.330996!3d45.244861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54a6eaea75a35f75%3A0xdba364904f0a6dfe!2sThe%20Last%20Resort%20Lodge!5e0!3m2!1sen!2sus!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
