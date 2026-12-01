// My intro video, playing in its own MuzzOS window. It opens from the IntroBubble.
import { useEffect, useRef, useState } from "react";
import Icon from "../components/ui/Icon.jsx";
import { introVideo } from "../data/content.js";
import "./IntroVideoApp.css";

export default function IntroVideoApp() {
  const videoRef = useRef(null);
  const [needsTap, setNeedsTap] = useState(false);

  // Start playing with sound. Some browsers only allow sound right after a click, so if
  // that gets blocked, play muted instead and show a button to turn the sound on.
  useEffect(() => {
    const video = videoRef.current;
    video.play().catch(() => {
      video.muted = true;
      setNeedsTap(true);
      video.play().catch(() => {});
    });
  }, []);

  // A minimized window stays open in the background, so pause the video when that happens.
  // The window gets the "inert" attribute while it is minimized or covered on a phone.
  useEffect(() => {
    const video = videoRef.current;
    const holder = video.closest("[data-window]");
    if (!holder) return undefined;
    const observer = new MutationObserver(() => {
      if (holder.hasAttribute("inert")) video.pause();
    });
    observer.observe(holder, { attributes: true, attributeFilter: ["inert"] });
    return () => observer.disconnect();
  }, []);

  function playWithSound() {
    const video = videoRef.current;
    video.muted = false;
    video.currentTime = 0;
    video.play();
    setNeedsTap(false);
  }

  return (
    <div className="intro-video">
      <video ref={videoRef} src={introVideo.url} poster={introVideo.poster} controls playsInline preload="auto">
        Your browser can't play this video. <a href={introVideo.url}>Download it instead.</a>
      </video>
      {needsTap && (
        <button type="button" className="btn btn-primary intro-video-sound" onClick={playWithSound}>
          <Icon name="play" size={14} />
          Play with sound
        </button>
      )}
    </div>
  );
}
