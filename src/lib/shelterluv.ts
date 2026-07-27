import type {
  Animal,
  AnimalDetail,
  AnimalType,
  ShelterluvAnimal,
  ShelterluvPhoto,
} from "./types";

export const SHELTER_ID = "38131";
const LIST_URL = `https://new.shelterluv.com/api/v3/available-animals/${SHELTER_ID}`;

/** Direct link to Shelterluv's adoption application form */
export function adoptionApplyUrl(uniqueId: string, nid: number): string {
  const url = new URL(
    `https://new.shelterluv.com/matchme/adopt/${encodeURIComponent(uniqueId)}`,
  );
  url.searchParams.set("nid", String(nid));
  return url.toString();
}

function normalizePhotos(
  photos: ShelterluvAnimal["photos"],
): ShelterluvPhoto[] {
  const list = Array.isArray(photos) ? photos : Object.values(photos ?? {});
  return list
    .filter((p): p is ShelterluvPhoto => Boolean(p?.url))
    .sort((a, b) => {
      if (a.isCover && !b.isCover) return -1;
      if (!a.isCover && b.isCover) return 1;
      return (a.order_column ?? 0) - (b.order_column ?? 0);
    });
}

/** Strip internal ID suffixes like "Lava** D15508 (Sponsored)" → cleaner label */
export function displayNameFrom(name: string): string {
  return name
    .replace(/\*\*/g, "")
    .replace(/\s+[DC]\d{4,}\b/i, "")
    .replace(/\s*\((?:Sponsored|sponsored)\)\s*$/i, "")
    .trim();
}

function daysSince(unixSeconds: string): number {
  const intake = Number(unixSeconds) * 1000;
  if (!Number.isFinite(intake) || intake <= 0) return 0;
  return Math.max(0, Math.floor((Date.now() - intake) / 86_400_000));
}

export function mapAnimal(raw: ShelterluvAnimal): Animal {
  const photosList = normalizePhotos(raw.photos);
  const coverPhoto =
    photosList.find((p) => p.isCover) ?? photosList[0] ?? null;

  return {
    ...raw,
    displayName: displayNameFrom(raw.name),
    coverPhoto,
    photosList,
    ageLabel: raw.age_group?.name ?? "Unknown",
    daysInCare: daysSince(raw.intake_date),
  };
}

export async function fetchAnimals(type: AnimalType): Promise<Animal[]> {
  const res = await fetch(`${LIST_URL}?animalType=${type}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Shelterluv list failed (${res.status}) for ${type}`);
  }

  const data = (await res.json()) as { animals?: ShelterluvAnimal[] };
  return (data.animals ?? []).map(mapAnimal);
}

export async function findAnimal(
  uniqueId: string,
): Promise<Animal | null> {
  const [dogs, cats] = await Promise.all([
    fetchAnimals("Dog"),
    fetchAnimals("Cat"),
  ]);
  return (
    dogs.find((a) => a.uniqueId === uniqueId) ??
    cats.find((a) => a.uniqueId === uniqueId) ??
    null
  );
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'");
}

function extractKennelDescription(html: string): string | null {
  // Embed SSR encodes the animal JSON with HTML entities inside an attribute.
  const match =
    html.match(/kennel_description&quot;:&quot;([\s\S]*?)&quot;,&quot;/) ??
    html.match(/"kennel_description"\s*:\s*"((?:[^"\\]|\\.)*)"/);

  if (!match?.[1]) return null;

  return decodeHtmlEntities(
    match[1]
      .replace(/\\n/g, "\n")
      .replace(/\\\//g, "/")
      .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) =>
        String.fromCharCode(parseInt(hex, 16)),
      )
      .replace(/\\"/g, '"'),
  ).trim();
}

export async function fetchAnimalBio(
  uniqueId: string,
): Promise<string | null> {
  const res = await fetch(
    `https://new.shelterluv.com/embed/animal/${encodeURIComponent(uniqueId)}`,
    {
      next: { revalidate: 300 },
      headers: { "User-Agent": "BondBetweenDemo/1.0" },
    },
  );

  if (!res.ok) return null;
  const html = await res.text();
  return extractKennelDescription(html);
}

export async function fetchAnimalDetail(
  uniqueId: string,
): Promise<AnimalDetail | null> {
  const animal = await findAnimal(uniqueId);
  if (!animal) return null;

  const bioHtml = await fetchAnimalBio(uniqueId);
  return { ...animal, bioHtml };
}

export function highlightAttributes(attributes: string[]): string[] {
  const preferred = [
    "Good with Dogs",
    "Good with Cats",
    "Good with Kids",
    "Housetrained",
    "Litter Box Trained",
    "Crate trained",
    "Lap cat",
    "Timid / Shy",
    "Timid/Shy",
  ];
  const set = new Set(attributes);
  const primary = preferred.filter((a) => set.has(a));
  const rest = attributes.filter((a) => !preferred.includes(a));
  return [...primary, ...rest];
}
