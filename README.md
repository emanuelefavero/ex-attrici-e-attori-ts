# Attrici e Attori TS

<img src="public/favicon.svg" alt="TypeScript" width="48" />

Esercizio TypeScript con fetch, dal mio corso web dev (specializzazione Frontend).

## Sviluppo locale

Per avviare il progetto in locale, eseguire i seguenti comandi:

```bash
npm install
npm run dev
```

Aprire il browser e navigare all'indirizzo [http://localhost:5173/](http://localhost:5173/)

> Per svolgere l’esercizio, clona e avvia in locale il backend del repository [boolean-it/resources](https://github.com/boolean-it/resources) sulla porta `3333`.

## Consegna

### Milestone 1

Crea un type alias `Person` per rappresentare una persona generica.

Il tipo deve includere le seguenti proprietà.

- `id` → numero identificativo, non modificabile
- `name` → nome completo, stringa non modificabile
- `birth_year` → anno di nascita, numero
- `death_year` → anno di morte, numero opzionale
- `biography` → breve biografia, stringa
- `image` → URL dell'immagine, stringa

### Milestone 2

Crea un type alias `Actress` che, oltre a tutte le proprietà di `Person`, aggiunge le seguenti proprietà.

- `most_famous_movies` → una tuple di 3 stringhe
- `awards` → una stringa
- `nationality` → una stringa tra un insieme definito di valori

Le nazionalità accettate sono `American`, `British`, `Australian`, `Israeli-American`, `South African`, `French`, `Indian`, `Israeli`, `Spanish`, `South Korean`, `Chinese`.

### Milestone 3

Crea una funzione `getActress` che, dato un `id`, effettua una chiamata a `GET /actresses/:id`.

La funzione deve restituire l’oggetto `Actress`, se esiste, oppure `null` se non trovato.

Utilizza un type guard chiamato `isActress` per assicurarti che la struttura del dato ricevuto sia corretta.

### Milestone 4

Crea una funzione `getAllActresses` che chiama `GET /actresses`.

La funzione deve restituire un array di oggetti `Actress`. Può essere anche un array vuoto.

### Milestone 5

Crea una funzione `getActresses` che riceve un array di numeri (gli `id` delle attrici).

Per ogni `id` nell’array, usa la funzione `getActress` che hai creato nella Milestone 3 per recuperare l’attrice corrispondente.

L'obiettivo è ottenere una lista di risultati in parallelo, quindi dovrai usare `Promise.all`.

La funzione deve restituire un array contenente elementi di tipo `Actress` oppure `null` (se l’attrice non è stata trovata).

### Bonus 1

Crea le funzioni `createActress` e `updateActress`.

Utilizza gli Utility Types.

- `Omit` → per creare un'attrice senza passare `id`, che verrà generato casualmente.
- `Partial` → per permettere l’aggiornamento di qualsiasi proprietà tranne `id` e `name`.

### Bonus 2

Crea un tipo `Actor`, che estende `Person` con le seguenti differenze rispetto ad `Actress`.

- `known_for` → una tuple di 3 stringhe
- `awards` → array di una o due stringhe
- `nationality` → le stesse di `Actress` più `Scottish`, `New Zealand`, `Hong Kong`, `German`, `Canadian`, `Irish`

Implementa anche le versioni `getActor`, `getAllActors`, `getActors`, `createActor`, `updateActor`.

### Bonus 3

Crea la funzione `createRandomCouple` che usa `getAllActresses` e `getAllActors` per restituire un array che ha sempre due elementi. Al primo posto una `Actress` casuale e al secondo posto un `Actor` casuale.

&nbsp;

---

&nbsp;

[**Go To Top &nbsp; ⬆️**](#attrici-e-attori-ts)
