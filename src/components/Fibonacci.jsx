import { useState } from 'react'

function Fibonacci() {
    const [number, setNumber] = useState('')
    const [series, setSeries] = useState([])
    const [error, setError] = useState('')

    const generateFibonacci = () => {
        setError('')
        setSeries([])

        const n = parseInt(number, 10)

        if (isNaN(n) || number.trim() === '') {
            setError('Please enter a valid number')
            return
        }

        if (n <= 0) {
            setError('Please enter a positive number')
            return
        }

        if (n > 50) {
            setError('Maximum 50 terms allowed for display')
            return
        }

        // Generate Fibonacci series
        const fib = []
        for (let i = 0; i < n; i++) {
            if (i === 0) {
                fib.push(0)
            } else if (i === 1) {
                fib.push(1)
            } else {
                fib.push(fib[i - 1] + fib[i - 2])
            }
        }

        setSeries(fib)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            generateFibonacci()
        }
    }

    const getSum = () => {
        return series.reduce((acc, curr) => acc + curr, 0)
    }

    return (
        <div className="calculator-card">
            <h2 className="calculator-title">
                <span className="icon">🌀</span>
                Fibonacci Generator
            </h2>
            <p className="calculator-description">
                Generate the Fibonacci sequence up to n terms. Each number is the sum of the two preceding ones.
            </p>

            <div className="input-group">
                <label className="input-label">Number of terms (n)</label>
                <input
                    type="number"
                    className="input-field"
                    placeholder="e.g., 10"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    onKeyPress={handleKeyPress}
                    min="1"
                    max="50"
                />
                {error && <p className="error-message">⚠️ {error}</p>}
            </div>

            <button className="calculate-btn" onClick={generateFibonacci}>
                Generate Series
            </button>

            {series.length > 0 && (
                <div className="result-container">
                    <p className="result-label">Fibonacci Series ({series.length} terms)</p>
                    <div className="fibonacci-series">
                        {series.map((num, index) => (
                            <span key={index} className="fib-number">
                                {num.toLocaleString()}
                            </span>
                        ))}
                    </div>
                    <p className="result-label" style={{ marginTop: '1.5rem' }}>Sum of Series</p>
                    <p className="result-value">{getSum().toLocaleString()}</p>
                </div>
            )}
        </div>
    )
}

export default Fibonacci
