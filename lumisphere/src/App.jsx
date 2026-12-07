import { AnimatePresence } from "framer-motion";
import { Analytics } from '@vercel/analytics/react';
import LoginPage from "./pages/LoginPage";
import MagneticCustomCursor from "./components/UI/MagneticCustomCursor";
import SecretModalsHost from "./components/UI/SecretModalsHost";
import IntroVideo from "./components/UI/IntroVideo";
import { useLight } from "./context/LightContext";

// Visitors land on the lamp scene first. The showreel plays between signing in and the portfolio
// (once per session); recruiters can skip both and open the portfolio directly.
export default function App() {
  const { isShowreelOpen, finishShowreel } = useLight();

  return (
    <>
      <MagneticCustomCursor />
      <SecretModalsHost />
      <LoginPage />
      <AnimatePresence>
        {isShowreelOpen && <IntroVideo key="showreel" onDone={finishShowreel} />}
      </AnimatePresence>
      <Analytics />
    </>
  );
}
