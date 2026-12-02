import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PaperWorld } from "./components/PaperWorld";
import { PaperStory } from "./components/PaperStory";
import { Loader } from "./components/Loader";
import { ChapterNav } from "./components/ChapterNav";
import { Magnetic } from "./components/Magnetic";
import { scrollBridge } from "./lib/scrollBridge";
import { useBridge } from "./lib/useBridge";


function PaperCursor() {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 85, damping: 28, mass: 0.9 });
  const y = useSpring(pointerY, { stiffness: 85, damping: 28, mass: 0.9 });

  useEffect(() => {
    const move = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setIsInteractive(Boolean(event.target?.closest?.("a, button, input, textarea, select, [role='button'], .project-paper, .skill-tile, .paper-note, .paper-doodle")));
    };
    const down = () => setIsPressed(true);
    const up = () => setIsPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [pointerX, pointerY]);

  return (
    <motion.div className={`paper-cursor${isInteractive ? " is-interactive" : ""}${isPressed ? " is-pressed" : ""}`} style={{ x, y }} aria-hidden="true">
      <span className="paper-cursor-orbit" />
      <span className="paper-cursor-star">✳</span>
      <span className="paper-cursor-core" />
    </motion.div>
  );
}


function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const playingRef = useRef(false);

  const fadeTo = (target, onComplete) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    const step = 0.035;
    fadeTimerRef.current = window.setInterval(() => {
      const next = audio.volume + (target > audio.volume ? step : -step);
      const reached = target > audio.volume ? next >= target : next <= target;
      audio.volume = reached ? target : Math.max(0, Math.min(1, next));
      if (reached) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        onComplete?.();
      }
    }, 45);
  };

  const startTrack = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.loop = true;
      audio.volume = 0;
      await audio.play();
      playingRef.current = true;
      setIsPlaying(true);
      fadeTo(0.28);
    } catch {
      // Autoplay with sound may be blocked; the visitor can use the sound control.
      playingRef.current = false;
      setIsPlaying(false);
    }
  };

  const stopTrack = () => {
    const audio = audioRef.current;
    playingRef.current = false;
    setIsPlaying(false);
    fadeTo(0, () => audio?.pause());
  };

  const toggle = () => {
    if (playingRef.current) stopTrack();
    else startTrack();
  };

  useEffect(() => {
    const audio = audioRef.current;
    // Attempt autoplay once only. Other page interactions never restart stopped audio.
    startTrack();
    return () => {
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
      audio?.pause();
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src="https://raw.githubusercontent.com/bhandarimanoj612/ManojBhandariPortfolio/portfolio/clean-codebase/public/audio/jungle.mp3" preload="auto" autoPlay loop playsInline />
      <button className={`paper-sound-toggle${isPlaying ? " is-on" : ""}`} type="button" onClick={toggle}
        aria-pressed={isPlaying} aria-label={isPlaying ? "Turn safari music off" : "Turn safari music on"}
        title={isPlaying ? "Turn safari music off" : "Turn safari music on"}>
        <span className="paper-sound-bars" aria-hidden="true"><i/><i/><i/><i/></span>
        <span>{isPlaying ? "SAFARI SOUND ON" : "SOUND OFF"}</span>
      </button>
    </>
  );
}

export default function App() {
  const ready = useBridge(scrollBridge.getReady);
  const scrolled = useBridge(scrollBridge.getScrolled);
  return <main className="paper-app">\n    <a className="paper-skip-link" href="#work" onClick={(event) => { event.preventDefault(); scrollBridge.goTo(3); }}>Skip to projects</a>
    <Loader/>
    <PaperCursor/>
    <ChapterNav/>
    <motion.header
      className="paper-nav"
      initial={{ y: -28, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.a className="paper-logo" href="#home" aria-label="Manoj Bhandari home" whileHover={{ scale: 1.08, rotate: -3 }} whileTap={{ scale: 0.95 }}>
        MB<span>✳</span>
      </motion.a>
      <div className="paper-nav-meta"><span>INDEPENDENT DEVELOPER</span><i/><span>SCOTLAND · UK</span></div>
      <div className="paper-nav-actions"><AmbientSound/>
      <Magnetic>
        <motion.a
          className="paper-contact"
          href="mailto:bhandarimanoj612@gmail.com"
          whileHover={{ borderColor: "rgba(231,226,213,.8)" }}
          whileTap={{ scale: 0.96 }}
        >
          LET'S TALK <span>↗</span>
        </motion.a>
      </Magnetic>
      </div>
    </motion.header>
    <div className="paper-scene" aria-label="Interactive paper forest scene"><Canvas shadows dpr={[1,1.45]} camera={{position:[0,4.6,13],fov:38}} gl={{antialias:true,alpha:false}}>
      <color attach="background" args={["#0d1b12"]}/><fog attach="fog" args={["#0d1b12",30,78]}/><ambientLight intensity={1.5}/><directionalLight castShadow position={[-5,9,7]} intensity={2.2} shadow-mapSize={[2048,2048]}/>
      <Suspense fallback={null}><ScrollControls pages={7} damping={0.18}><PaperWorld/><PaperStory/></ScrollControls></Suspense>
    </Canvas></div>
    <motion.div className="paper-fixed-note" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
      A LITTLE WORLD OF<br/>THINGS I'VE BUILT <span>↓</span>
    </motion.div>
    <motion.div className="paper-progress" initial={{ opacity: 0, x: -12 }} animate={ready && !scrolled ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }} transition={{ delay: scrolled ? 0 : 0.8, duration: 0.6 }}>
      <span>SCROLL TO EXPLORE</span><i/>
    </motion.div>
  </main>;
}
