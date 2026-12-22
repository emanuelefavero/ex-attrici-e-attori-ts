import './style.css';
import { createRandomCouple, errorHandler } from './api';

const main = async () => {
  const randomCouple = await createRandomCouple();
  console.log('Random couple:', randomCouple);
};

await main().catch(errorHandler);

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Actresses and Actors</h1>
    <p>TypeScript exercise with fetch: <code>open the console</code> to see the results</p>
  </main>
`;
