import type { Metadata } from "next";
import { AnimalBrowse } from "@/components/AnimalBrowse";
import { fetchAnimals } from "@/lib/shelterluv";

export const metadata: Metadata = {
  title: "Dogs for adoption",
  description: "Adoptable dogs from The Bond Between, powered by Shelterluv.",
};

export default async function DogsPage() {
  const animals = await fetchAnimals("Dog");
  return <AnimalBrowse animals={animals} speciesLabel="Dog" />;
}
