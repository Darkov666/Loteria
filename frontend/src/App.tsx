
import { useState } from 'react';
import { useGame } from './hooks/useGame';
import { Card } from './components/Card';
import { motion } from 'framer-motion';
import { StatsDashboard } from './components/StatsDashboard';
import { DeckDashboard } from './components/DeckDashboard';

function App() {
  const {
    currentCard,
    history,
    isPlaying,
    togglePlay,
    shuffleDeck,
    speedMs,
    setSpeedMs,
    deck, // Needed for DeckDashboard
    progress
  } = useGame();

  const [showStats, setShowStats] = useState(false);
  const [showDeck, setShowDeck] = useState(false);

  const handleStop = () => {
    if (isPlaying) togglePlay();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-repeat relative bg-pink-50 font-sans">

      <StatsDashboard isOpen={showStats} onClose={() => setShowStats(false)} />
      <DeckDashboard
        isOpen={showDeck}
        onClose={() => setShowDeck(false)}
        deck={deck}
        currentIndex={progress - 1} // progress is 1-based index of next card (or current?) let's check hook. 
      // Hook says: progress: currentIndex + 1. So current index is progress - 1.
      // Actually hook says: currentCard is deck[currentIndex].
      // So passing currentIndex is correct.
      />

      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0 opacity-15 bg-[url('/bg-axolotl.png')] bg-contain pointer-events-none"></div>

      {/* --- VISTA PRINCIPAL (Fit to Screen) --- */}
      <div className="w-full flex flex-col h-[100dvh] relative z-10">

        {/* Header */}
        <header className="w-full flex justify-between items-center py-2 md:py-4 px-4 bg-white/95 backdrop-blur-md shadow-lg border-b-4 border-red-600 z-20 flex-shrink-0">
          {/* Left Button: Deck View */}
          <button
            onClick={() => setShowDeck(true)}
            className="text-gray-500 hover:text-blue-600 transition-colors"
            title="Ver Baraja Restante"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </button>

          <h1 className="text-2xl md:text-5xl font-black tracking-tighter drop-shadow-sm flex gap-2 uppercase">
            <span className="text-green-600">Lotería</span>
            <span className="text-red-600">Mexicana</span>
          </h1>
          <button
            onClick={() => setShowStats(true)}
            className="text-gray-500 hover:text-green-600 transition-colors"
            title="Ver Estadísticas"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </button>
        </header>

        {/* Main Content (Card + Controls) - Fills remaining space */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 min-h-0 overflow-hidden py-2">

          {/* Left/Center: Card Area - Flexible, Shrinks if needed */}
          <div className="flex-1 w-full h-full flex items-center justify-center min-h-0 order-1">
            <div className="perspective-1000 h-full max-h-full aspect-[2/3] relative flex items-center justify-center">
              <Card
                id={currentCard?.id || 0}
                name={""}
                imageUrl={currentCard?.imageUrl || ""}
                active={true}
                className="max-h-full max-w-full w-auto h-auto text-3xl md:text-5xl shadow-2xl border-4 md:border-8 border-green-600 bg-white object-contain"
              />
            </div>
          </div>

          {/* Right/Bottom: Controls Area - Fixed size/shrink logic */}
          <div className="flex flex-col items-center gap-3 md:gap-6 flex-shrink-0 mb-2 md:mb-0 order-2 md:w-72 w-full max-w-md">

            {/* Buttons */}
            <div className="flex flex-row md:flex-col flex-wrap justify-center gap-2 md:gap-4 w-full">
              <button
                onClick={shuffleDeck}
                disabled={isPlaying}
                className={`flex-1 md:flex-none px-4 py-3 md:px-6 md:py-4 rounded-xl font-black text-white text-sm md:text-lg shadow-[0_4px_0_rgb(21,128,61)] transition-all border-2 border-white/20
                        ${isPlaying ? 'bg-gray-400 cursor-not-allowed shadow-none translate-y-[4px]' : 'bg-green-600 hover:bg-green-700 active:translate-y-[4px] active:shadow-none'}`}
              >
                BARAJEAR
              </button>

              <button
                onClick={togglePlay}
                className={`flex-1 md:flex-none px-4 py-3 md:px-6 md:py-4 rounded-xl font-black text-white text-sm md:text-lg shadow-[0_4px_0_rgba(0,0,0,0.2)] active:translate-y-[4px] active:shadow-none transition-all min-w-[100px] border-2 border-white/20
                        ${isPlaying ? 'bg-yellow-500 hover:bg-yellow-600 shadow-[0_4px_0_rgb(202,138,4)]' : 'bg-blue-600 hover:bg-blue-700 shadow-[0_4px_0_rgb(29,78,216)]'}`}
              >
                {isPlaying ? "PAUSAR" : "INICIAR"}
              </button>

              <button
                onClick={handleStop}
                className="flex-1 md:flex-none px-4 py-3 md:px-6 md:py-4 bg-red-600 hover:bg-red-700 rounded-xl font-black text-white text-sm md:text-lg shadow-[0_4px_0_rgb(185,28,28)] active:translate-y-[4px] active:shadow-none transition-all border-2 border-white/20"
              >
                DETENER
              </button>
            </div>

            {/* Slider */}
            <div className="flex flex-col items-center bg-white/90 p-2 md:p-4 rounded-xl shadow-sm border border-gray-200 w-full backdrop-blur-sm">
              <div className="flex justify-between w-full text-[0.65rem] md:text-xs font-bold text-gray-500 mb-1 px-1 uppercase tracking-wider">
                <span>Rápido</span>
                <span>Lento</span>
              </div>
              <input
                type="range"
                min="1000"
                max="5000"
                step="500"
                value={speedMs}
                onChange={(e) => setSpeedMs(Number(e.target.value))}
                className="w-full h-2 md:h-3 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
            </div>
          </div>

        </main>

        {/* Green Bar Separator (Bottom of Viewport) */}
        <div className="w-full bg-green-600 text-white text-xs md:text-sm font-black text-center uppercase tracking-[0.2em] py-2 md:py-3 shadow-lg z-20 flex-shrink-0">
          Historial de Cartas ▼
        </div>
      </div>

      {/* --- SECCIÓN HISTORIAL (Scroll Down) --- */}
      <div className="w-full bg-slate-100 min-h-[30vh] p-8 z-10">
        <div className="max-w-6xl mx-auto">
          {history.length === 0 ? (
            <div className="w-full text-center py-12">
              <span className="text-gray-400 italic text-xl">Las cartas que vayan saliendo aparecerán aquí...</span>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 md:gap-6 justify-items-center">
              {history.map((card, i) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={`${card.id}-${i}`}
                  className="flex flex-col items-center"
                >
                  <Card
                    id={card.id}
                    name={""}
                    imageUrl={card.imageUrl}
                    className="w-24 h-36 md:w-32 md:h-48 text-xs shadow-md border border-gray-300"
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default App;
