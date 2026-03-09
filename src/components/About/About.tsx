import background from "../../assets/About.webp";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function About() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <section
    id="about"
      ref={ref}
      className="w-full min-h-screen relative flex items-center justify-center  overflow-hidden"
    >
      <img
        src={background}
        alt="about background"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      <motion.div
        style={{ x }}
        className="
          relative z-10
          w-full md:w-[70%] lg:w-[50%]
          min-h-screen
          flex flex-col justify-center
          px-6 md:px-16
          bg-black/60 backdrop-blur-[0.4rem]
          text-neutral-100
        "
      >
        <h1
          className="
            text-4xl md:text-5xl font-bold mb-6
            bg-gradient-to-r from-red-900 via-red-600 to-red-900
            bg-clip-text text-transparent
          "
        >
          About Me
        </h1>
        <div className="max-w-[20rem] h-[2px] bg-red-800 mb-8" />
        <p className="text-base md:text-md text-neutral-300 font-mono leading-relaxed max-w-xl">
          I have been learning technology and software development for the past
          three years, exploring different tools, languages, and problem solving
          approaches along the way. What started as curiosity has grown into a
          deep passion for building useful and visually refined digital
          products.
        </p>

        <p className="mt-6 text-base md:text-md text-neutral-300 font-mono leading-relaxed max-w-xl">
          I enjoy sharing my knowledge, ideas, and designs with others, whether
          through projects or educational content. For me, creating something
          new and meaningful is more than just work it is a hobby that keeps
          me motivated to learn, improve, and push my limits every day.
        </p>
      </motion.div>

      <div
        className="absolute inset-0 pointer-events-none
        bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.85)_80%,rgba(0,0,0,1)_100%)]"
      />
    </section>
  );
}

export default About;
