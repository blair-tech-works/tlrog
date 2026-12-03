import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind The Last Resort Outfitter & Guide. Experienced fly fishing guides on Idaho's finest rivers.",
};

const TEAM = [
  {
    name: "Colby Blair",
    role: "Owner & Head Guide",
    photo: "/images/about/colby-blair.jpg",
    bio: "Colby grew up in the Salmon River valley as an angler, whitewater kayaker, rafter, and backcountry snowboarder. He runs concierge and day-to-day operations at The Last Resort and specializes in all fish species — especially steelhead, salmon, lake trout, and other trout.",
  },
  {
    name: "Leeanna Young",
    role: "Lead Guide",
    photo: "/images/about/leeanna-young.jpg",
    bio: "Leeanna is a veteran fly fisher on the Kootenai River with over 20 years of experience on that water. If you want the local knowledge that only comes from decades on the river, she’s the guide to fish with.",
  },
  {
    name: "Ryan Tomczyk",
    role: "Lead Guide",
    photo: "/images/about/ryan-tomczyk.jpg",
    bio: "Ryan spends his summers at Firehole Ranch in Montana and hails from Boise, Idaho. He develops the Snake River and Salmon River fisheries for The Last Resort and is also an avid wing shooter. He specializes in trout, salmon, and steelhead.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            About Us
          </h1>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shrink-0 relative">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 192px, 224px"
                />
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl mb-2">{member.name}</h2>
                <p
                  className="text-sm tracking-[0.2em] uppercase mb-4"
                  style={{ color: "var(--accent-dark)", fontFamily: "var(--font-body)" }}
                >
                  {member.role}
                </p>
                <p
                  className="text-lg leading-relaxed"
                  style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
                >
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guides anchor */}
      <section id="guides" className="py-24 px-6" style={{ background: "var(--bg-warm)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-6">Fish With Us</h2>
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}
          >
            Our guides bring decades of combined experience on Idaho&rsquo;s rivers. Whether
            you&rsquo;re a first-time fly fisher or a seasoned angler, we&rsquo;ll put you on
            the water and on the fish.
          </p>
        </div>
      </section>
    </>
  );
}
