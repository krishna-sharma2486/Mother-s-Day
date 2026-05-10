import { useEffect, useRef, useState } from "react";
import { FiMusic, FiPause } from "react-icons/fi";

import music from "../assets/music/music.mp3";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    audioRef.current.volume = 0.3;
  }, []);

  const toggleMusic = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={music} type="audio/mp3" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full backdrop-blur-md bg-white/40 border border-white/30 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#4B3B3B] hover:scale-105 transition-all duration-300"
      >
        {playing ? <FiPause size={22} /> : <FiMusic size={22} />}
      </button>
    </>
  );
};

export default MusicPlayer;