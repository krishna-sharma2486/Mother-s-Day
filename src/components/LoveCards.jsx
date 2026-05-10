import { useState } from "react";
import { motion } from "framer-motion";

const cardMessages = [
  "Thank you for loving me even during my worst days.",
  "You sacrificed so many things silently just to see me smile.",
  "Your prayers have protected me more than I will ever understand.",
  "No matter how old I grow, your comfort still feels like home.",
];

const LoveCards = () => {
  const [flipped, setFlipped] = useState([]);

  const handleFlip = (index) => {
    if (flipped.includes(index)) return;

    setFlipped([...flipped, index]);
  };

  return (
    <section className="py-32 px-6 bg-[#FAF3F0]">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-[#8B6F6F] mb-4">
            From My Heart
          </p>

          <h2 className="text-4xl md:text-6xl text-[#3E3232] leading-tight">
            Things I never
            <br />
            say enough.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {cardMessages.map((message, index) => (
            <div
              key={index}
              className="perspective cursor-pointer"
              onClick={() => handleFlip(index)}
            >
              <motion.div
                animate={{ rotateY: flipped.includes(index) ? 180 : 0 }}
                transition={{ duration: 0.8 }}
                className="relative h-72 w-full"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >

                {/* Front */}
                <div
                  className="absolute inset-0 rounded-[35px] bg-white/40 backdrop-blur-md border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.05)] flex items-center justify-center"
                  style={{
                    backfaceVisibility: "hidden",
                  }}
                >
                  <p className="text-2xl text-[#5C4B4B]">
                    Tap to open ✨
                  </p>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-[35px] bg-[#F8EDEB] border border-white/40 shadow-[0_10px_40px_rgba(0,0,0,0.06)] flex items-center justify-center px-10"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <p className="text-2xl leading-relaxed text-center text-[#4B3B3B]">
                    {message}
                  </p>
                </div>

              </motion.div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default LoveCards;