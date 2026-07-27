import type { Animal, AnimalFilters, SortOption } from "./types";

export const DEFAULT_FILTERS: AnimalFilters = {
  query: "",
  sex: [],
  age: [],
  breed: [],
  size: [],
  attributes: [],
  sort: "longest-stay",
};

export function uniqueSorted(values: (string | null | undefined)[]): string[] {
  return [...new Set(values.filter((v): v is string => Boolean(v)))].sort(
    (a, b) => a.localeCompare(b),
  );
}

export function filterAndSortAnimals(
  animals: Animal[],
  filters: AnimalFilters,
): Animal[] {
  const q = filters.query.trim().toLowerCase();

  let result = animals.filter((animal) => {
    if (q) {
      const hay = `${animal.displayName} ${animal.name} ${animal.breed}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.sex.length && !filters.sex.includes(animal.sex)) return false;
    if (filters.age.length && !filters.age.includes(animal.ageLabel))
      return false;
    if (filters.breed.length && !filters.breed.includes(animal.breed))
      return false;
    if (
      filters.size.length &&
      (!animal.weight_group || !filters.size.includes(animal.weight_group))
    ) {
      return false;
    }
    if (
      filters.attributes.length &&
      !filters.attributes.every((attr) => animal.attributes.includes(attr))
    ) {
      return false;
    }
    return true;
  });

  result = [...result].sort((a, b) => compareAnimals(a, b, filters.sort));
  return result;
}

function compareAnimals(a: Animal, b: Animal, sort: SortOption): number {
  switch (sort) {
    case "name-asc":
      return a.displayName.localeCompare(b.displayName);
    case "name-desc":
      return b.displayName.localeCompare(a.displayName);
    case "shortest-stay":
      return a.daysInCare - b.daysInCare;
    case "longest-stay":
    default:
      return b.daysInCare - a.daysInCare;
  }
}

export function activeFilterCount(filters: AnimalFilters): number {
  return (
    (filters.query.trim() ? 1 : 0) +
    filters.sex.length +
    filters.age.length +
    filters.breed.length +
    filters.size.length +
    filters.attributes.length
  );
}
