import Navbar from "./Navbar";
import hero from "../../assets/hero.webp";
import { motion, type Variants } from "framer-motion";


function Home() {
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  

  
  return (
    <section id="home"  className="relative w-full  min-h-screen bg-black overflow-hidden">
      <Navbar />

      {/* Main container */}
      <div className="relative w-full h-screen flex flex-col md:flex-row">

        {/* TEXT  Overlay on mobile, left on desktop */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="
            absolute md:relative
            bottom-10 md:bottom-auto
            left-0 md:left-auto
            w-full md:w-[50%] lg:w-[60%]
            px-6 md:pl-20
            flex flex-col justify-end md:justify-center
            z-10
          "
        >
          <motion.h1
            variants={item}
            className="
              text-3xl md:text-4xl lg:text-7xl
              font-bold
              bg-gradient-to-r from-red-900 via-red-600 to-red-900
              bg-clip-text text-transparent
            "
          >
            Dev With Ob
          </motion.h1>

          <motion.p
            variants={item}
            className="
              mt-4 text-neutral-300
              text-sm md:text-base lg:text-lg
              max-w-md font-mono
            "
          >
            Building powerful experiences with code, creativity, and modern
            technology.
          </motion.p>

          <motion.button
            variants={item}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="
              mt-6 w-fit
              px-6 py-2.5 rounded-full
              bg-gradient-to-r from-red-900 via-red-700 to-red-900
              text-white font-semibold
            "
          >
            Hire me
          </motion.button>
        </motion.div>

        {/* HERO IMAGE */}
        <div className="w-full md:w-[50%] lg:w-[40%] h-full relative">
          {/* Dark vignette for readability */}
          <div
            className="absolute inset-0 pointer-events-none
            bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_25%,rgba(0,0,0,0.85)_65%,rgba(0,0,0,1)_100%)]"
          />

          <img
            src={hero}
            alt="hero"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default Home;