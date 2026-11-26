import Image from "next/image";
import { Leaf, ShieldCheck, Globe2 } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: Leaf,
    title: "Wildlife Conservation",
    text: "Preserving habitats and the biodiversity that keeps ecosystems balanced.",
  },
  {
    icon: ShieldCheck,
    title: "Animal Protection",
    text: "Defending endangered species from poaching, loss of habitat, and neglect.",
  },
  {
    icon: Globe2,
    title: "Nature Awareness",
    text: "Inspiring people everywhere to understand and respect the natural world.",
  },
];

export default function Overview() {
  return (
    <section id="about" className="bg-bg py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/elephant.jpg"
              alt="An African elephant walking through the savanna"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              About WildPaws
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
              Protecting Wildlife, Celebrating Nature
            </h2>
            <p className="mt-5 text-muted">
              Earth is home to millions of species, each playing a part in a delicate web of life.
              Yet many are under threat from shrinking habitats and human activity. WildPaws shares
              the stories of the world&apos;s animals and promotes conservation, so that future
              generations can still hear a lion roar or watch an elephant herd cross the plains.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-4">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 120}>
                  <div className="flex gap-4 rounded-xl border border-white/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
