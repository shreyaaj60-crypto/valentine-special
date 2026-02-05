import React, { useState, useEffect, useCallback } from 'react';
import { Heart, Flower2, Music, Camera, Sparkles, Star } from 'lucide-react';

const App = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hearts, setHearts] = useState([]);

  // Generate floating hearts for the background
  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 5,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  const moveNoButton = () => {
    const x = Math.random() * 60 - 30; 
    const y = Math.random() * 60 - 30;
    setNoButtonPos({ x: `${x}vw`, y: `${y}vh` });
  };

  const handleYes = () => {
    setAccepted(true);
  };

  // Using your local image path for the graduation photo
  const photos = [
    "shreya_photo.jpg", // The graduation photo you have in your folder
    "image3.png",
    "image.png"
  ];

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="animate-bounce mb-8">
          <Heart className="w-20 h-20 text-rose-500 fill-rose-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif text-rose-900 mb-6 font-bold">
          Hey Shreya...
        </h1>
        <p className="text-rose-700 text-lg mb-8 max-w-md italic">
          I've been wanting to ask you something really special.
        </p>
        <button
          onClick={() => setHasStarted(true)}
          className="px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-xl font-semibold shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          Open My Heart
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-rose-100 relative overflow-hidden flex flex-col items-center py-12 px-4 selection:bg-rose-200">
      
      {/* Background Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute bottom-[-50px] text-rose-300 pointer-events-none animate-float opacity-30"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </div>
      ))}

      {!accepted ? (
        <div className="z-10 w-full max-w-4xl space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif text-rose-600 drop-shadow-md font-bold">
              Shreya, Will you be my Valentine?
            </h1>
            <div className="flex justify-center gap-2">
              {[1, 2, 3].map(i => <Star key={i} className="text-rose-400 fill-rose-400 w-5 h-5" />)}
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {photos.map((url, idx) => (
              <div 
                key={idx} 
                className="bg-white p-3 pb-12 shadow-2xl rotate-[2deg] hover:rotate-0 transition-transform duration-500 rounded-sm border border-gray-100"
                style={{ transform: `rotate(${(idx - 1) * 5}deg)` }}
              >
                <div className="w-64 h-64 overflow-hidden bg-rose-50 relative">
                  <img 
                    src={url} 
                    alt={idx === 0 ? "Shreya's Graduation" : `Memory ${idx}`} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400?text=Shreya';
                    }}
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5"></div>
                </div>
                <p className="mt-4 font-serif text-rose-400 text-center italic">
                  {idx === 0 ? "My Beautiful Shreya" : "Forever & Always"}
                </p>
              </div>
            ))}
          </div>

          {/* Interaction Section */}
          <div className="flex flex-col items-center space-y-8 pt-12 relative h-40">
            <div className="flex gap-12 items-center">
              <button
                onClick={handleYes}
                className="group relative px-12 py-5 bg-rose-500 text-white rounded-full text-2xl font-bold shadow-[0_0_20px_rgba(244,63,94,0.4)] transition-all hover:bg-rose-600 hover:scale-110 active:scale-90"
              >
                <span className="flex items-center gap-2">
                  YES! <Heart className="fill-white group-hover:scale-125 transition-transform" />
                </span>
              </button>

              <button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={{ 
                    position: 'absolute', 
                    transform: `translate(${noButtonPos.x}, ${noButtonPos.y})`,
                    transition: 'all 0.1s ease-out',
                    left: '50%',
                    marginLeft: '4rem'
                }}
                className="px-8 py-3 bg-gray-200 text-gray-500 rounded-full text-lg font-medium cursor-default whitespace-nowrap"
              >
                No way 😜
              </button>
            </div>
            <p className="text-rose-400 italic animate-pulse text-lg">Choose wisely, Shreya...</p>
          </div>
        </div>
      ) : (
        <div className="z-20 w-full max-w-2xl text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-4">
              <Flower2 className="w-12 h-12 text-rose-500 animate-bounce" />
              <Flower2 className="w-12 h-12 text-rose-500 animate-bounce delay-100" />
              <Flower2 className="w-12 h-12 text-rose-500 animate-bounce delay-200" />
            </div>
            
            <h2 className="text-6xl font-serif text-rose-600 font-bold mb-4">
              I KNEW IT, SHREYA! ❤️
            </h2>
            <p className="text-2xl text-rose-700 italic mb-8">
              "Jannatein sajaayi maine tere liye..."
            </p>
          </div>

          {/* Success Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-video relative group">
            <img 
              src="shreya_photo.jpg" 
              alt="Shreya" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1516589174184-c68526514b4c?auto=format&fit=crop&q=80&w=800';
              }}
            />
            <div className="absolute inset-0 bg-rose-500/10 mix-blend-overlay"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-4 bg-white/80 backdrop-blur rounded-2xl shadow-lg border border-rose-100">
                    <p className="text-rose-600 font-bold text-lg">My Valentine Forever! 🌹</p>
                </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-rose-200 shadow-xl">
            <div className="flex items-center justify-center gap-4 mb-4 text-rose-600">
                <Music className="animate-spin-slow" />
                <span className="font-semibold text-lg">Our Song: Tere Liye</span>
            </div>
            <div className="rounded-xl overflow-hidden shadow-inner">
                <iframe 
                    width="100%" 
                    height="180" 
                    src="https://www.youtube.com/embed/wKp5UQBlFs0?autoplay=1&mute=0" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                ></iframe>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-rose-400">
            <Sparkles className="animate-pulse" />
            <Heart className="fill-rose-400 animate-bounce" />
            <Sparkles className="animate-pulse" />
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.4; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
};

export default App;