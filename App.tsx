
import React, { useState, useEffect } from 'react';
import { ViewState, ValentineDay } from './types';
import { VALENTINE_DAYS } from './constants';
import FloatingHearts from './components/FloatingHearts';
import DayModal from './components/DayModal';
import FinalProposal from './components/FinalProposal';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedDay, setSelectedDay] = useState<ValentineDay | null>(null);
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, mins: number, secs: number} | null>(null);

  // Calculate countdown to Valentine's Day (Feb 14)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let vDay = new Date(currentYear, 1, 14); // Feb is index 1
      
      // If today is after Feb 14, countdown to next year
      if (now > vDay) {
        vDay = new Date(currentYear + 1, 1, 14);
      }

      const diff = vDay.getTime() - now.getTime();
      
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / 1000 / 60) % 60),
        secs: Math.floor((diff / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getDayStatus = (dateStr: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentDate = now.getDate();
    
    // Parse the date string like "Feb 7"
    const dayMatch = dateStr.match(/\d+/);
    if (!dayMatch) return 'FUTURE';
    
    const dayNum = parseInt(dayMatch[0]);
    
    // Valentine week is always February (Month index 1)
    if (currentMonth === 1) {
      if (currentDate === dayNum) return 'TODAY';
      if (currentDate > dayNum) return 'PAST';
    } else if (currentMonth > 1) {
      return 'PAST';
    }
    
    return 'FUTURE';
  };

  const isValentineDay = () => {
    const now = new Date();
    return now.getMonth() === 1 && now.getDate() === 14;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-pink-100 text-gray-800 selection:bg-pink-200">
      <FloatingHearts />
      
      {/* Navigation Header */}
      <nav className="relative z-10 px-6 py-4 flex justify-between items-center bg-white/30 backdrop-blur-sm border-b border-white/40 sticky top-0 shadow-sm">
        <div 
          className="text-2xl font-romantic font-bold text-pink-600 cursor-pointer flex items-center gap-2"
          onClick={() => setView('HOME')}
        >
          <span className="animate-pulse">❤️</span> Valentine Week
        </div>
        <div className="hidden sm:block text-pink-400 text-sm font-bold tracking-widest uppercase">
          7 Days • 7 Feelings • 1 Love Story
        </div>
        {timeLeft && (
          <div className="text-xs font-bold text-red-400 bg-red-50 px-3 py-1 rounded-full border border-red-100 flex items-center gap-1">
             <span className="animate-pulse">⏱️</span> {timeLeft.days}d {timeLeft.hours}h {timeLeft.mins}m
          </div>
        )}
      </nav>

      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {view === 'HOME' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-8xl font-romantic font-bold text-pink-600 mb-4 drop-shadow-md">
                Valentine Week ❤️
              </h1>
              <p className="text-lg md:text-2xl text-pink-400 font-medium tracking-wide max-w-2xl mx-auto italic">
                "Real time, real feelings, real love."
              </p>
            </div>

            {/* Countdown Banner Mobile */}
            {timeLeft && (
              <div className="sm:hidden mb-8 bg-white/40 backdrop-blur-md p-4 rounded-2xl border border-white/50 text-center shadow-inner">
                <p className="text-xs uppercase tracking-widest text-pink-500 font-bold mb-2">Countdown to Valentine's Day</p>
                <div className="flex justify-center gap-4 text-pink-600">
                  <div className="flex flex-col"><span className="text-xl font-bold">{timeLeft.days}</span><span className="text-[10px] uppercase">Days</span></div>
                  <div className="flex flex-col"><span className="text-xl font-bold">{timeLeft.hours}</span><span className="text-[10px] uppercase">Hrs</span></div>
                  <div className="flex flex-col"><span className="text-xl font-bold">{timeLeft.mins}</span><span className="text-[10px] uppercase">Mins</span></div>
                  <div className="flex flex-col"><span className="text-xl font-bold text-red-500">{timeLeft.secs}</span><span className="text-[10px] uppercase">Secs</span></div>
                </div>
              </div>
            )}

            {/* Grid of Days */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {VALENTINE_DAYS.map((day, index) => {
                const status = getDayStatus(day.date);
                return (
                  <div
                    key={day.id}
                    onClick={() => setSelectedDay(day)}
                    className={`group relative overflow-hidden rounded-3xl p-8 cursor-pointer transition-all duration-300 border-2 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center
                      ${day.color} shadow-lg backdrop-blur-sm bg-opacity-60
                      animate-in fade-in slide-in-from-bottom-10
                      ${status === 'TODAY' ? 'ring-4 ring-pink-400 ring-offset-2 ring-offset-pink-50' : ''}`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {status === 'TODAY' && (
                      <div className="absolute top-4 right-4 bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce shadow-md z-10">
                        LIVE NOW
                      </div>
                    )}
                    
                    <div className="text-6xl mb-4 transform transition-transform group-hover:scale-125 duration-300 relative">
                      {day.icon}
                      {status === 'PAST' && <div className="absolute -bottom-1 -right-1 text-xl opacity-60">✅</div>}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">{day.name}</h3>
                    <span className="text-sm font-semibold text-pink-500 tracking-wider uppercase">{day.date}</span>
                    
                    <div className="absolute inset-0 border-4 border-transparent group-hover:border-pink-300/30 rounded-3xl transition-all"></div>
                  </div>
                );
              })}

              {/* Final Day Special Card */}
              <div
                onClick={() => setView('FINAL')}
                className={`group relative overflow-hidden rounded-3xl p-8 cursor-pointer transition-all duration-300 border-2 border-red-300 bg-red-100/70 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center shadow-lg backdrop-blur-sm sm:col-span-2 lg:col-span-1 
                  ${isValentineDay() ? 'animate-pulse-fast ring-4 ring-red-500 ring-offset-2' : 'animate-pulse-slow'}`}
              >
                {isValentineDay() && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce shadow-md z-10">
                    IT'S TODAY!
                  </div>
                )}
                <div className="text-6xl mb-4 group-hover:scale-125 transition-transform">💝</div>
                <h3 className="text-2xl font-bold text-red-600 mb-1">Valentine's Day</h3>
                <span className="text-sm font-semibold text-red-500 tracking-wider uppercase">Feb 14</span>
                <div className="mt-4 px-4 py-2 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-widest shadow-md">
                  A Special Question
                </div>
              </div>
            </div>
          </div>
        ) : (
          <FinalProposal onBack={() => setView('HOME')} />
        )}
      </main>

      {/* Day Modal */}
      <DayModal day={selectedDay} onClose={() => setSelectedDay(null)} />

      {/* Footer */}
      <footer className="relative z-10 py-10 text-center text-pink-400 text-sm font-medium flex flex-col items-center gap-2">
        <p>Made with ❤️ for someone special</p>
        <p className="text-[10px] opacity-60 uppercase tracking-widest">Always Live • Always Yours</p>
      </footer>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.02); }
        }
        @keyframes pulse-fast {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 20px 10px rgba(239, 68, 68, 0.2); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
