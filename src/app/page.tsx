import Link from "next/link";
import { fetchAnimals } from "@/lib/shelterluv";

export default async function HomePage() {
  const [dogs, cats] = await Promise.all([
    fetchAnimals("Dog").catch(() => []),
    fetchAnimals("Cat").catch(() => []),
  ]);

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(94,207,142,0.35),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(0,52,66,0.12),_transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22><circle cx=%222%22 cy=%222%22 r=%221.5%22 fill=%22%23003442%22 opacity=%220.12%22/></svg>')]"
      />

      <section className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-mint-deep uppercase">
          A little love letter to adoptable animals
        </p>
        <h1 className="font-display max-w-3xl text-5xl leading-[1.05] text-teal sm:text-6xl md:text-7xl">
          The Bond Between
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
          Find-your-animal pages that feel like the rest of the site —
          scrollable, filterable, shareable — while Shelterluv keeps doing the
          behind-the-scenes hero work.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dogs"
            className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-foam shadow-sm transition hover:bg-teal-mid"
          >
            Meet the dogs ({dogs.length})
          </Link>
          <Link
            href="/cats"
            className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-teal shadow-sm transition hover:brightness-95"
          >
            Meet the cats ({cats.length})
          </Link>
          <Link
            href="/pitch"
            className="rounded-full px-6 py-3 text-sm font-semibold text-teal ring-1 ring-teal/20 transition hover:bg-white/70"
          >
            How the pitch works
          </Link>
        </div>
      </section>

      <section className="relative border-t border-teal/10 bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Same Shelterluv brain",
              body: "Animals stay in Shelterluv. This UI just asks the public list API for who’s adoptable right now.",
            },
            {
              title: "Built to live in Wix",
              body: "The production path is custom components / Velo inside their existing site — not a mystery subdomain, not another iframe.",
            },
            {
              title: "Pro-bono, with heart",
              body: "Grab the /email draft, peek at /pitch, then go make some forever homes a little easier to find.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-2xl text-teal">{item.title}</h2>
              <p className="mt-2 text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
