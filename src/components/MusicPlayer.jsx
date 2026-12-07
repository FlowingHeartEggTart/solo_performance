import { useRef, useState } from "react";
import { FiMusic, FiPause } from "react-icons/fi";
import musicUrl from "/music/lyra_music.m4a";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={musicUrl}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        className={`music-fab${playing ? " playing" : ""}`}
        onClick={toggle}
        aria-label={playing ? "暂停我的歌" : "播放我的歌"}
      >
        {playing ? <FiPause /> : <FiMusic />}
        <span>{playing ? "暂停" : "我的歌"}</span>
        {playing && (
          <span className="music-eq" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
    </>
  );
}
