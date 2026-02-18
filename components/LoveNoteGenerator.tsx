
import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { generateLoveNote } from '../services/geminiService';

const LoveNoteGenerator: React.FC = () => {
  const [note, setNote] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateLoveNote("Alok", "Yogita");
    setNote(result);
    setLoading(false);
  };

  return (
    <div className="mt-8 p-6 bg-white/60 backdrop-blur-md rounded-2xl shadow-inner border border-white/40">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-bold text-pink-700 flex items-center gap-2">
          <Sparkles size={20} /> AI Love Note
        </h4>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-4 py-2 bg-pink-500 text-white rounded-full text-sm font-semibold hover:bg-pink-600 disabled:bg-gray-400 transition-colors shadow-lg"
        >
          {loading ? "Writing..." : "Generate New Note"}
        </button>
      </div>

      <div className="min-h-[100px] flex items-center justify-center italic text-pink-900 leading-relaxed bg-pink-50/50 p-4 rounded-xl border border-pink-100">
        {note ? (
          <p className="text-lg text-center font-romantic">{note}</p>
        ) : (
          <p className="text-pink-300 text-sm">Click the button to let the AI write something special for Yogita...</p>
        )}
      </div>
    </div>
  );
};

export default LoveNoteGenerator;
