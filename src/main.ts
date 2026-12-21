import './style.css';
import { getActress, getAllActresses, errorHandler } from './api';

const main = async () => {
  const [firstActress, allActresses] = await Promise.all([
    getActress(1),
    getAllActresses(),
  ]);

  console.log({
    firstActress,
    allActresses,
  });
};

main().catch(errorHandler);

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Actresses and Actors</h1>
    <p>TypeScript exercise with fetch: <code>open the console</code> to see the results</p>
  </main>
`;
