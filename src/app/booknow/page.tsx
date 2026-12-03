import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Book Your Trip",
  description:
    "Book guided fly fishing trips in Idaho and lodge stays at The Last Resort. Kootenai, Salmon, Snake, and Payette rivers.",
};

const TRIPS = [
  {
    name: "Guided Jet Boat Fishing, Payette Lake",
    location: "McCall, ID",
    price: "$585",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iFWPMA2/guided-walk-wade-fly-fishing-salmon-river-last-resort-outfitters",
    label: "Book Payette Lake",
  },
  {
    name: "Guided Fly Fishing, Kootenai River",
    location: "Bonners Ferry, ID",
    price: "Starting at $635",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000hxPpMAI/guided-fly-fishing-float-kootenai-river-last-resort-outfitters?selected-offering=a1XRn000000TPekMAG",
    label: "Book Kootenai",
  },
  {
    name: "Guided Fly Fishing Float, Upper Salmon River",
    location: "Salmon, ID",
    price: "Starting at $530",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iDcfMAE/guided-fly-fishing-float-upper-salmon-river-last-resort-outfitters",
    label: "Book Upper Salmon",
  },
  {
    name: "Guided Fly Fishing Float, Main Salmon River",
    location: "Riggins, ID",
    price: "Starting at $530",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iDcfMAE/guided-fly-fishing-float-upper-salmon-river-last-resort-outfitters",
    label: "Book Main Salmon",
  },
  {
    name: "Guided Walk/Wade Fly Fishing, Salmon River",
    location: "Yellow Pine, ID",
    price: "Starting at $595",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000iFWPMA2/guided-walk-wade-fly-fishing-salmon-river-last-resort-outfitters",
    label: "Book Salmon Walk/Wade",
  },
  {
    name: "Guided Fly Fishing, Snake River (Hells Canyon)",
    location: "Riggins, ID",
    price: "Starting at $530",
    bookUrl: "https://www.guidetimebooking.com/s/guided-activity/a1YRn000000htcLMAQ/guided-fly-fishing-float-hells-canyon-snake-river-last-resort-outfitters",
    label: "Book Snake River",
  },
];

export default function BookNowPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] -mt-16 flex items-center">
        <Image src="/images/lodge/hero.jpg" alt="Book your Idaho adventure" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Book Your Idaho Adventure
          </h1>
        </div>
      </section>

      {/* Guided Fishing */}
      <section id="book" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-16">Guided Fishing Reservations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TRIPS.map((trip) => (
              <div key={trip.name} className="p-8 rounded flex flex-col" style={{ background: "var(--bg-warm)" }}>
                <h3 className="text-xl mb-2">{trip.name}</h3>
                <p className="text-sm mb-1" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                  {trip.location}
                </p>
                <p className="text-lg font-semibold mb-6" style={{ fontFamily: "var(--font-body)" }}>
                  {trip.price}
                </p>
                <a
                  href={trip.bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block text-center px-6 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
                  style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
                >
                  {trip.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lodge */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-8">Lodge Reservations</h2>
          <a
            href="https://www.airbnb.com/rooms/35372945?source=embed_widget"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white mb-12"
            style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
          >
            Book The Last Resort Lodge on Airbnb
          </a>
          <div className="text-left max-w-2xl mx-auto space-y-3" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            <p>Check-in is after 3:00 PM &bull; Check-out at 12:00 PM</p>
            <p>Guests must be at least 21 years old to reserve.</p>
            <p>A valid government or state-issued photo ID is required at check-in.</p>
            <p>Reservations must be guaranteed by a major credit card.</p>
          </div>
        </div>
      </section>

      {/* Refund Policy */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-12">Refund &amp; Cancellation Policy</h2>
          <div className="space-y-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            <div>
              <h3 className="text-xl mb-3" style={{ color: "var(--text-primary)" }}>Merchandise</h3>
              <p>Returns accepted within 30 days of purchase in original condition and packaging with receipt, or under the manufacturer&rsquo;s return terms.</p>
            </div>
            <div>
              <h3 className="text-xl mb-3" style={{ color: "var(--text-primary)" }}>Guided Trips</h3>
              <p>Refunds available until 30 days before the trip. Trip deposits are non-refundable. No refunds within 30 days of the trip. Rescheduled trips follow the same terms.</p>
            </div>
            <div>
              <h3 className="text-xl mb-3" style={{ color: "var(--text-primary)" }}>Lodge Stays</h3>
              <p>Full refund until 14 days before the stay. 50% refund up to 7 days before. No refund at 7 days or fewer. Rescheduled stays follow the same terms.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
