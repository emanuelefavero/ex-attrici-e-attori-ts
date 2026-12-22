import type { PersonId, Actress, Actor } from './types';
import {
  isActress,
  isActor,
  isAllActresses,
  isAllActors,
  isPersonId,
  isPersonIds,
} from './guards';

const API_URL = 'http://localhost:3333';
const ACTRESSES_ENDPOINT = `${API_URL}/actresses`;
const ACTORS_ENDPOINT = `${API_URL}/actors`;

const fetchJson = async <T>(
  url: string,
  isValid: (data: unknown) => data is T,
  options?: RequestInit,
) => {
  const response = await fetch(url, options);

  if (!response.ok)
    throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);

  const data: unknown = await response.json();

  if (!isValid(data)) throw new Error(`Invalid data: ${JSON.stringify(data)}`);

  return data;
};

export const errorHandler = (error: unknown) => {
  if (error instanceof Error) console.error(error.message);
  else console.error(error);
};

// ACTRESSES
export const getActress = async (id: PersonId) => {
  if (!isPersonId(id)) throw new Error(`Invalid Actress ID: ${String(id)}`);

  try {
    return await fetchJson(`${ACTRESSES_ENDPOINT}/${id}`, isActress);
  } catch (error) {
    errorHandler(error);
    return null;
  }
};

export const getAllActresses = () =>
  fetchJson(ACTRESSES_ENDPOINT, isAllActresses);

export const getActresses = (ids: PersonId[]) => {
  if (!isPersonIds(ids))
    throw new Error(`Invalid Actress IDs: ${JSON.stringify(ids)}`);

  return Promise.all(ids.map((id) => getActress(id)));
};

export const createActress = (data: Omit<Actress, 'id'>): Actress => ({
  ...data,
  id: Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
});

export const updateActress = (
  actress: Actress,
  updates: Partial<Omit<Actress, 'id' | 'name'>>, // Compile-time safety
): Actress => ({
  ...actress,
  ...updates,

  // Runtime safety
  id: actress.id,
  name: actress.name,
});

// ACTORS
export const getActor = async (id: PersonId) => {
  if (!isPersonId(id)) throw new Error(`Invalid Actor ID: ${String(id)}`);

  try {
    return await fetchJson(`${ACTORS_ENDPOINT}/${id}`, isActor);
  } catch (error) {
    errorHandler(error);
    return null;
  }
};

export const getAllActors = () => fetchJson(ACTORS_ENDPOINT, isAllActors);

export const getActors = (ids: PersonId[]) => {
  if (!isPersonIds(ids))
    throw new Error(`Invalid Actor IDs: ${JSON.stringify(ids)}`);

  return Promise.all(ids.map((id) => getActor(id)));
};

export const createActor = (data: Omit<Actor, 'id'>): Actor => ({
  ...data,
  id: Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
});

export const updateActor = (
  actor: Actor,
  updates: Partial<Omit<Actor, 'id' | 'name'>>, // Compile-time safety
): Actor => ({
  ...actor,
  ...updates,

  // Runtime safety
  id: actor.id,
  name: actor.name,
});

// RANDOM COUPLE
export const createRandomCouple = async (): Promise<
  [Actress, Actor] | null
> => {
  const [actresses, actors] = await Promise.all([
    getAllActresses(),
    getAllActors(),
  ]);

  const randomActress = actresses[Math.floor(Math.random() * actresses.length)];
  const randomActor = actors[Math.floor(Math.random() * actors.length)];

  if (!randomActress || !randomActor) return null;

  return [randomActress, randomActor];
};
