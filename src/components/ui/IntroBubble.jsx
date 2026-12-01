// A small round video of me that says "psst... press me". On a computer it floats in the
// corner. On a phone it is a slim card at the top of the home screen, so it never covers an app.
// Pressing it opens my intro video in its own window (or full screen on a phone).
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { introVideo } from "../../data/content.js";
import { useOs } from "../../os/OsContext.js";
import Icon from "./Icon.jsx";
import "./IntroBubble.css";

// Hiding lasts until the tab closes, so the bubble comes back on the next visit.
// Watching is remembered for good, so returning visitors see "watch again" instead.
const HIDDEN_KEY = "portfolio-intro-bubble-hidden";
const WATCHED_KEY = "portfolio-intro-watched";
const DELAY_MS = 2500; // Waits for the Welcome window to finish opening first.

// Browsers can block storage, and even reading window.localStorage can throw then.
// So the storage is looked up inside the try, and these helpers never crash the site.
function readFlag(storageName, key) {
  try {
    return window[storageName].getItem(key) === "true";
  } catch {
    return false;
  }
}

function saveFlag(storageName, key) {
  try {
    window[storageName].setItem(key, "true");
  } catch {
    // Nothing to do. The bubble just won't remember this.
  }
}

// ready: the desktop is showing. covered: the intro is open, or (on a phone) any app is open.
export default function IntroBubble({ ready, covered, compact = false }) {
  const os = useOs();
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef(null);
  // The phone card is part of the page, so it shows straight away instead of pushing things down later.
  const [arrived, setArrived] = useState(compact);
  const [hidden, setHidden] = useState(() => readFlag("sessionStorage", HIDDEN_KEY));
  const [watched, setWatched] = useState(() => readFlag("localStorage", WATCHED_KEY));

  // Pop in a moment after the desktop shows, instead of at the same time as everything else.
  useEffect(() => {
    if (!ready || compact) return undefined;
    const timer = setTimeout(() => setArrived(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, [ready, compact]);

  function openVideo() {
    setWatched(true);
    saveFlag("localStorage", WATCHED_KEY);
    os.openApp("intro", buttonRef.current);
  }

  function hide() {
    setHidden(true);
    saveFlag("sessionStorage", HIDDEN_KEY);
  }

  const show = arrived && !hidden && !covered;
  const enter = reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: 24 };
  const className = ["intro-bubble", compact && "is-compact", watched && "is-watched"].filter(Boolean).join(" ");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={className}
          initial={enter}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={enter}
          transition={reducedMotion ? { duration: 0.15 } : { type: "spring", stiffness: 320, damping: 20 }}
        >
          <button
            ref={buttonRef}
            type="button"
            className="intro-bubble-main"
            onClick={openVideo}
            aria-label={`Play my ${introVideo.length} video`}
          >
            <span className="intro-bubble-tag" aria-hidden="true">
              <span className="intro-bubble-line">
                <span className="intro-bubble-prompt">&gt;</span> {watched ? "watch again" : "psst... press me"}
              </span>
              <span className="intro-bubble-length">{introVideo.length}</span>
            </span>
            <span className="intro-bubble-face" aria-hidden="true">
              <video
                src={introVideo.peek}
                poster={introVideo.peekPoster}
                autoPlay={!reducedMotion}
                muted
                loop
                playsInline
                tabIndex={-1}
              />
              <span className="intro-bubble-play">
                <Icon name="play" size={compact ? 12 : 14} />
              </span>
            </span>
          </button>
          <button type="button" className="intro-bubble-hide" onClick={hide} aria-label="Hide the intro video bubble">
            <Icon name="close" size={12} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
