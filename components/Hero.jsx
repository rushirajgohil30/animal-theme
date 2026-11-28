import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <Image
        src="/images/lion.jpg"
        alt="A lion resting in the wild"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
        <p
          className="animate-fade-up mb-4 inline-block rounded-full border border-accent/50 bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-accent-hover"
        >
          Wildlife &amp; Conservation
        </p>
        <h1
          className="animate-fade-up max-w-3xl font-display text-5xl font-bold uppercase leading-[1.05] sm:text-7xl lg:text-8xl"
          style={{ "--delay": "150ms" }}
        >
          Discover The <span className="text-accent">Wild Side 28-11</span>
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-xl text-lg text-muted sm:text-xl"
          style={{ "--delay": "300ms" }}
        >
          Explore the beauty, diversity, and incredible stories of the animal kingdom.
        </p>
        <div
          className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row"
          style={{ "--delay": "450ms" }}
        >
          <Link
            href="/#about"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/30"
          >
            Explore More
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-hover"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <Link
        href="/#about"
        aria-label="Scroll to About"
        className="animate-bounce-slow absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/60 hover:text-accent-hover sm:block"
      >
        <ChevronDown size={32} />
      </Link>
    </section>
  );
}
