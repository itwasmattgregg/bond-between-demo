export type AnimalType = "Dog" | "Cat";

export type ShelterluvPhoto = {
  id: number;
  name: string;
  url: string;
  isCover: boolean;
  order_column: number;
};

export type ShelterluvAnimal = {
  nid: number;
  name: string;
  uniqueId: string;
  sex: string;
  location: string;
  birthday: string;
  age_group: {
    id: number;
    name: string;
    name_with_duration?: string;
  };
  species: string;
  breed: string;
  secondary_breed: string;
  primary_color: string | null;
  secondary_color: string | null;
  weight_group: string | null;
  attributes: string[];
  photos: Record<string, ShelterluvPhoto> | ShelterluvPhoto[];
  intake_date: string;
  campus: string;
  public_url: string;
  adoptable: number;
};

export type Animal = ShelterluvAnimal & {
  displayName: string;
  coverPhoto: ShelterluvPhoto | null;
  photosList: ShelterluvPhoto[];
  ageLabel: string;
  daysInCare: number;
};

export type AnimalDetail = Animal & {
  bioHtml: string | null;
};

export type SortOption =
  | "longest-stay"
  | "shortest-stay"
  | "name-asc"
  | "name-desc";

export type AnimalFilters = {
  query: string;
  sex: string[];
  age: string[];
  breed: string[];
  size: string[];
  attributes: string[];
  sort: SortOption;
};
