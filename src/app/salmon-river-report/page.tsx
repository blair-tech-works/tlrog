import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Salmon River Report",
  description: "Current fishing report for the Salmon River from The Last Resort Outfitter & Guide.",
};

export default function SalmonReportPage() {
  return (
    <>
      <section className="relative py-32 px-6 -mt-16 pt-32" style={{ background: "#1d1d1d" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8" style={{ color: "#ffffff" }}>
            Salmon River Report
          </h1>
        </div>
      </section>

      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg mb-8" style={{ color: "var(--text-body)", fontFamily: "var(--font-body)" }}>
            Check back for the latest fishing conditions and reports from the Salmon River.
          </p>
          <Link
            href="/upper-main-salmon"
            className="inline-block px-8 py-3 border text-sm tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white"
            style={{ borderColor: "var(--text-primary)", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}
          >
            Salmon River Trips
          </Link>
        </div>
      </section>
    </>
  );
}
