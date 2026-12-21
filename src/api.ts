import type { PersonId } from './types';
import { isActress, isPersonId } from './guards';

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

export const getActress = async (id: PersonId) => {
  if (!isPersonId(id)) throw new Error(`Invalid Actress ID: ${String(id)}`);

  try {
    return await fetchJson(`${ACTRESSES_ENDPOINT}/${id}`, isActress);
  } catch (error) {
    if (error instanceof Error) console.error(error.message);
    else console.error(error);
    return null;
  }
};
