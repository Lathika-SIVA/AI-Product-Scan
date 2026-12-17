import React, { useState, useRef, useEffect } from "react";
import { Volume2, StopCircle, ChevronDown } from "lucide-react";

const LANGUAGES = [
  { code: "en-US", name: "English" },
  { code: "hi-IN", name: "Hindi" },
  { code: "ta-IN", name: "Tamil" },
  { code: "ml-IN", name: "Malayalam" },
  { code: "ja-JP", name: "Japanese" },
  { code: "ko-KR", name: "Korean" }
];

export default function VoicePlayer({ text }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [open, setOpen] = useState(false);

  const ref = useRef();

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handlePlay = () => {
    if (!text) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang.code;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div style={styles.wrapper}>
      
      {/* 🎙️ Voice Button */}
      <button onClick={handlePlay} style={styles.voiceBtn}>
        {isPlaying ? <StopCircle size={18}/> : <Volume2 size={18}/>}
      </button>

      {/* 🌍 Language Selector */}
      <div ref={ref} style={styles.dropdownWrap}>
        <div onClick={() => setOpen(!open)} style={styles.langBox}>
          <span>{selectedLang.name}</span>
          <ChevronDown size={14} />
        </div>

        {open && (
          <div style={styles.dropdown}>
            {LANGUAGES.map((l) => (
              <div
                key={l.code}
                onClick={() => {
                  setSelectedLang(l);
                  setOpen(false);
                }}
                style={styles.item}
              >
                {l.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* 🎨 EXACT STYLE MATCH */
const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "12px"
  },

  voiceBtn: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    border: "none",
    background: "#1f2937",
    color: "#00e676",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 0 10px rgba(0,255,150,0.4)"
  },

  dropdownWrap: {
    position: "relative"
  },

  langBox: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "#1f2937",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
    border: "1px solid #333"
  },

  dropdown: {
    position: "absolute",
    top: "40px",
    background: "#111827",
    borderRadius: "10px",
    padding: "6px",
    width: "140px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.5)"
  },

  item: {
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};