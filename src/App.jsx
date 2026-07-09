import { useState } from 'react'
import './App.css'
import Userdetails from './Components/Userdetails'

function App() {
  const [currentStep, setCurrentStep] = useState('details') // 'details', 'main'
  const [userData, setUserData] = useState(null)
  const [count, setCount] = useState(0)

  const handleDetailsComplete = (data) => {
    setUserData(data)
    setCurrentStep('main')
  }

  return (
    <>
      {currentStep === 'details' && (
        <Userdetails onNext={handleDetailsComplete} />
      )}
      
      {/* Main App Content */}
      <div className={`transition-opacity duration-1000 ${currentStep !== 'main' ? 'hidden opacity-0' : 'opacity-100'}`}>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
            Welcome, {userData?.name || 'Guest'}!
          </h1>
          {(userData?.role || userData?.companyName) && (
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 text-center">
              {userData?.role}{userData?.role && userData?.companyName ? ' at ' : ''}{userData?.companyName}
            </p>
          )}
          <button 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md transition-colors"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </div>
      </div>
    </>
  )
}

export default App
