import './style.css';

const main = async () => {
  console.log('Hi');
};

main().catch((error: unknown) => console.error(error));

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Actresses and Actors</h1>
    <p>TypeScript exercise with fetch: <code>open the console</code> to see the results</p>
  </main>
`;
