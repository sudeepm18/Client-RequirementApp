import { useState } from 'react'
import './App.css'
import Userdetails from './Components/Userdetails'

function App() {
  const [currentStep, setCurrentStep] = useState('details'); // 'details', 'main'
  const [userData, setUserData] = useState(null);

  const handleDetailsComplete = (data) => {
    setUserData(data);
    setCurrentStep('main');
  };

  const handleReset = () => {
    setUserData(null);
    setCurrentStep('details');
  };

  const handleDownloadJSON = () => {
    if (!userData) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `requirement_${userData.reqId || 'summary'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <>
      {currentStep === 'details' && (
        <Userdetails onNext={handleDetailsComplete} />
      )}
      
      {/* Main App Content - Thank You Page */}
      <div className={`transition-opacity duration-1000 ${currentStep !== 'main' ? 'hidden opacity-0' : 'opacity-100'}`}>
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 relative overflow-x-hidden overflow-y-auto px-4 py-12 transition-colors duration-300">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 dark:from-blue-900/20 via-gray-50 dark:via-gray-950 to-gray-50 dark:to-gray-950 opacity-70 pointer-events-none fixed"></div>

          <div className="relative z-10 max-w-xl w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 md:p-10 shadow-2xl text-center space-y-6 animate-scale-in">
            {/* Animated Check Icon */}
            <div className="w-24 h-24 bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.15)]">
              <svg className="w-12 h-12 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Thank You!
              </h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                Your project requirements have been successfully submitted and stored.
              </p>
            </div>

            {/* Submission Detail Card */}
            {userData && (
              <div className="bg-gray-50 dark:bg-gray-950/50 border border-gray-150 dark:border-gray-800/80 rounded-2xl p-6 text-left space-y-3.5">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800">
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Submission Receipt</span>
                  <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full font-mono">
                    {userData.reqId || 'REQ-SUCCESS'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Full Name</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.name}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Company</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.companyName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Your Role</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.role}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Requirement Type</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.requirement}</span>
                  </div>
                </div>
              </div>
            )}

            <p className="text-xs text-gray-400 dark:text-gray-500">
              Our engineering team will review the details and reach out shortly to discuss the next steps.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:ring-4 focus:ring-blue-500/30 flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <span>Submit Another</span>
              </button>
              
              <button
                type="button"
                onClick={handleDownloadJSON}
                className="w-full sm:w-auto px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-bold text-sm rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download Copy</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
}

export default App;
