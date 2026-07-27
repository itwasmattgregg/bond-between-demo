import Image from "next/image";
import Link from "next/link";
import type { Animal } from "@/lib/types";
import { highlightAttributes } from "@/lib/shelterluv";

export function AnimalCard({ animal }: { animal: Animal }) {
  const chips = highlightAttributes(animal.attributes).slice(0, 3);

  return (
    <Link
      href={`/animal/${animal.uniqueId}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white/70 shadow-[0_1px_0_rgba(0,52,66,0.06)] ring-1 ring-teal/8 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:ring-mint/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        {animal.coverPhoto ? (
          <Image
            src={animal.coverPhoto.url}
            alt={`${animal.displayName}, a ${animal.breed}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sand">
            No photo yet
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal via-teal/75 to-transparent p-3 pt-14">
          <p className="font-display text-xl text-white drop-shadow-sm">
            {animal.displayName}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        <p className="text-sm text-ink-soft">
          {animal.sex} · {animal.ageLabel}
          {animal.breed ? ` · ${animal.breed}` : ""}
        </p>
        {chips.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-medium text-teal"
              >
                {chip}
              </li>
            ))}
          </ul>
        )}
        {animal.daysInCare > 90 && (
          <p className="text-xs font-medium text-mint-deep">
            Waiting {animal.daysInCare}+ days
          </p>
        )}
      </div>
    </Link>
  );
}
