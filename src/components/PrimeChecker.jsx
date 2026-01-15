import { useState } from 'react'

function PrimeChecker() {
    const [number, setNumber] = useState('')
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')

    const checkPrime = () => {
        setError('')
        setResult(null)

        const n = parseInt(number, 10)

        if (isNaN(n) || number.trim() === '') {
            setError('Please enter a valid number')
            return
        }

        if (n < 1) {
            setError('Please enter a positive integer')
            return
        }

        if (n > 1000000000) {
            setError('Number too large (max 1 billion)')
            return
        }

        // Check if prime and find factors
        const isPrime = checkIsPrime(n)
        const factors = isPrime ? [] : getFactors(n)

        setResult({
            number: n,
            isPrime,
            factors
        })
    }

    const checkIsPrime = (n) => {
        if (n <= 1) return false
        if (n <= 3) return true
        if (n % 2 === 0 || n % 3 === 0) return false

        for (let i = 5; i * i <= n; i += 6) {
            if (n % i === 0 || n % (i + 2) === 0) {
                return false
            }
        }
        return true
    }

    const getFactors = (n) => {
        const factors = []
        for (let i = 1; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                factors.push(i)
                if (i !== n / i) {
                    factors.push(n / i)
                }
            }
        }
        return factors.sort((a, b) => a - b)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            checkPrime()
        }
    }

    return (
        <div className="calculator-card">
            <h2 className="calculator-title">
                <span className="icon">🔢</span>
                Prime Checker
            </h2>
            <p className="calculator-description">
                Check if a number is prime. A prime number is only divisible by 1 and itself.
            </p>

            <div className="input-group">
                <label className="input-label">Enter a number (n)</label>
                <input
                    type="number"
                    className="input-field"
                    placeholder="e.g., 17"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    onKeyPress={handleKeyPress}
                    min="1"
                />
                {error && <p className="error-message">⚠️ {error}</p>}
            </div>

            <button className="calculate-btn" onClick={checkPrime}>
                Check Prime
            </button>

            {result && (
                <div className="result-container">
                    <div className="prime-result">
                        <div className="prime-icon">
                            {result.isPrime ? '✅' : '❌'}
                        </div>
                        <p className={`prime-text ${result.isPrime ? 'result-value success' : 'result-value danger'}`}>
                            {result.number.toLocaleString()} is {result.isPrime ? 'a Prime Number!' : 'Not a Prime Number'}
                        </p>
                        {!result.isPrime && result.factors.length > 0 && (
                            <p className="factors-list">
                                <strong>Factors:</strong> {result.factors.join(', ')}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default PrimeChecker
