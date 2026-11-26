import Image from "next/image";
import Reveal from "./Reveal";

const animals = [
  { name: "Lion", image: "/images/lion.jpg", alt: "A lion resting in the wild", description: "The king of the savanna, living and hunting in powerful social prides." },
  { name: "Tiger", image: "/images/tiger.jpg", alt: "A Bengal tiger walking", description: "The largest of the big cats, a solitary hunter recognised by its bold stripes." },
  { name: "Elephant", image: "/images/elephant.jpg", alt: "An African elephant", description: "Gentle giants with remarkable memory and deep family bonds." },
  { name: "Wolf", image: "/images/wolf.jpg", alt: "A grey wolf in a forest", description: "Intelligent pack animals that thrive through teamwork and communication." },
  { name: "Deer", image: "/images/deer.jpg", alt: "A red deer stag", description: "Graceful forest dwellers, alert and swift, known for their majestic antlers." },
  { name: "Leopard", image: "/images/leopard.jpg", alt: "A leopard in a tree", description: "Stealthy and adaptable climbers that ambush prey from the shadows." },
];

export default function AnimalGallery() {
  return (
    <section id="gallery" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Animal Gallery
          </p>
          <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">
            Meet The Wild Ones
          </h2>
          <p className="mt-4 text-muted">
            A closer look at some of the planet&apos;s most iconic and captivating creatures.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {animals.map((a, i) => (
            <li key={a.name}>
              <Reveal delay={(i % 3) * 120} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-white/5 bg-bg transition-all duration-500 hover:-translate-y-2 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={a.image}
                      alt={a.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-wide transition-colors group-hover:text-accent-hover">
                      {a.name}
                    </h3>
                    <span className="mt-2 block h-0.5 w-10 bg-accent transition-all duration-500 group-hover:w-24" />
                    <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
