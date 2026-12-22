import {
  NATIONALITIES,
  ADDITIONAL_NATIONALITIES,
  type Actress,
  type Actor,
  type Person,
  type PersonId,
  type FamousMovies,
} from './types';

const isRecord = (data: unknown): data is Record<string, unknown> =>
  typeof data === 'object' && data !== null && !Array.isArray(data);

export const isPersonId = (data: unknown): data is PersonId => {
  return typeof data === 'number';
};

export const isPersonIds = (data: unknown): data is PersonId[] => {
  return Array.isArray(data) && data.every(isPersonId);
};

const isPerson = (data: unknown): data is Person & Record<string, unknown> => {
  if (!isRecord(data)) return false;

  const { id, name, birth_year, death_year, biography, image } = data;

  const hasValidDeathYear =
    !('death_year' in data) || typeof death_year === 'number';

  return (
    isPersonId(id) &&
    typeof name === 'string' &&
    typeof birth_year === 'number' &&
    hasValidDeathYear &&
    typeof biography === 'string' &&
    typeof image === 'string'
  );
};

const isFamousMovies = (data: unknown): data is FamousMovies =>
  Array.isArray(data) &&
  data.length === 3 &&
  data.every((movie) => typeof movie === 'string');

/** Actress type guard */
export const isActress = (data: unknown): data is Actress => {
  if (!isPerson(data)) return false;

  const { most_famous_movies, awards, nationality } = data;

  const hasMostFamousMovies = isFamousMovies(most_famous_movies);
  const hasAwards = typeof awards === 'string';
  const hasNationality = NATIONALITIES.some((n) => n === nationality);

  return hasMostFamousMovies && hasAwards && hasNationality;
};

/** Actor type guard */
export const isActor = (data: unknown): data is Actor => {
  if (!isPerson(data)) return false;

  const { known_for, awards, nationality } = data;

  const hasKnownFor = isFamousMovies(known_for);
  const hasAwards =
    Array.isArray(awards) &&
    (awards.length === 1 || awards.length === 2) &&
    awards.every((a) => typeof a === 'string');
  const hasNationality = [...NATIONALITIES, ...ADDITIONAL_NATIONALITIES].some(
    (n) => n === nationality,
  );

  return hasKnownFor && hasAwards && hasNationality;
};

/** All actresses type guard */
export const isAllActresses = (data: unknown): data is Actress[] => {
  return Array.isArray(data) && data.every(isActress); // true on empty arrays
};

/** All actors type guard */
export const isAllActors = (data: unknown): data is Actor[] => {
  return Array.isArray(data) && data.every(isActor);
};
