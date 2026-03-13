import { useState } from "react";

export default function App() {
	const [count, setCount] = useState(0);

	return (
		<main>
			<h1>Bun + TypeScript + Vite</h1>
			<p>Edit <code>src/App.tsx</code> to get started.</p>
			<button type="button" onClick={() => setCount((c) => c + 1)}>
				Count: {count}
			</button>
		</main>
	);
}
