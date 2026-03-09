import skill from "../../assets/skills.webp";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function Skill() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <section
    id="skills"
      ref={ref}
      className="w-full min-h-screen  flex flex-col md:flex-row overflow-hidden"
    >
      <motion.div
        style={{ x }}
        className="
          w-full md:w-[50%] 
          flex flex-col justify-center
          px-6 md:px-16 py-12
          text-white
        "
      >
        {/* Title */}
        <h2
          className="
            text-2xl md:text-5xl font-bold mb-4
            bg-gradient-to-r from-red-900 via-red-600 to-red-900
            bg-clip-text text-transparent
          "
        >
          Skills & Expertise
        </h2>

        {/* Accent line */}
        <div className="max-w-[26rem] h-[2px] bg-red-800 mb-6" />

        {/* Description */}
        <p className="text-neutral-300 text-sm md:text-md leading-relaxed max-w-lg font-mono">
          Over the past few years, I have developed strong foundations in
          programming, problem solving, and modern development tools. I focus on
          building efficient, scalable, and visually refined solutions.
        </p>

        {/* Skills grid */}
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            "Node.js",
            "javscript",
            "React.js",
            "MongoDb",
            "Express.js",
            "java",
            "Pyhon",
            "Gen AI",
            "Aws",
          ].map((skill) => (
            <span
              key={skill}
              className="
                px-2 py-1 md:px-4 md:py-2 rounded-full
                bg-red-900/30 border border-red-800/40
                text-[0.9rem] md:text-sm font-medium
                backdrop-blur-sm
              "
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* RIGHT — IMAGE */}
      <div
        className="
          w-full md:w-[50%] 
          flex items-center justify-center
    
        "
      >
        <img
          src={skill}
          alt="skills"
          className=" max-w-[16rem] sm:max-w-[22rem] md:max-w-[26rem] lg:max-w-[30rem] object-contain"
        />
      </div>
    </section>
  );
}

export default Skill;
