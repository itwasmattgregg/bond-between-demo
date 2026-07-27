import type { Metadata } from "next";
import { AnimalBrowse } from "@/components/AnimalBrowse";
import { fetchAnimals } from "@/lib/shelterluv";

export const metadata: Metadata = {
  title: "Cats for adoption",
  description: "Adoptable cats from The Bond Between, powered by Shelterluv.",
};

export default async function CatsPage() {
  const animals = await fetchAnimals("Cat");
  return <AnimalBrowse animals={animals} speciesLabel="Cat" />;
}
