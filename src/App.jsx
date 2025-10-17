import { useEffect, useState } from 'react'
import './App.css'
export default function App() {
	const [count, setCount] = useState(0)

	const subtract = () => setCount((c) => c - 1)
	const addition  = () => setCount((c) => c + 1)
	const reset = () => setCount(0)
	const parity = count % 2 === 0 ? 'Even' : 'Odd'
	const sign = count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Zero'
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'ArrowUp') addition()
			if (e.key === 'ArrowDown') subtract()
			if (e.key === 'r' || e.key === 'R') reset()
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [])
	const tone = count > 0 ? 'positive' : count < 0 ? 'negative' : 'neutral'

	return (
		<main className="app-root">
			<div className="card" role="region" aria-labelledby="counter-title">
				<h1 id="counter-title">Basic Counter</h1>

				<div className="count" aria-live="polite">{count}</div>

				<div className="controls">
					<button className="btn" onClick={subtract} aria-label="Subtract">Subtract</button>
					<button className="btn" onClick={addition} aria-label="Increment">addition</button>
					<button className="btn reset" onClick={reset} aria-label="Reset">Reset</button>
				</div>

				<p className="helper">Click "Subtract" to reduce the value by one, or "Reset" to return to zero.</p>
			</div>
		</main>
	)
}


