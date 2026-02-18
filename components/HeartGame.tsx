
import React, { useState, useEffect } from 'react';
import { Heart, ChevronRight } from 'lucide-react';

interface HeartGameProps {
  onComplete: () => void;
}

const CharacterSVG: React.FC<{ name?: string; className?: string }> = ({ name, className }) => (
  <div className={`relative flex flex-col items-center ${className}`}>
    <svg viewBox="0 0 200 200" className="w-16 h-16 drop-shadow-md">
      {/* Character Body */}
      <path d="M40 100 Q40 60 80 60 L140 60 Q170 60 170 100 L170 140 L150 140 L150 160 L130 160 L130 140 L80 140 L80 160 L60 160 L60 140 L40 140 Z" fill="#A8A29E" />
      {/* Head */}
      <path d="M140 60 L170 20 L190 40 L170 80 Z" fill="#A8A29E" />
      {/* Ears */}
      <path d="M165 25 L160 0" stroke="#78716C" strokeWidth="5" />
      <path d="M175 30 L180 5" stroke="#78716C" strokeWidth="5" />
      {/* Eye */}
      <circle cx="165" cy="45" r="3" fill="black" />
      {/* Tail */}
      <path d="M40 100 Q20 110 30 130" stroke="#78716C" strokeWidth="3" fill="none" />
    </svg>
    {name && (
      <span className="bg-white/90 px-3 py-0.5 rounded-full text-[10px] font-bold text-pink-600 shadow-sm -mt-4 z-10 uppercase tracking-wider border border-pink-100">
        {name}
      </span>
    )}
  </div>
);

const HeartGame: React.FC<HeartGameProps> = ({ onComplete }) => {
  const TOTAL_HEARTS = 7;
  const [collected, setCollected] = useState(0);
  const [activeHearts, setActiveHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [showFinishScreen, setShowFinishScreen] = useState(false);

  useEffect(() => {
    if (showFinishScreen) return;
    
    const interval = setInterval(() => {
      if (activeHearts.length + collected < TOTAL_HEARTS && activeHearts.length < 3) {
        setActiveHearts(prev => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            x: 10 + Math.random() * 80,
            y: 100
          }
        ]);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [activeHearts, collected, showFinishScreen]);

  const handleCollect = (id: number) => {
    setActiveHearts(prev => prev.filter(h => h.id !== id));
    const nextCount = collected + 1;
    setCollected(nextCount);
    if (nextCount === TOTAL_HEARTS) {
      setTimeout(() => setShowFinishScreen(true), 800);
    }
  };

  if (showFinishScreen) {
    return (
      <div className="flex flex-col items-center justify-center h-auto min-h-[550px] bg-white/80 backdrop-blur-md rounded-3xl p-8 text-center animate-scale-up border-2 border-pink-200 shadow-2xl">
        <div className="relative mb-6 group">
          <img 
            src="https://images.unsplash.com/photo-1531315630201-bb152f598321?q=80&w=600&auto=format&fit=crop" 
            alt="Smiling Alok Character" 
            className="w-64 h-80 object-cover rounded-2xl shadow-2xl border-4 border-white transition-transform group-hover:scale-105 duration-500"
          />
          <Heart className="absolute -top-10 -right-10 text-pink-500 fill-pink-500 animate-bounce" size={64} />
          <Heart className="absolute -bottom-6 -left-6 text-red-500 fill-red-400 animate-pulse" size={48} />
          <div className="absolute top-2 left-2 bg-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            ALOK ❤️
          </div>
        </div>
        
        <h2 className="text-4xl font-romantic text-pink-700 mb-2 mt-4">I knew it!</h2>
        <p className="text-2xl text-pink-600 font-bold mb-8 italic">
          "You love Alok ❤️"
        </p>
        
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-10 py-4 bg-pink-600 text-white rounded-full font-bold text-xl hover:bg-pink-700 transition-all hover:scale-105 shadow-xl group"
        >
          See Alok's Surprise <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[550px] bg-white/30 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-white/50">
      {/* Top Header & Meter of Love */}
      <div className="absolute top-6 left-0 right-0 px-8 flex flex-col items-center z-20">
        <h3 className="text-2xl font-romantic font-bold text-pink-700 mb-4">Meter of Love</h3>
        
        {/* Progress Bar Container */}
        <div className="w-full max-w-md h-6 bg-pink-100/50 rounded-full border-2 border-pink-200 p-1 relative shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-pink-400 to-red-500 rounded-full transition-all duration-500 ease-out shadow-lg"
            style={{ width: `${(collected / TOTAL_HEARTS) * 100}%` }}
          >
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-white/20 h-1/2 rounded-full m-0.5"></div>
          </div>
          
          {/* Heart markers */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[10px] font-bold text-pink-800 uppercase tracking-widest drop-shadow-sm">
              {collected} / {TOTAL_HEARTS} Hearts Collected
            </span>
          </div>
        </div>
        
        <p className="mt-2 text-pink-500 text-sm font-medium italic">Collect hearts from Alok</p>
      </div>

      {/* Game Area */}
      {activeHearts.map((h) => (
        <button
          key={h.id}
          onClick={() => handleCollect(h.id)}
          className="absolute animate-character-climb cursor-pointer transition-transform hover:scale-110 z-10"
          style={{ left: `${h.x}%`, bottom: '40px' }}
        >
          <div className="relative flex flex-col items-center">
             {/* The Heart being carried */}
             <div className="mb-[-20px] relative z-20 animate-pulse-gentle">
               <Heart size={44} className="text-red-500 fill-red-400 drop-shadow-lg" />
               <div className="absolute inset-0 bg-pink-300 rounded-full blur-xl opacity-40"></div>
             </div>
             
             {/* The Character SVG icon */}
             <CharacterSVG name="alok" />
          </div>
        </button>
      ))}

      {/* Decorative Floor */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-pink-100/50 to-transparent"></div>

      <style>{`
        @keyframes character-climb {
          0% { transform: translateY(0) rotate(-2deg); }
          25% { transform: translateY(-280px) rotate(2deg); }
          50% { transform: translateY(-420px) rotate(-2deg); }
          75% { transform: translateY(-280px) rotate(2deg); }
          100% { transform: translateY(0) rotate(-2deg); }
        }
        .animate-character-climb {
          animation: character-climb 5.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 1s ease-in-out infinite;
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scale-up 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default HeartGame;
