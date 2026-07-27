"use client";

import { useMemo, useState } from "react";
import type { Animal, AnimalFilters, SortOption } from "@/lib/types";
import {
  DEFAULT_FILTERS,
  activeFilterCount,
  filterAndSortAnimals,
  uniqueSorted,
} from "@/lib/filter-animals";
import { AnimalCard } from "./AnimalCard";

type Props = {
  animals: Animal[];
  speciesLabel: string;
};

function MultiSelect({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  if (options.length === 0) return null;

  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold tracking-wide text-teal uppercase">
        {label}
      </span>
      <select
        multiple
        value={selected}
        onChange={(e) =>
          onChange(Array.from(e.target.selectedOptions, (o) => o.value))
        }
        className="min-h-24 w-full rounded-xl border border-teal/15 bg-white/90 px-2 py-2 text-sm text-ink shadow-sm focus:border-mint focus:outline-none focus:ring-2 focus:ring-mint/40"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <span className="block text-[11px] text-ink-soft">
        Hold Cmd/Ctrl to pick more than one
      </span>
    </label>
  );
}

function ChipToggle({
  options,
  selected,
  onChange,
}: {
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() =>
              onChange(
                on ? selected.filter((s) => s !== opt) : [...selected, opt],
              )
            }
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              on
                ? "bg-teal text-foam"
                : "bg-white/80 text-ink-soft ring-1 ring-teal/10 hover:bg-mist"
            }`}
            aria-pressed={on}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function AnimalBrowse({ animals, speciesLabel }: Props) {
  const [filters, setFilters] = useState<AnimalFilters>(DEFAULT_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const options = useMemo(
    () => ({
      sex: uniqueSorted(animals.map((a) => a.sex)),
      age: uniqueSorted(animals.map((a) => a.ageLabel)),
      breed: uniqueSorted(animals.map((a) => a.breed)),
      size: uniqueSorted(animals.map((a) => a.weight_group)),
      attributes: uniqueSorted(animals.flatMap((a) => a.attributes)),
    }),
    [animals],
  );

  const visible = useMemo(
    () => filterAndSortAnimals(animals, filters),
    [animals, filters],
  );

  const count = activeFilterCount(filters);

  function patch(partial: Partial<AnimalFilters>) {
    setFilters((prev) => ({ ...prev, ...partial }));
  }

  function reset() {
    setFilters(DEFAULT_FILTERS);
  }

  const filterPanel = (
    <div className="space-y-5">
      <label className="block space-y-1.5">
        <span className="text-xs font-semibold tracking-wide text-teal uppercase">
          Search by name
        </span>
        <input
          type="search"
          value={filters.query}
          onChange={(e) => patch({ query: e.target.value })}
          placeholder={`Find a ${speciesLabel.toLowerCase()}…`}
          className="w-full rounded-xl border border-teal/15 bg-white/90 px-3 py-2.5 text-sm shadow-sm focus:border-mint focus:outline-none focus:ring-2 focus:ring-mint/40"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold tracking-wide text-teal uppercase">
          Sort
        </span>
        <select
          value={filters.sort}
          onChange={(e) => patch({ sort: e.target.value as SortOption })}
          className="w-full rounded-xl border border-teal/15 bg-white/90 px-3 py-2.5 text-sm shadow-sm focus:border-mint focus:outline-none focus:ring-2 focus:ring-mint/40"
        >
          <option value="longest-stay">Longest waiting</option>
          <option value="shortest-stay">Newest arrivals</option>
          <option value="name-asc">Name A–Z</option>
          <option value="name-desc">Name Z–A</option>
        </select>
      </label>

      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-teal uppercase">
          Sex
        </p>
        <ChipToggle
          options={options.sex}
          selected={filters.sex}
          onChange={(sex) => patch({ sex })}
        />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-teal uppercase">
          Age
        </p>
        <ChipToggle
          options={options.age}
          selected={filters.age}
          onChange={(age) => patch({ age })}
        />
      </div>

      <MultiSelect
        label="Breed"
        options={options.breed}
        selected={filters.breed}
        onChange={(breed) => patch({ breed })}
      />

      {options.size.length > 0 && (
        <MultiSelect
          label="Size"
          options={options.size}
          selected={filters.size}
          onChange={(size) => patch({ size })}
        />
      )}

      <MultiSelect
        label="Attributes"
        options={options.attributes}
        selected={filters.attributes}
        onChange={(attributes) => patch({ attributes })}
      />

      <button
        type="button"
        onClick={reset}
        className="w-full rounded-full border border-teal/20 px-4 py-2 text-sm font-medium text-teal hover:bg-mist"
      >
        Clear filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-mint-deep">
            Live from Shelterluv
          </p>
          <h1 className="font-display text-4xl text-teal sm:text-5xl">
            {speciesLabel}s for adoption
          </h1>
          <p className="mt-2 max-w-xl text-ink-soft">
            Native scrolling, real filters, and shareable links — the iframe,
            politely shown the door.
          </p>
        </div>
        <p className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-teal">
          {visible.length} of {animals.length}
        </p>
      </div>

      <div className="sticky top-0 z-10 -mx-4 mb-4 border-b border-teal/10 bg-foam/95 px-4 py-3 backdrop-blur md:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal px-4 py-3 text-sm font-semibold text-foam"
        >
          Filters & sort
          {count > 0 ? (
            <span className="rounded-full bg-mint px-2 py-0.5 text-xs text-teal">
              {count}
            </span>
          ) : null}
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-6 rounded-2xl bg-white/60 p-4 ring-1 ring-teal/10">
            {filterPanel}
          </div>
        </aside>

        <div>
          {visible.length === 0 ? (
            <p className="rounded-2xl bg-white/70 p-8 text-center text-ink-soft ring-1 ring-teal/10">
              No matches — try clearing a filter or two.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {visible.map((animal) => (
                <li key={animal.uniqueId}>
                  <AnimalCard animal={animal} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-teal/40"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-foam p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl text-teal">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-teal"
              >
                Done
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
