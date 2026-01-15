import { useState } from 'react'

function Factorial() {
    const [number, setNumber] = useState('')
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')

    const calculateFactorial = () => {
        setError('')
        setResult(null)

        const n = parseInt(number, 10)

        if (isNaN(n) || number.trim() === '') {
            setError('Please enter a valid number')
            return
        }

        if (n < 0) {
            setError('Factorial is not defined for negative numbers')
            return
        }

        if (n > 170) {
            setError('Number too large (max 170 for precision)')
            return
        }

        // Calculate factorial using BigInt for large numbers
        let factorial = BigInt(1)
        for (let i = BigInt(2); i <= BigInt(n); i++) {
            factorial *= i
        }

        setResult(factorial.toString())
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            calculateFactorial()
        }
    }

    return (
        <div className="calculator-card">
            <h2 className="calculator-title">
                <span className="icon">📊</span>
                Factorial Calculator
            </h2>
            <p className="calculator-description">
                Calculate the factorial (n!) of any non-negative integer.
                Factorial is the product of all positive integers less than or equal to n.
            </p>

            <div className="input-group">
                <label className="input-label">Enter a number (n)</label>
                <input
                    type="number"
                    className="input-field"
                    placeholder="e.g., 5"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    onKeyPress={handleKeyPress}
                    min="0"
                    max="170"
                />
                {error && <p className="error-message">⚠️ {error}</p>}
            </div>

            <button className="calculate-btn" onClick={calculateFactorial}>
                Calculate Factorial
            </button>

            {result !== null && (
                <div className="result-container">
                    <p className="result-label">Result: {number}!</p>
                    <p className="result-value">{result}</p>
                </div>
            )}
        </div>
    )
}

export default Factorial
