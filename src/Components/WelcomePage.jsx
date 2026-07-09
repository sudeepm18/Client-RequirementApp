import React, { useEffect, useState } from 'react';
import logo from '../assets/logo (1).svg'; // renamed from "logo (1).svg" — clean this up before client build

const WelcomePage = ({ onComplete }) => {
    const [phase, setPhase] = useState('enter'); // enter -> hold -> exit

    useEffect(() => {
        const toHold = setTimeout(() => setPhase('hold'), 100);
        const toExit = setTimeout(() => setPhase('exit'), 2000);
        const complete = setTimeout(() => onComplete(), 2000);

        return () => {
            clearTimeout(toHold);
            clearTimeout(toExit);
            clearTimeout(complete);
        };
    }, [onComplete]);

    const isExiting = phase === 'exit';
    const isEntered = phase !== 'enter';

    return (
        <div
            role="status"
            aria-live="polite"
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-white via-slate-50 to-gray-100 transition-all duration-500 ease-in-out ${isExiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                }`}
        >
            {/* Decorative background blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[100px]"></div>
                <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-blue-600/20 blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-pink-600/20 blur-[120px]"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center">
                <div
                    className={`p-6 bg-white/70 backdrop-blur-md rounded-3xl border border-gray-200 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] mb-10 transition-all duration-700 ease-out motion-reduce:transition-none ${isEntered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'
                        }`}
                >
                    <img
                        src={logo}
                        alt="GWC Logo"
                        className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-md"
                    />
                </div>

                <h1
                    className={`text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 tracking-tight drop-shadow-sm mb-4 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${isEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                        }`}
                >
                    Welcome to GWC
                </h1>

                <p
                    className={`text-gray-500 text-lg md:text-xl font-medium tracking-widest uppercase opacity-0 mt-2 transition-all duration-700 delay-300 ease-out motion-reduce:transition-none ${isEntered ? 'opacity-80 translate-y-0' : 'translate-y-3'
                        }`}
                >
                    Experience The Excellence
                </p>
            </div>

            {/* Loading bar */}
            <div className="absolute bottom-16 md:bottom-24 w-64 h-1.5 bg-gray-200 rounded-full overflow-hidden backdrop-blur-sm border border-gray-300 shadow-inner">
                <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full animate-[loading_1.9s_ease-in-out_forwards] w-0"></div>
            </div>

            <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[loading_1\\.9s_ease-in-out_forwards\\] { animation: none; width: 100%; }
        }
      `}</style>
        </div>
    );
};

export default WelcomePage;