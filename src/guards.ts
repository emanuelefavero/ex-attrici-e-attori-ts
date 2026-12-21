import { type Actress, type PersonId, NATIONALITIES } from './types';

export const isActress = (data: unknown): data is Actress => {
  if (typeof data !== 'object' || data === null) return false;

  const {
    id,
    name,
    birth_year,
    death_year,
    biography,
    image,
    most_famous_movies,
    awards,
    nationality,
  } = data as Record<string, unknown>; // Avoid `in` checks for each property

  const hasValidMovies =
    Array.isArray(most_famous_movies) &&
    most_famous_movies.length === 3 &&
    most_famous_movies.every((movie) => typeof movie === 'string');

  const hasValidNationality = NATIONALITIES.some((n) => n === nationality);

  const hasValidDeathYear =
    death_year === undefined || typeof death_year === 'number'; // Optional

  return (
    typeof id === 'number' &&
    typeof name === 'string' &&
    typeof birth_year === 'number' &&
    typeof biography === 'string' &&
    typeof image === 'string' &&
    typeof awards === 'string' &&
    hasValidMovies &&
    hasValidNationality &&
    hasValidDeathYear
  );
};

export const isAllActresses = (data: unknown): data is Actress[] => {
  return Array.isArray(data) && data.every(isActress); // true on empty arrays
};

export const isPersonId = (data: unknown): data is PersonId => {
  return typeof data === 'number';
};

export const isPersonIds = (data: unknown): data is PersonId[] => {
  return Array.isArray(data) && data.every(isPersonId);
};
