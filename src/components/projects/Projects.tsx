import { motion } from "framer-motion";
import Card from "./Card";


function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern personal portfolio built with React and TailwindA modern personal portfolio built with React and Tailwind.",
      link: "#",
    },
    {
      title: "Web Application",
      desc: "A scalable web app with clean UI and strong performance.",
      link: "#",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="
        w-full 
        flex flex-col md:flex-row
        gap-10 md:gap-30
        justify-center items-center
        bg-black px-6 py-16
        overflow-hidden
      "
    >
      {projects.map((p, i) => (
        <Card key={i} {...p} />
      ))}
    </motion.section>
  );
}

export default Projects;
