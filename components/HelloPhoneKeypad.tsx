"use client";

import { AnimatePresence, motion } from "framer-motion";

const KEYPAD_KEYS = [
  { digit: "1", letters: "" },
  { digit: "2", letters: "ABC" },
  { digit: "3", letters: "DEF" },
  { digit: "4", letters: "GHI" },
  { digit: "5", letters: "JKL" },
  { digit: "6", letters: "MNO" },
  { digit: "7", letters: "PQRS" },
  { digit: "8", letters: "TUV" },
  { digit: "9", letters: "WXYZ" },
  { digit: "*", letters: "" },
  { digit: "0", letters: "+" },
  { digit: "#", letters: "" },
] as const;

type HelloPhoneKeypadProps = {
  display: string;
  displayKey: string;
  callHref: string;
  compact?: boolean;
};

export default function HelloPhoneKeypad({
  display,
  displayKey,
  callHref,
  compact = false,
}: HelloPhoneKeypadProps) {
  const isEmail = display.includes("@");

  return (
    <div className={`hello-keypad-screen${compact ? " hello-keypad-screen--compact" : ""}`}>
      <div className="hello-keypad-status">
        <span>9:41</span>
        <span className="hello-keypad-status-icons">📶 🔋</span>
      </div>

      <div className={`hello-keypad-display${isEmail ? " hello-keypad-display--email" : ""}`}>
        <AnimatePresence mode="wait">
          <motion.span
            key={displayKey}
            className="hello-keypad-display-text"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="hello-keypad-grid">
        {KEYPAD_KEYS.map((key) => (
          <button key={key.digit} type="button" className="hello-keypad-key" aria-hidden tabIndex={-1}>
            <span className="hello-keypad-digit">{key.digit}</span>
            {key.letters && <span className="hello-keypad-letters">{key.letters}</span>}
          </button>
        ))}
      </div>

      <div className="hello-keypad-actions">
        <a href={callHref} className="hello-keypad-call" aria-label={isEmail ? "Send email" : "Call"}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01l-2.2 2.2z" />
          </svg>
        </a>
        <span className="hello-keypad-backspace" aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 5H9.5a2 2 0 00-1.7 1L3 12l4.8 6a2 2 0 001.7 1H21a1 1 0 001-1V6a1 1 0 00-1-1z" />
            <path d="M18 9l-6 6M12 9l6 6" strokeLinecap="round" />
          </svg>
        </span>
      </div>

      <div className="hello-keypad-tabs">
        <span className="hello-keypad-tab">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          Favorites
        </span>
        <span className="hello-keypad-tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" strokeLinecap="round" />
          </svg>
          Recents
        </span>
        <span className="hello-keypad-tab">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" />
          </svg>
          Contacts
        </span>
        <span className="hello-keypad-tab hello-keypad-tab--active">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <circle cx="5" cy="5" r="2" />
            <circle cx="12" cy="5" r="2" />
            <circle cx="19" cy="5" r="2" />
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
            <circle cx="5" cy="19" r="2" />
            <circle cx="12" cy="19" r="2" />
            <circle cx="19" cy="19" r="2" />
          </svg>
          Keypad
        </span>
        <span className="hello-keypad-tab">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <circle cx="9" cy="10" r="2" />
            <path d="M15 10h3M15 14h3M9 14h3" />
          </svg>
          Voicemail
        </span>
      </div>
    </div>
  );
}
