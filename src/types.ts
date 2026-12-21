export type HttpUrl = `http://${string}` | `https://${string}`;

export type Person = {
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: HttpUrl;
};
