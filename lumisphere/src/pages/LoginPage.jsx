import { lazy, Suspense, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";

import SimulationCanvas from "../components/Effects/SimulationCanvas";
import Lamp from "../components/Lamp/Lamp";
import LoginCard from "../components/Login/LoginCard";
import AudioToggle from "../components/UI/AudioToggle";
import EnvironmentControlPanel from "../components/UI/EnvironmentControlPanel";
import InteractiveDesk from "../components/InteractiveDesk/InteractiveDesk";

import useSceneStartup from "../hooks/useSceneStartup";
import useMobile from "../hooks/useMobile";
import { useLight } from "../context/LightContext";
import { AudioEngine } from "../utils/AudioEngine";

// The portfolio only appears after the lamp is lit, so its code loads in the background meanwhile.
const loadAboutPage = () => import("../components/About/AboutPage");
const AboutPage = lazy(loadAboutPage);

// Warm the browser cache with the showreel so it starts without a blank pause after sign-in.
let showreelPrefetched = false;
const prefetchShowreel = () => {
    if (showreelPrefetched || typeof document === "undefined") return;
    showreelPrefetched = true;
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = "/intro.html";
    document.head.appendChild(link);
};

export default function LoginPage() {
    const { isLightOn, isLoggedIn, isShowreelOpen, toggleLight, enterAsRecruiter } = useLight();
    const sceneReady = useSceneStartup();
    const isMobile = useMobile(1024);
    const containerRef = useRef(null);

    // Prefetch the portfolio chunk and the showreel as soon as the light comes on.
    // The recruiter shortcut opens the portfolio directly, so it does not need the showreel.
    useEffect(() => {
        if (isLightOn) {
            loadAboutPage();
            if (!isLoggedIn) prefetchShowreel();
        }
    }, [isLightOn, isLoggedIn]);

    const openAsRecruiter = () => {
        AudioEngine.playUISelect();
        if (document.activeElement && typeof document.activeElement.blur === "function") {
            document.activeElement.blur();
        }
        loadAboutPage();
        enterAsRecruiter();
    };

    useEffect(() => {
        if (isLoggedIn && containerRef.current) {
            containerRef.current.scrollTop = 0;
            
            // Periodically reset the scroll during the login transition to ensure
            // any browser-initiated scrolling due to animated focused inputs is neutralized
            const interval = setInterval(() => {
                if (containerRef.current) {
                    containerRef.current.scrollTop = 0;
                }
            }, 50);
            
            const timeout = setTimeout(() => {
                clearInterval(interval);
            }, 1500);

            return () => {
                clearInterval(interval);
                clearTimeout(timeout);
            };
        }
    }, [isLoggedIn]);

    return (
        <motion.div
            ref={containerRef}
            initial={{
                opacity: 0,
                scale: 1.03,
            }}
            animate={{
                opacity: sceneReady ? 1 : 0,
                scale: sceneReady ? 1 : 1.03,
            }}
            transition={{
                duration: 1.2,
                ease: "easeOut",
            }}
            className="relative w-full min-h-screen min-h-[100dvh] overflow-x-hidden bg-black flex flex-col items-center justify-between p-3 sm:p-6"
            onScroll={(e) => {
                e.currentTarget.scrollTop = 0;
                e.currentTarget.scrollLeft = 0;
            }}
        >

            {/* WebGL GPU Simulation Backdrop */}
            <SimulationCanvas />

            {/* Lamp — unmounted on phones once the portfolio covers it (it is parked off-screen there) */}
            {!(isLoggedIn && isMobile) && <Lamp />}

            {/* First-visit cue: pull the chain, or tap this to switch the lamp on */}
            <AnimatePresence>
                {sceneReady && !isLightOn && !isLoggedIn && (
                    <motion.button
                        key="lamp-hint"
                        type="button"
                        onClick={toggleLight}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="absolute inset-x-0 mx-auto w-fit max-w-[calc(100vw-2rem)] bottom-[max(6rem,env(safe-area-inset-bottom))] sm:bottom-24 z-[80] flex items-center gap-2.5 px-5 py-3 rounded-full border border-amber-300/30 bg-black/60 backdrop-blur-md text-sm font-semibold text-amber-100 shadow-[0_0_30px_rgba(251,191,36,0.15)] hover:border-amber-300/60 text-center"
                    >
                        <span className="relative flex w-2 h-2">
                            <span className="absolute inline-flex w-full h-full rounded-full bg-amber-300 opacity-70 animate-ping" />
                            <span className="relative inline-flex w-2 h-2 rounded-full bg-amber-300" />
                        </span>
                        Pull the chain or select here to switch on the lamp
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Recruiter shortcut: skips the lamp, the sign-in card and the showreel. Bottom-centre on phones;
                top-right beside the sound toggle from the sm breakpoint, clear of the centred sign-in card. */}
            <AnimatePresence>
                {sceneReady && !isLoggedIn && !isShowreelOpen && (
                    <motion.button
                        key="recruiter-entry"
                        type="button"
                        onClick={openAsRecruiter}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                        aria-label="Are you a recruiter? Open the portfolio directly"
                        className="group fixed z-[90] inset-x-0 mx-auto sm:inset-x-auto sm:mx-0 sm:right-20 sm:top-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-auto w-fit max-w-[calc(100vw-2rem)] flex items-center gap-3 pl-2.5 sm:pl-3 pr-4 py-2 sm:py-2.5 rounded-2xl border border-amber-300/35 bg-black/70 backdrop-blur-md text-left shadow-[0_0_30px_rgba(251,191,36,0.12)] hover:border-amber-300/70 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 transition-colors"
                    >
                        <span className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center">
                            <Briefcase size={16} />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-[13px] sm:text-sm font-semibold text-white">Are you a recruiter?</span>
                            <span className="block sm:hidden lg:block text-[12px] text-amber-100/80">Click here to open the portfolio</span>
                        </span>
                        <ArrowRight size={16} className="shrink-0 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Scene helpers step aside once the portfolio is open so nothing covers the content */}
            {!isLoggedIn && <AudioToggle />}
            {!isLoggedIn && <EnvironmentControlPanel />}

            {/* About Page (Portfolio Screen) */}
            <AnimatePresence>
                {isLoggedIn && (
                    <Suspense key="about-portal-screen" fallback={null}>
                        <AboutPage />
                    </Suspense>
                )}
            </AnimatePresence>

            {/* Login Card (Secure Portal Box kept down under light beam) */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 100,
                    scale: 0.92,
                }}
                animate={{
                    opacity: sceneReady ? (isLightOn ? (isLoggedIn ? 0 : 1) : 0) : 0,
                    y: sceneReady ? (isLoggedIn ? -120 : 0) : 100,
                    scale: sceneReady ? (isLightOn ? (isLoggedIn ? 0.8 : 1) : 0.85) : 0.92,
                }}
                transition={{
                    duration: 0.8,
                    ease: "easeOut",
                }}
                className="
                    absolute
                    inset-0
                    z-[60]
                    flex
                    items-end
                    sm:items-center
                    justify-center
                    pt-[38vh]
                    pb-[max(5.5rem,env(safe-area-inset-bottom))]
                    sm:py-0
                    sm:translate-y-24
                    pointer-events-none
                    w-full
                "
            >
                <div className={(isLightOn && !isLoggedIn) ? "pointer-events-auto w-full flex justify-center px-3" : "pointer-events-none w-full flex justify-center px-3"}>
                    <LoginCard />
                </div>
            </motion.div>

            {/* Playable Interactive Desk Environment Docked vertically along the left edge */}
            <AnimatePresence>
                {sceneReady && isLightOn && !isLoggedIn && (
                    // Opacity only: a transform here would make the desk's position:fixed dock lay out against
                    // this wrapper during the animation (it flashed mid-screen). The dock slides in by itself.
                    <motion.div
                        key="desk"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <InteractiveDesk />
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
