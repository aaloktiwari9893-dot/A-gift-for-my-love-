
import React from 'react';
import { Heart } from 'lucide-react';

interface FairyMessengerProps {
  message: string;
}

const FairyMessenger: React.FC<FairyMessengerProps> = ({ message }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[400px] w-full animate-float-slow">
      {/* The Heart carried by the fairy */}
      <div className="relative z-20 mb-[-40px] animate-pulse-gentle">
        <Heart size={280} className="text-red-600 fill-red-500 drop-shadow-2xl" />
        <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
          <p className="text-white font-bold text-xl md:text-2xl leading-tight drop-shadow-md italic">
            {message}
          </p>
        </div>
      </div>

      {/* The Fairy SVG */}
      <div className="relative z-10 w-48 h-48">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
          {/* Wings */}
          <path 
            d="M100 80 Q140 20 180 80 Q140 100 100 80" 
            fill="rgba(255, 255, 255, 0.7)" 
            className="animate-wing-left"
          />
          <path 
            d="M100 80 Q60 20 20 80 Q60 100 100 80" 
            fill="rgba(255, 255, 255, 0.7)" 
            className="animate-wing-right"
          />
          
          {/* Dress with "Yogita" */}
          <path d="M100 85 L130 160 L70 160 Z" fill="#ff69b4" />
          <text 
            x="100" 
            y="145" 
            textAnchor="middle" 
            fill="white" 
            fontSize="14" 
            fontWeight="bold"
            className="font-sans"
          >
            Yogita
          </text>
          
          {/* Head & Body */}
          <circle cx="100" cy="70" r="15" fill="#ffe0bd" />
          <path d="M100 85 L100 120" stroke="#ffe0bd" strokeWidth="8" />
          
          {/* Sparkles around the fairy */}
          <circle cx="50" cy="50" r="2" fill="white" className="animate-ping" />
          <circle cx="150" cy="120" r="2" fill="white" className="animate-ping" style={{ animationDelay: '0.5s' }} />
        </svg>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
        @keyframes flap-left {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(5deg) translateX(5px); }
        }
        @keyframes flap-right {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-5deg) translateX(-5px); }
        }
        .animate-wing-left { transform-origin: 100px 80px; animation: flap-left 0.5s ease-in-out infinite; }
        .animate-wing-right { transform-origin: 100px 80px; animation: flap-right 0.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default FairyMessenger;
