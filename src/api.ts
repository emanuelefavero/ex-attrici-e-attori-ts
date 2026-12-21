import type { PersonId } from './types';
import { isActress, isPersonId, isPersonIds, isAllActresses } from './guards';

export const API_URL = 'http://localhost:3333';
const ACTRESSES_ENDPOINT = `${API_URL}/actresses`;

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
