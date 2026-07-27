import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ShareButtons } from "@/components/ShareButtons";
import {
  adoptionApplyUrl,
  fetchAnimalDetail,
  highlightAttributes,
} from "@/lib/shelterluv";

type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uniqueId } = await params;
  const animal = await fetchAnimalDetail(uniqueId);
  if (!animal) return { title: "Animal not found" };
  return {
    title: `${animal.displayName} · adopt`,
    description: `${animal.displayName} is a ${animal.ageLabel.toLowerCase()} ${animal.breed} looking for a home with The Bond Between.`,
  };
}

export default async function AnimalDetailPage({ params }: Props) {
  const { uniqueId } = await params;
  const animal = await fetchAnimalDetail(uniqueId);
  if (!animal) notFound();

  const chips = highlightAttributes(animal.attributes);
  const backHref = animal.species === "Cat" ? "/cats" : "/dogs";
  const applyHref = adoptionApplyUrl(animal.uniqueId, animal.nid);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        href={backHref}
        className="text-sm font-medium text-mint-deep hover:text-teal"
      >
        ← Back to {animal.species === "Cat" ? "cats" : "dogs"}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="min-w-0">
          <PhotoGallery photos={animal.photosList} name={animal.displayName} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-wide text-mint-deep uppercase">
            {animal.uniqueId}
          </p>
          <h1 className="font-display mt-1 text-4xl text-teal sm:text-5xl">
            {animal.displayName}
          </h1>
          <p className="mt-3 text-lg text-ink-soft">
            {animal.sex} · {animal.ageLabel}
            {animal.breed ? ` · ${animal.breed}` : ""}
            {animal.weight_group ? ` · ${animal.weight_group}` : ""}
          </p>
          {animal.location && (
            <p className="mt-1 text-sm text-ink-soft">
              Currently: {animal.location}
            </p>
          )}

          <div className="mt-6">
            <a
              href={applyHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-teal px-6 py-3 text-sm font-semibold text-foam shadow-sm transition hover:bg-teal-mid"
            >
              Apply to adopt
            </a>
          </div>

          <ShareButtons
            name={animal.displayName}
            imageUrl={animal.coverPhoto?.url}
          />

          {chips.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-teal"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10">
            <h2 className="font-display text-2xl text-teal">About me</h2>
            {animal.bioHtml ? (
              <div
                className="prose-animal mt-3 space-y-3 text-ink-soft [&_br]:block"
                dangerouslySetInnerHTML={{ __html: animal.bioHtml }}
              />
            ) : (
              <p className="mt-3 text-ink-soft">
                Bio is still loading from Shelterluv — tap Apply to read the
                full profile and start an application.
              </p>
            )}
          </div>

          {animal.daysInCare > 0 && (
            <p className="mt-8 text-sm text-sand">
              In care about {animal.daysInCare} day
              {animal.daysInCare === 1 ? "" : "s"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
