import React, { useState, useRef, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "SECTOR_01.WAV", artist: "UNKNOWN_ENTITY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "CORRUPTION_DETECTED.MP3", artist: "SYS_ADMIN", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "VOID_SIGNAL.FLAC", artist: "NULL", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("ERR_AUDIO_STREAM:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="min-h-screen bg-[#050505] text-[#00FFFF] font-mono flex flex-col items-center justify-center p-4 overflow-hidden relative crt-flicker selection:bg-[#FF00FF] selection:text-[#050505]">
      <div className="scanlines" />
      <div className="static-bg" />

      <header className="z-10 text-center mb-8 w-full max-w-6xl border-b-4 border-[#FF00FF] pb-4 flex flex-col md:flex-row justify-between items-end">
        <div className="text-left">
          <div className="flex items-center gap-2 text-[#FF00FF] mb-2">
            <Terminal size={24} />
            <span className="text-2xl tracking-widest">SYS.TERMINAL_v9.0.1</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-[#00FFFF] glitch" data-text="SYS.CORE // OVERRIDE">
            SYS.CORE // OVERRIDE
          </h1>
        </div>
        <div className="flex flex-col items-end mt-4 md:mt-0 text-3xl">
          <div className="text-[#00FFFF]">MEM.ALLOC: {score.toString().padStart(4, '0')}</div>
          <div className="text-[#FF00FF]">MAX.ALLOC: {highScore.toString().padStart(4, '0')}</div>
        </div>
      </header>

      <main className="z-10 flex flex-col lg:flex-row gap-12 items-start justify-center w-full max-w-6xl">
        
        {/* Game Container */}
        <div className="relative p-2 bg-[#050505] border-4 border-[#00FFFF] shadow-[8px_8px_0px_#FF00FF]">
          <div className="absolute -top-5 -left-1 bg-[#FF00FF] text-[#050505] px-2 py-1 font-bold text-lg">
            EXEC: SNAKE.EXE
          </div>
          <div className="bg-[#050505] p-2">
            <SnakeGame 
              onScoreChange={(s) => {
                setScore(s);
                if (s > highScore) setHighScore(s);
              }} 
            />
          </div>
        </div>

        {/* Music Player */}
        <div className="w-full max-w-sm p-6 bg-[#050505] border-4 border-[#FF00FF] shadow-[8px_8px_0px_#00FFFF] flex flex-col gap-6 relative">
          <div className="absolute -top-5 -right-1 bg-[#00FFFF] text-[#050505] px-2 py-1 font-bold text-lg">
            STREAM: AUDIO.DAT
          </div>
          
          <div className="text-left border-b-2 border-[#00FFFF] pb-4">
            <div className="w-full h-24 bg-[#050505] border-2 border-[#FF00FF] mb-4 flex items-center justify-center relative overflow-hidden">
              {isPlaying ? (
                <div className="absolute inset-0 flex items-end justify-between px-2 gap-1 pb-1">
                  {[...Array(16)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-full bg-[#00FFFF]"
                      style={{ 
                        height: `${Math.random() * 80 + 20}%`,
                        animation: `flicker ${Math.random() * 0.2 + 0.1}s infinite steps(2)`
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-[#FF00FF] animate-pulse text-2xl">NO_SIGNAL</div>
              )}
            </div>
            <h2 className="text-3xl font-bold text-[#00FFFF] truncate uppercase">{currentTrack.title}</h2>
            <p className="text-[#FF00FF] text-xl uppercase">SRC: {currentTrack.artist}</p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <button onClick={handlePrev} className="p-2 border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#050505] transition-none">
              <SkipBack size={24} />
            </button>
            <button onClick={handlePlayPause} className="p-4 border-2 border-[#FF00FF] text-[#FF00FF] hover:bg-[#FF00FF] hover:text-[#050505] transition-none flex-1 flex justify-center">
              {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
            </button>
            <button onClick={handleNext} className="p-2 border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#050505] transition-none">
              <SkipForward size={24} />
            </button>
          </div>

          <div className="flex items-center gap-3 text-[#00FFFF] border-t-2 border-[#00FFFF] pt-4">
            <button onClick={() => setIsMuted(!isMuted)} className="hover:text-[#FF00FF]">
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                setIsMuted(false);
              }}
              className="w-full h-4 bg-[#050505] border-2 border-[#00FFFF] appearance-none cursor-pointer accent-[#FF00FF]"
            />
          </div>
        </div>
      </main>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleNext}
      />
    </div>
  );
}
