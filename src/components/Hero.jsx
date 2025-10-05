import { motion } from "framer-motion";
import myPhoto from "../assets/harshit.jpg";
// The LottieHero component remains the same
import LottieHero from "./LottieHero";

// Framer Motion variants for cleaner animation logic
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageVariants = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 120, duration: 0.8 },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen grid place-items-center bg-gradient-to-b from-slate-900 to-indigo-900 text-white overflow-hidden p-6 sm:p-12">
      {/* Animated background blobs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-60 animate-blob"></div>
      <div className="absolute bottom-0 -right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      {/* Main content grid */}
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left side — Text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
          >
            Hi — I’m <br className="lg:hidden" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Harshit Kumar
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-lg md:text-xl text-indigo-100 max-w-lg mx-auto lg:mx-0"
          >
            B.Tech CSE-AIML @ LNCT Bhopal. A passionate MERN Stack Developer and
            AI/ML Enthusiast dedicated to building elegant solutions.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8">
            <a
              href="#projects"
              className="inline-block px-8 py-3 rounded-xl bg-white text-indigo-900 font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-indigo-400/50"
            >
              See My Work
            </a>
          </motion.div>
        </motion.div>

        {/* Right side — Photo + Lottie */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center"
        >
          <img
            src={myPhoto}
            alt="Harshit Kumar"
            className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl object-cover border-4 border-indigo-400/80 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-400/40"
          />
          <div className="hidden md:block mt-6">
            <LottieHero />
          </div>
        </motion.div>
      </div>
    </section>
  );
}