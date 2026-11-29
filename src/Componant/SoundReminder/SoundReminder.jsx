
import { useEffect, useRef, useState } from "react";
import styles from "./SoundReminder.module.css";

function SoundReminder() {
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  const [isActive, setIsActive] = useState(false);

  function playSound() {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = 0;

    audio.play().catch((error) => {
      console.log("Audio playback failed:", error);
    });
  }

  function startSound() {
    if (intervalRef.current !== null) return;

    playSound();

    intervalRef.current = setInterval(() => {
      playSound();
    }, 15000);

    setIsActive(true);
  }

  function stopSound() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    audioRef.current?.pause();

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }

    setIsActive(false);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className={styles.soundControl}>

      <audio
        ref={audioRef}
        src="/Sounds/notification.mp3"
        preload="auto"
      />

      <button
        type="button"
        className={`${styles.soundButton} ${
          isActive ? styles.active : ""
        }`}
        onClick={isActive ? stopSound : startSound}
        aria-label={isActive ? "Turn sound off" : "Turn sound on"}
        title={isActive ? "Turn sound off" : "Turn sound on"}
      >

         {/* <span className={styles.soundIcon}>
          {isActive ? "🔊" : "🔇"}
        </span>  */}

        {/* <span className={styles.soundText}>
          {isActive ? "Sound On" : "Sound Off"}
        </span> */}

        <span className={styles.statusDot}></span>

      </button>

    </div>
  );
}

export default SoundReminder;
 