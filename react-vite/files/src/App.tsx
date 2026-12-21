import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="card">
      <h1>React + Vite</h1>
      <p>Edit <code>src/App.tsx</code> and save to see instant updates.</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>
    </main>
  );
}
