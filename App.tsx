
import React, { useState, useRef, useEffect } from 'react';
import { Heart, Home, Star, Send, MessageCircle, Sparkles, Camera, CheckCircle2, Smile, Volume2, VolumeX } from 'lucide-react';
import { AppState } from './types';
import FloatingHearts from './components/FloatingHearts';
import HeartGame from './components/HeartGame';
import FairyMessenger from './components/FairyMessenger';
import MergingHearts from './components/MergingHearts';
import HeartButton from './components/HeartButton';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.WELCOME);
  const [comments, setComments] = useState<{ id: number; text: string; time: string }[]>([]);
  const [newComment, setNewComment] = useState("");
  const [smilingImage, setSmilingImage] = useState<string | null>(null);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const noBtnCount = useRef(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Determine if "Full Pink Theme" is active
  const isFullPink = currentState === AppState.RESULT_YES || currentState === AppState.BIRTHDAY_CELEBRATION;

  useEffect(() => {
    if (currentState === AppState.BIRTHDAY_CELEBRATION) {
      const timer = setTimeout(() => {
        // Transition to proposal after birthday surprise
        setCurrentState(AppState.PROPOSAL);
      }, 5000); 
      return () => clearTimeout(timer);
    }
  }, [currentState]);

  const handleStartJourney = () => {
    setCurrentState(AppState.GAME);
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Autoplay blocked:", err));
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      text: newComment,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSmilingImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const moveNoButton = () => {
    noBtnCount.current += 1;
    if (noBtnCount.current > 5) {
      setCurrentState(AppState.RESULT_NO);
      return;
    }
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 100 - 50;
    setNoBtnPos({ x, y });
  };

  const renderContent = () => {
    switch (currentState) {
      case AppState.WELCOME:
        return (
          <div className="flex flex-col items-center justify-center animate-fade-in py-20 px-4">
            <h1 className="text-5xl md:text-7xl font-romantic text-pink-600 mb-6 drop-shadow-md text-center">
              For Yogita ❤️
            </h1>
            <p className="text-xl text-pink-800 mb-10 max-w-md text-center">
              A small interactive world built just for you by Alok.
            </p>
            <button
              onClick={handleStartJourney}
              className="group relative px-10 py-4 bg-pink-500 text-white rounded-full font-bold text-xl transition-all hover:bg-pink-600 hover:scale-105 active:scale-95 shadow-xl"
            >
              <span className="flex items-center gap-3">
                if you love me then click it <Heart className="animate-pulse fill-white" size={24} />
              </span>
            </button>
          </div>
        );

      case AppState.GAME:
        return (
          <div className="max-w-2xl mx-auto py-10 px-4">
             {/* Transition to Birthday Celebration after collecting hearts */}
             <HeartGame onComplete={() => setCurrentState(AppState.BIRTHDAY_CELEBRATION)} />
             <p className="mt-8 text-center text-pink-500 italic text-lg">Catch the hearts to reveal a special surprise...</p>
          </div>
        );

      case AppState.BIRTHDAY_CELEBRATION:
        return (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center min-h-[600px] animate-fade-in relative">
             {/* Background sparkle effect */}
             <div className="absolute inset-0 pointer-events-none">
                {Array.from({length: 20}).map((_, i) => (
                  <Sparkles 
                    key={i} 
                    className="absolute text-yellow-300 animate-pulse" 
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      scale: Math.random() + 0.5
                    }}
                  />
                ))}
             </div>

             <div className="relative mb-12 animate-dance-heart">
                <Heart size={280} className="text-red-600 fill-red-600 drop-shadow-[0_0_45px_rgba(220,38,38,0.7)]" />
                <div className="absolute -top-10 -right-10 animate-bounce">
                  <Star size={64} className="text-yellow-400 fill-yellow-400" />
                </div>
                <div className="absolute -bottom-10 -left-10 animate-bounce" style={{ animationDelay: '0.3s' }}>
                  <Star size={64} className="text-yellow-400 fill-yellow-400" />
                </div>
                {/* Floating baby heart */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <Heart size={80} className="text-white opacity-40 animate-ping" />
                </div>
             </div>
             
             <div className="bg-white/30 backdrop-blur-sm p-8 rounded-full shadow-inner border border-white/40">
                <h2 className="text-4xl md:text-7xl font-romantic text-pink-700 leading-tight">
                  happy Birthday to you my Jaan ♥️ 💓
                </h2>
             </div>
             
             <div className="flex gap-6 mt-12">
               {[1,2,3,4,5,6].map(i => (
                 <Heart 
                   key={i} 
                   size={40} 
                   className="text-pink-500 fill-pink-500 animate-bounce" 
                   style={{ animationDelay: `${i*0.15}s` }} 
                 />
               ))}
             </div>
          </div>
        );

      case AppState.PROPOSAL:
        return (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-romantic text-pink-600 mb-16 leading-tight max-w-2xl">
              Yogita, will you be my Valentine? 💖
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16 relative w-full">
              <HeartButton
                variant="yes"
                label="Yes! ♥️"
                onClick={() => setCurrentState(AppState.RESULT_YES)}
                className="z-10"
              />
              <HeartButton
                variant="no"
                label="No 😢"
                onClick={moveNoButton}
                onMouseEnter={moveNoButton}
                style={{
                  transform: `translate(${noBtnPos.x}px, ${noBtnPos.y}px)`,
                  transition: 'all 0.2s ease-out'
                }}
              />
            </div>
          </div>
        );

      case AppState.RESULT_YES:
        return (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center animate-scale-up">
            <div className="flex items-center gap-2 mb-4 bg-pink-600 text-white px-6 py-2 rounded-full text-lg font-bold shadow-md">
              <Heart size={20} className="fill-white" /> Infinite Love Points
            </div>

            <MergingHearts />
            
            <div className="bg-white/40 backdrop-blur-md px-8 py-6 rounded-3xl border border-pink-300 shadow-xl mb-8 animate-pulse-slow">
              <h3 className="text-2xl md:text-3xl font-romantic text-pink-700 flex items-center justify-center gap-3">
                <Sparkles className="text-yellow-400" /> will you promise to live with me all my life? <Sparkles className="text-yellow-400" />
              </h3>
            </div>

            <div className="w-full max-w-xl bg-white/80 backdrop-blur-xl rounded-3xl p-8 border-2 border-dashed border-pink-400 shadow-2xl mb-12 transform hover:scale-[1.02] transition-transform">
              <h3 className="text-2xl font-romantic font-bold text-pink-800 mb-4 flex items-center justify-center gap-2">
                <Smile className="text-pink-500" /> A Request for You
              </h3>
              <p className="text-lg text-pink-700 italic mb-6">
                "Please upload your smiling image showing how did you liked alok efforts towards you"
              </p>
              
              <div className="flex flex-col items-center justify-center gap-4">
                {smilingImage ? (
                  <div className="relative group animate-fade-in">
                    <img 
                      src={smilingImage} 
                      alt="Your Smile" 
                      className="w-48 h-64 object-cover rounded-2xl shadow-2xl border-4 border-white"
                    />
                    <div className="mt-4 flex flex-col items-center gap-1 text-pink-800 font-bold">
                      <div className="flex items-center gap-2 animate-bounce">
                        <CheckCircle2 size={18} className="text-green-500" /> That beautiful smile! <Sparkles size={18} />
                      </div>
                      <p className="text-sm italic font-normal text-pink-600">Alok loves seeing you happy ❤️</p>
                    </div>
                  </div>
                ) : (
                  <label className="cursor-pointer group flex flex-col items-center gap-4 p-8 border-2 border-pink-200 rounded-2xl hover:bg-pink-100 transition-all w-full">
                    <div className="bg-pink-600 text-white p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <Camera size={32} />
                    </div>
                    <span className="font-bold text-pink-700">Upload your Smile 😊</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                )}
              </div>
            </div>

            <h2 className="text-4xl font-romantic text-pink-800 mb-4 drop-shadow-sm">
              I knew you'd say Yes! ❤️
            </h2>
            
            <div className="max-w-2xl bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-pink-200 shadow-2xl mb-8">
               <p className="text-xl md:text-2xl text-pink-950 font-romantic leading-relaxed italic">
                 "I always love you and will always love you despite of all the hardships and everything I will always love you 
                 Because I am your babu na chotu sa baccha from the first day..."
               </p>
               <p className="mt-4 text-2xl text-pink-800 font-bold">— Always Yours, Alok</p>
            </div>

            <div className="w-full max-w-2xl mb-12">
               <div className="relative group mb-10">
                 <Heart size={400} className="mx-auto text-pink-600 fill-pink-500 drop-shadow-2xl opacity-90 transition-opacity hover:opacity-100" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-white">
                    <h3 className="text-2xl md:text-3xl font-romantic font-bold mb-4 drop-shadow-md underline decoration-pink-300">What I like about you</h3>
                    <ul className="text-lg md:text-xl font-medium italic space-y-2 drop-shadow-sm">
                      <li>✨ Your beautiful, kind heart</li>
                      <li>✨ The way you make me feel safe</li>
                      <li>✨ Your smile that lights up my world</li>
                      <li>✨ Everything about my Guru Maa</li>
                    </ul>
                 </div>
               </div>

               <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-pink-200">
                  <h4 className="text-xl font-bold text-pink-800 flex items-center justify-center gap-2 mb-6">
                    <MessageCircle size={20} /> Your Thoughts, Yogita?
                  </h4>
                  
                  <form onSubmit={handleAddComment} className="flex gap-2 mb-8">
                    <input 
                      type="text" 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write your heart out here..."
                      className="flex-1 px-4 py-3 rounded-full border-2 border-pink-300 focus:border-pink-600 focus:outline-none text-pink-900 placeholder:text-pink-400 shadow-inner bg-pink-50/50"
                    />
                    <button 
                      type="submit"
                      className="bg-pink-600 text-white p-3 rounded-full hover:bg-pink-700 transition-transform active:scale-90 shadow-md"
                    >
                      <Send size={20} />
                    </button>
                  </form>

                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar text-left">
                    {comments.map(c => (
                      <div key={c.id} className="bg-pink-100/70 p-4 rounded-2xl rounded-tl-none border border-pink-200 shadow-sm animate-fade-in">
                         <p className="text-pink-950 font-medium">{c.text}</p>
                         <span className="text-[10px] text-pink-500 block mt-2 font-bold">{c.time}</span>
                      </div>
                    ))}
                    {comments.length === 0 && (
                      <p className="text-pink-400 italic text-center py-4">No replies yet. Leave a note for Alok! ❤️</p>
                    )}
                  </div>
               </div>
            </div>

            <button
               onClick={() => {
                 setCurrentState(AppState.WELCOME);
                 setSmilingImage(null);
               }}
               className="mt-8 flex items-center gap-2 text-pink-800 hover:text-pink-950 font-bold bg-white/40 px-6 py-2 rounded-full shadow-sm hover:bg-white/60 transition-all"
            >
              <Home size={18} /> Back to Start
            </button>
          </div>
        );

      case AppState.RESULT_NO:
        return (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
            <FairyMessenger message="Why I can't be yours Valentine? Tell me reason..." />
            
            <div className="mt-12">
              <h2 className="text-3xl font-romantic text-pink-700 mb-8 leading-tight">
                 💔 My heart is waiting for you, Yogita...
              </h2>
              <button
                onClick={() => {
                  noBtnCount.current = 0;
                  setNoBtnPos({x: 0, y: 0});
                  setCurrentState(AppState.PROPOSAL);
                }}
                className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold shadow-xl hover:bg-pink-600 transition-all hover:scale-105"
              >
                please think again
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div 
      className={`min-h-screen flex flex-col items-center relative overflow-hidden transition-colors duration-1000 ${
        isFullPink 
          ? "bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400" 
          : "bg-[#fff5f7]"
      }`}
    >
      <audio 
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/audio/2022/05/27/audio_1808f3030e.mp3"
      />
      <FloatingHearts />
      
      {/* Decorative Ribbon Header */}
      <div className={`w-full transition-all duration-700 border-b py-4 px-6 flex justify-between items-center sticky top-0 z-40 shadow-sm ${
        isFullPink ? "bg-white/80 backdrop-blur-lg border-pink-300" : "bg-white/60 backdrop-blur-md border-pink-100"
      }`}>
        <div className="flex items-center gap-2">
          <Heart className="text-pink-600 fill-pink-500 animate-pulse" size={24} />
          <span className="font-romantic text-2xl text-pink-700 font-bold">Y + A</span>
        </div>
        <div className="flex items-center gap-4">
           <button 
             onClick={toggleMute}
             className="p-2 rounded-full bg-pink-50 text-pink-500 hover:bg-pink-100 transition-colors"
             title={isMuted ? "Unmute Love Music" : "Mute Love Music"}
           >
             {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="animate-bounce-gentle" />}
           </button>
           <Star size={20} className="animate-spin-slow fill-yellow-200 text-pink-500" />
           {isFullPink && <Sparkles size={20} className="text-pink-600 animate-bounce" />}
        </div>
      </div>

      <main className="w-full max-w-5xl flex-1 relative z-10 py-10">
        {renderContent()}
      </main>

      <footer className={`w-full text-center py-8 text-sm relative z-10 transition-colors ${
        isFullPink ? "text-pink-900 font-bold" : "text-pink-400"
      }`}>
        Built with heart by Alok for Yogita
      </footer>

      <style>{`
        @keyframes dance-heart {
          0%, 100% { transform: scale(1) translateY(0) rotate(0deg); }
          25% { transform: scale(1.15) translateY(-25px) rotate(-15deg); }
          50% { transform: scale(1) translateY(0) rotate(15deg); }
          75% { transform: scale(1.15) translateY(-25px) rotate(-5deg); }
        }
        .animate-dance-heart {
          animation: dance-heart 1.5s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scale-up 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes bounce-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-bounce-gentle {
          animation: bounce-gentle 1.5s ease-in-out infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(219, 39, 119, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(219, 39, 119, 0.5);
        }
      `}</style>
    </div>
  );
};

export default App;
