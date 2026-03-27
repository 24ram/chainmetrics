import { motion } from "framer-motion";
import "./IntroScreen.css";

function IntroScreen() {
  return (
    <div className="intro-container">
      {/* glowing background */}
      <div className="glow"></div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="intro-title"
      >
        🚀 ChainMetrics
      </motion.h1>
    </div>
  );
}

export default IntroScreen;