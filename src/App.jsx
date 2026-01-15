import { useState } from 'react'
import Factorial from './components/Factorial'
import Fibonacci from './components/Fibonacci'
import PrimeChecker from './components/PrimeChecker'

function App() {
    const [activeTab, setActiveTab] = useState('factorial')

    const tabs = [
        { id: 'factorial', label: '📊 Factorial' },
        { id: 'fibonacci', label: '🌀 Fibonacci' },
        { id: 'prime', label: '🔢 Prime Check' }
    ]

    const renderCalculator = () => {
        switch (activeTab) {
            case 'factorial':
                return <Factorial key="factorial" />
            case 'fibonacci':
                return <Fibonacci key="fibonacci" />
            case 'prime':
                return <PrimeChecker key="prime" />
            default:
                return <Factorial key="factorial" />
        }
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <h1 className="app-title">Math Calculator</h1>
                <p className="app-subtitle">Factorial • Fibonacci • Prime Number</p>
            </header>

            <nav className="tab-navigation">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>

            {renderCalculator()}
        </div>
    )
}

export default App
