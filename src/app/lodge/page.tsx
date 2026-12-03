import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Lodge",
  description:
    "Experience true Idaho at The Last Resort Lodge in New Meadows. Four rooms, full kitchen, hot tub, and direct access to the Little Salmon River.",
};

const ROOMS = [
  {
    name: "Ram Room",
    desc: "Direct access to the deck, near the fireplace. One queen log bed plus an extra single bed. Shared bathroom.",
    image: "/images/lodge/ram-room.jpg",
  },
  {
    name: "Fish Room",
    desc: "The favorite room. Private bathroom with shower, in-room sink, two beds, and direct deck access.",
    image: "/images/lodge/groups.jpg",
  },
  {
    name: "Bird Room",
    desc: "Two beds, shared bathroom. Perfect for layovers after long days of fishing or hunting.",
    image: "/images/lodge/bird-room.jpg",
  },
  {
    name: "Buck Room",
    desc: "One bed, large closet, walk-in shower. Private deck with direct access to the hot tub, fire pit, and backyard.",
    image: "/images/lodge/kitchen.jpg",
  },
];

const FISHING_LINKS = [
  { name: "Little Salmon River", href: "https://idfg.idaho.gov/ifwis/fishingplanner/water/?id=5997" },
  { name: "Hazard Creek", href: "https://idfg.idaho.gov/ifwis/fishingplanner/water/?id=8513" },
  { name: "Hazard Lake", href: "https://idfg.idaho.gov/ifwis/fishingplanner/water/?id=12454" },
];

const HIKING_LINKS = [
  { name: "Rapid River Trail", href: "https://alltrails.com/trail/us/idaho/rapid-river" },
  { name: "Lake Creek Trail", href: "https://www.fs.usda.gov/recarea/payette/recreation/hiking/recarea/?actid=51&recid=80515" },
  { name: "Hazard Creek Trail", href: "https://www.fs.usda.gov/recarea/payette/recreation/hiking/recarea/?actid=50&recid=27319" },
  { name: "Hard Creek Falls", href: "https://www.alltrails.com/trail/us/idaho/hard-creek-falls" },
];

export default function LodgePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32 min-h-[60vh]">
        <Image src="/images/lodge/hero.jpg" alt="The Last Resort Lodge" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
            At The Last Resort Lodge
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Experience <em>true</em> Idaho
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
            The lodge is in west-central Idaho on U.S. Highway 95, the only highway linking North
            and South Idaho. The terrain is very mountainous, with granite peaks, meadows, and
            steep canyons. The Salmon River &mdash; the longest free-flowing river in the
            continental U.S. &mdash; runs through one of the deepest canyons on the continent.
          </p>
        </div>
      </section>


      {/* Book CTA */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--bg-warm)" }}>
        <h2 className="text-3xl md:text-4xl mb-6">Book Now</h2>
        <a
          href="https://www.airbnb.com/rooms/35372945?source=embed_widget"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
          style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
        >
          Book The Last Resort Lodge on Airbnb
        </a>
      </section>

      {/* Rooms */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-16">Rooms</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {ROOMS.map((room) => (
              <div key={room.name} className="p-8 rounded" style={{ background: "var(--bg-warm)" }}>
                <div className="relative aspect-[4/3] rounded mb-6 overflow-hidden">
                  <Image src={room.image} alt={room.name} fill className="object-cover" />
                </div>
                <h3 className="text-2xl mb-3">{room.name}</h3>
                <p style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>{room.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Lodge */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-6">The Lodge</h2>
          <p className="text-sm tracking-[0.3em] uppercase text-center mb-12" style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}>
            Groups small or medium
          </p>
          <div className="space-y-6" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            <p>
              The lodge is meant to feel like a home away from home. The full kitchen features an
              electric stove and a commercial gas stove for larger groups, two refrigerators, full
              freezers, and stocked spices. Cooking and drink-mixing tools are included.
            </p>
            <p>Free linen washing and drying facility on the property.</p>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-6">Amenities</h2>
          <h3 className="text-xl mb-8" style={{ color: "var(--accent-dark)" }}>Room to relax</h3>
          <div className="relative aspect-[16/9] rounded overflow-hidden mb-8">
            <Image src="/images/lodge/amenities.jpg" alt="Backyard and Little Salmon River" fill className="object-cover" />
          </div>
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            The backyard sits next to the Little Salmon River &mdash; perfect for big groups,
            outdoor cooking, and fireside relaxing. A covered deck works in any weather. Warm up
            after a day of wading in the hot tub.
          </p>
        </div>
      </section>

      {/* Things To Do */}
      <section className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-center mb-16">Things To Do</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl mb-4">Fishing</h3>
              <ul className="space-y-2" style={{ fontFamily: "var(--font-body)" }}>
                {FISHING_LINKS.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4">
                <Image src="/images/lodge/rapid-river.jpg" alt="Rapid River Trail" fill className="object-cover" />
              </div>
              <h3 className="text-2xl mb-4">Hiking</h3>
              <ul className="space-y-2" style={{ fontFamily: "var(--font-body)" }}>
                {HIKING_LINKS.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="relative aspect-[4/3] rounded overflow-hidden mb-4">
                <Image src="/images/lodge/zims-hot-springs.jpg" alt="Zims Hot Springs" fill className="object-cover" />
              </div>
              <h3 className="text-2xl mb-4">Hot Springs</h3>
              <ul className="space-y-2" style={{ fontFamily: "var(--font-body)" }}>
                <li>
                  <a href="https://visitidaho.org/things-to-do/hot-springs/zims-hot-springs/" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: "var(--accent-dark)" }}>
                    Zims Hot Springs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl mb-4">Scenery</h3>
              <p style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
                The surrounding wilderness offers breathtaking views of the Salmon River canyon,
                the Frank Church Wilderness, and Hells Canyon National Recreation Area.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
