import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact The Last Resort Outfitter & Guide in New Meadows, Idaho. Call (208) 628-3029 or email us to book your trip.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Contact
          </h1>
        </div>
      </section>

      {/* Find Us + Contact Us */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Find Us */}
          <div className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
            <h2 className="text-3xl mb-6">Find Us</h2>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
            >
              5538 Hwy 95<br />
              New Meadows, ID 83654
            </p>
          </div>

          {/* Contact Us */}
          <div className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
            <h2 className="text-3xl mb-6">Contact Us</h2>
            <div className="space-y-3" style={{ fontFamily: "var(--font-body)" }}>
              <p>
                <span style={{ color: "var(--text-muted)" }}>Phone: </span>
                <a
                  href="tel:2086283029"
                  className="underline hover:no-underline"
                  style={{ color: "var(--accent-dark)" }}
                >
                  (208) 628-3029
                </a>
              </p>
              <p>
                <span style={{ color: "var(--text-muted)" }}>Email: </span>
                <a
                  href="mailto:the.last.resort.outfitter@gmail.com"
                  className="underline hover:no-underline"
                  style={{ color: "var(--accent-dark)" }}
                >
                  the.last.resort.outfitter@gmail.com
                </a>
              </p>
              <p>
                <span style={{ color: "var(--text-muted)" }}>Bookings: </span>
                <a
                  href="mailto:book@flyfishidaho.us"
                  className="underline hover:no-underline"
                  style={{ color: "var(--accent-dark)" }}
                >
                  book@flyfishidaho.us
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">Location</h2>
          <div
            className="rounded overflow-hidden"
            style={{ height: "400px", border: "1px solid var(--stone)" }}
          >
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
        </div>
      </section>
    </>
  );
}
