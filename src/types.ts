export type HttpUrl = `http://${string}` | `https://${string}`;

export type Person = {
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: HttpUrl;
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

export type Nationality = (typeof NATIONALITIES)[number];

export type Actress = Person & {
  most_famous_movies: [string, string, string];
  awards: string;
  nationality: Nationality;
};
