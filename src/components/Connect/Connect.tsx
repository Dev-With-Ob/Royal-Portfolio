import githubImg from "../../assets/git.webp";
import youtubeImg from "../../assets/youtube.webp";

function Connect() {
  const links = [
    {
      name: "GitHub",
      href: "https://github.com/yourusername",
      img: githubImg,
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@DevWithOB",
      img: youtubeImg,
    },
  ];

  return (
    <section
      id="connect"
      className="w-full min-h-screen flex flex-col justify-between text-white bg-black"
    >
      {/* MAIN CONTENT */}
      <div className="flex flex-col items-center justify-center px-6 py-20">

        {/* Title */}
        <h1
          className="
            text-4xl md:text-6xl font-bold mb-6 text-center
            bg-gradient-to-r from-red-900 via-red-600 to-red-900
            bg-clip-text text-transparent
          "
        >
          Connect
        </h1>

        {/* Subtitle */}
        <p className="text-neutral-300 text-center max-w-xl mb-16 font-mono">
          Follow my work and content on these platforms.
        </p>

        {/* IMAGE LINKS */}
        <div className="flex items-center gap-10 md:gap-16">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <img
                src={link.img}
                alt={link.name}
                className="
                  w-20 h-20 md:w-36 md:h-36 object-contain
                  opacity-80
                  group-hover:opacity-100
                  group-hover:scale-110
                  transition-all duration-300
                "
              />

              {/* Optional label */}
              <p className="mt-3 font-mono text-center text-sm text-neutral-400 group-hover:text-red-500 transition">
                {link.name}
              </p>
            </a>
          ))}

        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-red-900/30 text-neutral-400 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-red-700">Dev With Ob</span> All rights reserved
      </footer>
    </section>
  );
}

export default Connect;