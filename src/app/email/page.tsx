import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Pitch email",
  description: "A copy-pasteable, pro-bono pitch email for The Bond Between.",
};

const SUBJECT =
  "Dev pitch (pro-bono): a better Find Your Animal experience on your site";

const DEMO_URL = "https://bond-between-demo.vercel.app/dogs";

const EMAIL_INTRO = `Hi friends at The Bond Between,

I'm Matthew — a web developer here in Minneapolis — and I've been poking around thebondbetween.org with a ridiculous amount of affection. You do such tender, practical, world-healing work — the food shelf, respite care, keeping people and pets together — and the site mostly feels like that.

Except (gentle throat-clear) the Find Your Animal pages.

Right now those pages lean on a Shelterluv iframe. Shelterluv is great at being the shelter brain! I am not here to shade them. I am here because iframes on mobile feel like trying to pet a dog through a mail slot. Scroll gets weird. The vibe leaves the building. The animals are right there and the experience doesn't quite hug you the way the rest of your site does.

Here's the fun part: Shelterluv already shares a public feed of your adoptable animals. So we can keep Shelterluv as the backend (records, applications, all the important stuff) and rebuild the front end as custom components inside your existing Wix site — not a random new website, not "just a prettier iframe," actual in-Wix custom work that matches The Bond Between.

I put together a little live demo with your real dogs and cats so you can feel the difference. It's just a prototype of what's possible — a sketch of how browsing could feel — not a final design or anything I'd ship as-is onto your site tomorrow.

If you have a minute, try scrolling the list and tapping into a few animal detail pages:`;

const EMAIL_AFTER_DEMO = `Here's what you'll notice:
• Browse + filters that scroll like a normal page
• Shareable animal pages with photos + bios
• Apply still goes straight to Shelterluv's adoption form (no reinventing the paperwork)

And the best part? This wouldn't even take much time to bring onto your site. With the prototype already done, I'd estimate about one to two weeks of focused work to port it into your Wix dogs/cats pages (custom components talking to Shelterluv) — not a months-long rebuild, just a kinder front door for the animals you already have.

I'd love to do this pro-bono. Truly. Your mission is one of my favorite things in Minnesota, and I have the skills + the soft spot. If you're open to it, the only things I'd need eventually are a Wix collaborator seat (so I can build on the real pages) and optionally a Shelterluv API key later if we want richer data sync.

No pressure, no hard sell, no "synergy decks." Just a local human who thinks Lava and Nico and all their friends deserve a front door as warm as your fosters.

Happy to hop on a short call anytime.

With paws and gratitude,
Matthew
`;

const EMAIL_BODY = `${EMAIL_INTRO}

→ Try the live demo: ${DEMO_URL}

${EMAIL_AFTER_DEMO}`;

const FULL_EMAIL = `Subject: ${SUBJECT}

${EMAIL_BODY}`;

export default function EmailPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,214,201,0.55),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(94,207,142,0.25),_transparent_50%)]"
      />
      <div className="relative mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.16em] text-mint-deep uppercase">
          Outbox energy
        </p>
        <h1 className="font-display mt-2 text-4xl text-teal sm:text-5xl">
          The pitch email
        </h1>
        <p className="mt-3 text-ink-soft">
          Kind, whimsical, pro-bono, and clear about building{" "}
          <em>inside Wix</em> with Shelterluv still holding the leash on data +
          applications. Copy it, tweak the sign-off, send when the vibe is
          right.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CopyEmailButton text={FULL_EMAIL} />
          <a
            href={`mailto:?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-teal ring-1 ring-teal/20 hover:bg-mist"
          >
            Open in mail app
          </a>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-white/80 shadow-sm ring-1 ring-teal/10">
          <div className="border-b border-teal/10 bg-mist/60 px-5 py-3 text-sm">
            <p>
              <span className="font-semibold text-teal">Subject:</span>{" "}
              {SUBJECT}
            </p>
          </div>
          <div className="space-y-5 px-5 py-6 font-sans text-[15px] leading-relaxed text-ink">
            <pre className="whitespace-pre-wrap font-sans">{EMAIL_INTRO}</pre>

            <p className="flex justify-center sm:justify-start">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-foam shadow-sm transition hover:bg-teal-mid"
              >
                Try the live demo
                <span aria-hidden>→</span>
              </a>
            </p>
            <p className="text-center text-xs text-sand sm:text-left">
              {DEMO_URL}
            </p>

            <pre className="whitespace-pre-wrap font-sans">
              {EMAIL_AFTER_DEMO}
            </pre>
          </div>
        </div>

        <p className="mt-6 text-sm text-sand">
          Tip: Copy to clipboard includes the demo URL in plain text so it
          survives Gmail/Outlook paste. The button above is for you (and for
          showing them on a call).
        </p>
      </div>
    </div>
  );
}
