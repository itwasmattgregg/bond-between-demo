import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pitch",
  description:
    "How a custom adoption UI can live inside Wix while Shelterluv stays the backend.",
};

const sections = [
  {
    title: "The problem",
    body: (
      <>
        The Bond Between site is warm, human, and on-brand — until you hit
        “find your animal.” Those pages hand the experience to a Shelterluv
        iframe. On mobile especially, that means nested scroll, awkward height,
        off-brand chrome, and a flow that doesn’t feel like the rest of the
        site. The animals deserve better. So do the humans trying to meet them.
      </>
    ),
  },
  {
    title: "What this demo proves",
    body: (
      <>
        Shelterluv already publishes a public available-animals API for The Bond
        Between (shelter id <code className="rounded bg-mist px-1">38131</code>
        ). This demo pulls live dogs and cats, filters them natively, and opens
        shareable detail pages with bios + an Apply button that still goes to
        Shelterluv. Same source of truth — kinder front door.
      </>
    ),
  },
  {
    title: "Stay on Wix. Build inside it.",
    body: (
      <>
        I’m not pitching a mystery subdomain or “just swap in a nicer iframe.”
        The production path is <strong>custom development inside Wix</strong> —
        Velo, custom elements / components, and native page layout — so adoption
        browsing feels continuous with the rest of thebondbetween.org. Staff
        keep the CMS they already know for blogs, donate, foster stories, and
        campaigns. Adoption becomes a first-class Wix experience that{" "}
        <em>talks to</em> Shelterluv, instead of framing it.
      </>
    ),
  },
  {
    title: "What stays in Shelterluv",
    body: (
      <>
        Animal records, medical/status workflows, foster coordination, and the
        adoption application itself. We don’t reinvent the shelter brain — we
        stop making adopters visit it through a tiny window.
      </>
    ),
  },
  {
    title: "Before → after",
    body: (
      <ul className="mt-2 list-disc space-y-2 pl-5">
        <li>
          <strong>Before:</strong> iframe list, double scrollbars, details that
          feel like leaving the site.
        </li>
        <li>
          <strong>After:</strong> native scroll, sticky mobile filters, attribute
          chips, animal URLs you can text a friend, Apply still on Shelterluv.
        </li>
      </ul>
    ),
  },
  {
    title: "Honest constraints (Wix edition)",
    body: (
      <ul className="mt-2 list-disc space-y-2 pl-5">
        <li>
          Wix gives a ceiling on some chrome/a11y behaviors — we design around
          what we can control with custom components + CSS.
        </li>
        <li>
          The public list API is great for browse; richer fields (fees, etc.)
          get better with an official Shelterluv API key if they want that later.
        </li>
        <li>
          This Next.js app is the <em>pitch prototype</em>. Shipping means
          porting the patterns into Wix custom code — not asking them to abandon
          the site.
        </li>
      </ul>
    ),
  },
  {
    title: "What I’d ask for",
    body: (
      <ul className="mt-2 list-disc space-y-2 pl-5">
        <li>Wix editor access (or a collaborator seat) for dogs/cats pages + nav polish</li>
        <li>Optional: Shelterluv API key for richer sync beyond the public list</li>
        <li>A point person for Apply link / status rules (“Display Online”)</li>
        <li>Blessing to do this pro-bono because… well, look at those faces</li>
      </ul>
    ),
  },
];

export default function PitchPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,_rgba(94,207,142,0.28),_transparent_65%)]"
      />
      <article className="relative mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.16em] text-mint-deep uppercase">
          The Pitch
        </p>
        <h1 className="font-display mt-2 text-4xl text-teal sm:text-5xl">
          Keep Wix. Keep Shelterluv. Replace the iframe.
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          A friendly architecture for The Bond Between’s adoption pages —
          designed so marketing stays editable and finding a dog or cat feels
          like coming home.
        </p>

        <div className="mt-6">
          <Link
            href="/dogs"
            className="inline-flex rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-foam"
          >
            Try the dog browse
          </Link>
        </div>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl text-teal">{section.title}</h2>
              <div className="mt-3 text-ink-soft leading-relaxed">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-3xl bg-teal px-6 py-8 text-foam">
          <h2 className="font-display text-2xl">Architecture in one breath</h2>
          <p className="mt-3 text-foam/90 leading-relaxed">
            Wix page → custom component fetches{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm">
              available-animals/38131
            </code>{" "}
            → renders cards/filters on-domain → detail view (bio enriched from
            Shelterluv) → Apply deep-links to Shelterluv. No second website. No
            nested iframe trap. Just a better bond between people and animals.
          </p>
        </section>
      </article>
    </div>
  );
}
