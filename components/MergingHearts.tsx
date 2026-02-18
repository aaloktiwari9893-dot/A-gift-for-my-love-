
import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const MergingHearts: React.FC = () => {
  const [isMerged, setIsMerged] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMerged(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center py-10 overflow-hidden min-h-[300px] w-full">
      <div className="relative flex items-center justify-center h-48 w-full max-w-lg">
        {!isMerged ? (
          <>
            {/* Alok's Heart */}
            <div className="absolute animate-merge-left flex flex-col items-center">
              <div className="relative">
                <Heart size={80} className="text-pink-600 fill-pink-500 drop-shadow-xl" />
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">Alok</span>
              </div>
            </div>

            {/* Yogita's Heart */}
            <div className="absolute animate-merge-right flex flex-col items-center">
              <div className="relative">
                <Heart size={80} className="text-pink-600 fill-pink-500 drop-shadow-xl" />
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">Yogita</span>
              </div>
            </div>
          </>
        ) : (
          /* Merged Alokita Heart */
          <div className="flex items-center gap-6 animate-scale-up">
            <div className="relative">
              <Heart size={140} className="text-pink-500 fill-pink-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)] animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-2xl font-romantic drop-shadow-md animate-text-pulse">Alokita</span>
              </div>
            </div>
            <div className="flex flex-col items-start animate-fade-in-delayed">
              <p className="text-pink-600 font-romantic text-xl font-bold">created by love</p>
              <p className="text-pink-400 font-bold text-lg">(alok)</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes merge-left {
          0% { transform: translateX(-150px); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateX(0); }
        }
        @keyframes merge-right {
          0% { transform: translateX(150px); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateX(0); }
        }
        @keyframes fade-in-delayed {
          0%, 80% { opacity: 0; transform: translateX(10px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes text-pulse {
          0%, 100% { transform: scale(1); text-shadow: 0 0 10px rgba(255,255,255,0.8); }
          50% { transform: scale(1.1); text-shadow: 0 0 20px rgba(255,255,255,1); }
        }
        .animate-merge-left {
          animation: merge-left 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .animate-merge-right {
          animation: merge-right 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .animate-fade-in-delayed {
          animation: fade-in-delayed 2.5s ease-out forwards;
        }
        .animate-text-pulse {
          animation: text-pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MergingHearts;
