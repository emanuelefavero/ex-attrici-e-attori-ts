export type Person = {
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: string;
};

export type PersonId = Person['id'];

export const NATIONALITIES = [
  'American',
  'British',
  'Australian',
  'Israeli-American',
  'South African',
  'French',
  'Indian',
  'Israeli',
  'Spanish',
  'South Korean',
  'Chinese',
] as const;

export const ADDITIONAL_NATIONALITIES = [
  'Scottish',
  'New Zealand',
  'Hong Kong',
  'German',
  'Canadian',
  'Irish',
] as const;

export type Nationality = (typeof NATIONALITIES)[number];

export type AdditionalNationality = (typeof ADDITIONAL_NATIONALITIES)[number];

export type FamousMovies = [string, string, string];

export type Actress = Person & {
  most_famous_movies: FamousMovies;
  awards: string;
  nationality: Nationality;
};

export type Actor = Person & {
  known_for: FamousMovies;
  awards: [string] | [string, string];
  nationality: Nationality | AdditionalNationality;
};
