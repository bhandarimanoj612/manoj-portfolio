import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scrollBridge } from "../lib/scrollBridge";
import { useBridge } from "../lib/useBridge";

const MIN_TIME = 1500; // let the curtain be seen, even on a fast connection
const FAILSAFE = 9000; // never trap a visitor behind the loader

export function Loader() {
  const reduce = useReducedMotion();
  const ready = useBridge(scrollBridge.getReady);
  const sceneReady = useBridge(scrollBridge.getSceneReady);
  const [minTime, setMinTime] = useState(false);
  const [fonts, setFonts] = useState(false);
  const [forced, setForced] = useState(false);
  const [progress, setProgress] = useState(0);

  const done = forced || (minTime && fonts && sceneReady);

  useEffect(() => {
    const timers = [
      setTimeout(() => setMinTime(true), MIN_TIME),
      setTimeout(() => setForced(true), FAILSAFE),
    ];
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const fontTimeout = new Promise((resolve) => setTimeout(resolve, 4000));
    Promise.race([fontsReady, fontTimeout]).then(() => setFonts(true));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Ease the counter toward a ceiling until everything is truly ready.
  useEffect(() => {
    let frame;
    let value = 0;
    const tick = () => {
      const target = done ? 100 : 86;
      value += (target - value) * 0.07;
      const rounded = done && target - value < 0.6 ? 100 : Math.floor(value);
      setProgress((prev) => (prev === rounded ? prev : rounded));
      if (rounded >= 100) {
        setTimeout(() => scrollBridge.setReady(true), 260);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [done]);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          className="paper-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          style={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: reduce ? 0.01 : 0.95, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="paper-loader-inner">
            
            <motion.div
              className="loader-star"
              aria-hidden="true"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
            >
              ✳
            </motion.div>
            <div className="loader-name">
              <span>Manoj</span> Bhandari
            </div>
    
            <div className="loader-sub">  BUILDING THE LITTLE WORLD</div>
            <div className="loader-bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
                    <div className="paper-nav-meta"><span>FULL STACK DEVELOPER</span></div>
      
            <div className="loader-count" aria-hidden="true">
              {String(progress).padStart(3, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
