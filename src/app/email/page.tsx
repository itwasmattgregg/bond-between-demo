import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Pitch email",
  description: "A copy-pasteable, pro-bono pitch email for The Bond Between.",
};

const SUBJECT = "A little idea for your adoption pages (pro-bono, from a fan)";

const EMAIL_BODY = `Hi friends at The Bond Between,

I've been poking around thebondbetween.org with a ridiculous amount of affection. You do such tender, practical, world-healing work — food shelf, respite, the whole "keep people and pets together" thing — and the site mostly feels like that.

Except (gentle throat-clear) the Find Your Animal pages.

Right now those pages lean on a Shelterluv iframe. Shelterluv is great at being the shelter brain! I am not here to shade them. I am here because iframes on mobile feel like trying to pet a dog through a mail slot. Scroll gets weird. The vibe leaves the building. The animals are right there and the experience doesn't quite hug you the way the rest of your site does.

Here's the fun part: Shelterluv already shares a public feed of your adoptable animals. So we can keep Shelterluv as the backend (records, applications, all the important stuff) and rebuild the front end as custom components inside your existing Wix site — not a random new website, not "just a prettier iframe," actual in-Wix custom work that matches The Bond Between.

I put together a little live demo with your real dogs and cats so you can feel the difference:
• Browse + filters that scroll like a normal page
• Shareable animal pages with photos + bios
• Apply still goes to Shelterluv (no reinventing the adoption paperwork)

I'd love to do this pro-bono. Truly. Your mission is one of my favorite things in Minnesota, and I have the skills + the soft spot. If you're open to it, the only things I'd need eventually are a Wix collaborator seat (so I can build on the real pages) and optionally a Shelterluv API key later if we want richer data sync.

No pressure, no hard sell, no "synergy decks." Just a human who thinks Lava and Nico and all their friends deserve a front door as warm as your fosters.

Happy to hop on a short call, send a loom, or quietly send more dog photos. (I contain multitudes.)

With paws and gratitude,
Matthew
`;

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
          <pre className="whitespace-pre-wrap px-5 py-6 font-sans text-[15px] leading-relaxed text-ink">
            {EMAIL_BODY}
          </pre>
        </div>

        <p className="mt-6 text-sm text-sand">
          Tip: paste into Gmail/Outlook as plain text, then add a link to your
          deployed demo (home, /dogs, or /pitch) once it’s live.
        </p>
      </div>
    </div>
  );
}
