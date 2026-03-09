type props = {
  title: string;
  desc: string;
  link: string;
};

import cardback from "../../assets/cardback.webp";

function Card({ title, desc, link }: props) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group relative block
        w-full max-w-[24rem]
        aspect-[2/3]
        overflow-hidden
        bg-white
      "
    >
      {/* BACKGROUND IMAGE */}
      <img
        src={cardback}
        alt="card background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* VIGNETTE OVERLAY */}
      <div
        className="absolute inset-0 pointer-events-none
        bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_10%,rgba(0,0,0,0.8)_100%,rgba(0,0,0,1)_100%)]"
      />

      {/* CONTENT */}
      <div
        className="
          relative z-10
          h-full w-full
          flex flex-col
          items-center justify-start
          text-center
          pt-20 md:pt-40
        "
      >
        {/* TITLE */}
        <h3
          className="
            text-2xl md:text-3xl font-bold 
            bg-gradient-to-r from-red-900  via-red-500 to-red-900
            bg-clip-text text-transparent
          "
        >
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-center text-[0.8rem] md:text-sm   md:min-h-[8rem] pt-6  font-mono text-red-800 leading-relaxed max-w-[16rem]">
          {desc}
        </p>

        {/* BUTTON */}
        <button
          className="
            mt-7 md:mt-10 px-5 py-2 rounded-full
          text-white text-sm
           bg-red-800/80
           hover:bg-red-800
            transition
            font-mono
          "
        >
          View Project
        </button>
      </div>
    </a>
  );
}

export default Card;