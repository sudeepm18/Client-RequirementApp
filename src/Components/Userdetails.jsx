import React, { useState, useEffect } from 'react';
import Requirement from './Requirement';
import logo from '../assets/logo (1).svg';

const Userdetails = ({ onNext }) => {
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    role: '',
    companyName: ''
  });
  const [requirementData, setRequirementData] = useState({});
  const [isEntering, setIsEntering] = useState(false);
  
  // Submission & Backend states
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [showSimulateModal, setShowSimulateModal] = useState(false);

  const SCRIPT_URL = (import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').replace(/^['"]|['"]$/g, '').trim();

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    setTimeout(() => setIsEntering(true), 50);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleRequirementChange = (data) => {
    setRequirementData(data);
  };

  const sendDataToSpreadsheet = (payload) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    fetch(SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain', // Prevents CORS preflight check on Google Apps Script Web Apps
      },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json().catch(() => ({})); // Parse JSON, fallback to empty object if not JSON
      })
      .then(json => {
        setSubmitStatus('success');
        const finalPayload = { ...payload, reqId: json.reqId || 'REQ-SUCCESS' };
        setTimeout(() => {
          onNext(finalPayload);
        }, 1800);
      })
      .catch(err => {
        console.error('Submission error:', err);
        setSubmitStatus('error');
        setErrorMessage(err.message || 'Network error: Failed to reach Google Sheets API.');
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (personalInfo.name && personalInfo.role && personalInfo.companyName && requirementData.requirement) {
      const payload = { ...personalInfo, ...requirementData };
      
      // If the backend URL has not been configured in .env yet, open the Simulation modal
      if (!SCRIPT_URL || SCRIPT_URL.trim() === '') {
        setShowSimulateModal(true);
      } else {
        sendDataToSpreadsheet(payload);
      }
    }
  };

  const handleSimulateSuccess = () => {
    setShowSimulateModal(false);
    setSubmitStatus('success');
    const payload = { ...personalInfo, ...requirementData, reqId: 'REQ-SIM' };
    setTimeout(() => {
      onNext(payload);
    }, 1200);
  };

  const inputClasses = "w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg px-4 py-3 outline-none transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-600 focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-gray-400 dark:placeholder-gray-500 shadow-sm";
  const labelClasses = "block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider transition-colors group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400";

  return (
    <div className="min-h-screen w-full flex flex-col items-start justify-start bg-gray-50 dark:bg-gray-950 relative overflow-x-hidden overflow-y-auto transition-colors duration-300">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 dark:from-blue-900/20 via-gray-50 dark:via-gray-950 to-gray-50 dark:to-gray-950 opacity-70 transition-colors duration-300 pointer-events-none fixed"></div>

      <div
        className={`relative z-10 w-full px-6 py-8 md:px-12 md:py-10 transition-all duration-700 ease-out transform ${isEntering ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
      >
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between transition-colors duration-300 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img src={logo} alt="GWC Logo" className="h-10 md:h-12 w-auto object-contain dark:brightness-125" />
            <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-800 hidden sm:block"></div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors duration-300">
                Project Requirements
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5 font-medium text-sm transition-colors duration-300">Please fill in the comprehensive details of your requirement</p>
            </div>
          </div>

          {/* Theme Toggle Button */}
          <div className="mt-4 md:mt-0 self-start md:self-auto">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full mt-2 space-y-8">

          {/* Section 1: Basic Info */}
          <div className="space-y-6 border-b border-gray-200 dark:border-gray-800 pb-8">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">1. Personal Info</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
              <div className="w-full space-y-1.5 group">
                <label htmlFor="name" className={labelClasses}>Full Name</label>
                <input type="text" id="name" name="name" value={personalInfo.name} onChange={handleChange} required placeholder="John Doe" className={inputClasses} />
              </div>

              <div className="w-full space-y-1.5 group">
                <label htmlFor="role" className={labelClasses}>Your Role</label>
                <input type="text" id="role" name="role" value={personalInfo.role} onChange={handleChange} required placeholder="Software Engineer" className={inputClasses} />
              </div>

              <div className="w-full space-y-1.5 group">
                <label htmlFor="companyName" className={labelClasses}>Company Name</label>
                <input type="text" id="companyName" name="companyName" value={personalInfo.companyName} onChange={handleChange} required placeholder="Your Company" className={inputClasses} />
              </div>
            </div>
          </div>

          {/* Render Requirement fields directly from the Requirement component */}
          <Requirement onDataChange={handleRequirementChange} />

          {/* Form Action */}
          <div className="pt-4 flex justify-end w-full">
            <button
              type="submit"
              className="w-full md:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:ring-4 focus:ring-blue-500/30 flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>Submit Requirements</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
          </div>

        </form>
      </div>

      {/* Submitting / Loading Screen */}
      {submitStatus === 'submitting' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950/80 backdrop-blur-md transition-opacity duration-300">
          <div className="flex flex-col items-center p-8 max-w-sm text-center">
            {/* Spinning Loader */}
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
              <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Saving Requirements</h3>
            <p className="text-gray-400 text-sm">Storing your responses directly into the Google Spreadsheet backend. Please wait...</p>
          </div>
        </div>
      )}

      {/* Success Screen */}
      {submitStatus === 'success' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950/80 backdrop-blur-md transition-opacity duration-300">
          <div className="flex flex-col items-center p-8 max-w-sm text-center animate-bounce-short">
            {/* Success Checkmark Circle */}
            <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <svg className="w-10 h-10 text-emerald-400 animate-scale-in" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Data Saved!</h3>
            <p className="text-gray-400 text-sm">Your project requirement has been stored successfully. Loading dashboard...</p>
          </div>
        </div>
      )}

      {/* Error Screen */}
      {submitStatus === 'error' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950/85 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl mx-4 text-center">
            {/* Warning Icon */}
            <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mb-6 mx-auto">
              <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Submission Failed</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{errorMessage}</p>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
              <button
                type="button"
                onClick={() => sendDataToSpreadsheet({ ...personalInfo, ...requirementData })}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm shadow-md transition-colors"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitStatus('idle');
                  setShowSimulateModal(true);
                }}
                className="px-6 py-2.5 bg-gray-150 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-semibold rounded-lg text-sm border border-gray-300 dark:border-gray-700 transition-colors"
              >
                Show Data / Simulate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Backend Simulation / Empty URL Modal */}
      {showSimulateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-md p-4 transition-all duration-300">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl max-w-xl w-full flex flex-col overflow-hidden max-h-[90vh] animate-scale-in">
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-gray-150 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Backend Simulation Mode</h3>
              </div>
              <button 
                onClick={() => setShowSimulateModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-left">
              <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-lg text-amber-800 dark:text-amber-300 text-sm font-medium">
                <p className="font-bold mb-1">Google Sheets Web App URL is not configured.</p>
                <p className="opacity-90">To store data, deploy your Apps Script and set <code className="bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded text-xs font-mono">VITE_GOOGLE_SCRIPT_URL</code> in your project's <code className="bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded text-xs font-mono">.env</code> file.</p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Form Payload (JSON)</label>
                <textarea
                  readOnly
                  rows="8"
                  value={JSON.stringify({ ...personalInfo, ...requirementData }, null, 2)}
                  className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-xs font-mono rounded-lg p-4 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-between items-center text-xs text-gray-400 dark:text-gray-500">
                <span>Copy this payload to back it up if needed.</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify({ ...personalInfo, ...requirementData }, null, 2));
                    alert("JSON copied to clipboard!");
                  }}
                  className="text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 font-semibold flex items-center gap-1 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                  Copy JSON
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900/60 border-t border-gray-150 dark:border-gray-800 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSimulateModal(false)}
                className="px-5 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm transition-colors border border-gray-200 dark:border-gray-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSimulateSuccess}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm shadow-md transition-colors"
              >
                Simulate Success & Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Keyframes styles for custom micro-animations */}
      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes bounceShort {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-short {
          animation: bounceShort 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Userdetails;
