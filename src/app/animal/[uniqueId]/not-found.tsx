import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="font-display text-4xl text-teal">Animal not found</h1>
      <p className="mt-3 text-ink-soft">
        They may have found a home (best news!) or the link is a little wonky.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/dogs"
          className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-foam"
        >
          Dogs
        </Link>
        <Link
          href="/cats"
          className="rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-teal"
        >
          Cats
        </Link>
      </div>
    </div>
  );
}
