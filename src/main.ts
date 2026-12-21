import './style.css';
import { getActress, getActresses, getAllActresses, errorHandler } from './api';

const main = async () => {
  const [firstActress, allActresses, selectedActresses] = await Promise.all([
    getActress(1),
    getAllActresses(),
    getActresses([2, 3]),
  ]);

  console.log({
    firstActress,
    allActresses,
    selectedActresses,
  });
};

await main().catch(errorHandler);

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Actresses and Actors</h1>
    <p>TypeScript exercise with fetch: <code>open the console</code> to see the results</p>
  </main>
`;
