import { motion } from "framer-motion";
import LottieHero from "./LottieHero";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-indigo-900 text-white overflow-hidden">
      <div className="absolute top-10 left-10 bg-orb"></div>
      <div className="absolute bottom-10 right-10 bg-orb"></div>

      <div className="max-w-3xl text-center px-6">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          Hi — I’m <span className="text-indigo-400">Harshit Kumar</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-lg md:text-xl text-indigo-100"
        >
          B.Tech CSE-AIML @ LNCT Bhopal | MERN Developer | AI/ML Enthusiast
        </motion.p>

        <LottieHero />

        <motion.a
          href="#projects"
          whileHover={{ scale: 1.08, rotate: 1 }}
          whileTap={{ scale: 0.95, rotate: -1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="inline-block mt-8 px-6 py-3 rounded-2xl bg-white text-indigo-900 font-semibold shadow-lg hover:shadow-indigo-400/50 transition-shadow"
        >
          See My Work
        </motion.a>
      </div>
    </section>
  );
}
