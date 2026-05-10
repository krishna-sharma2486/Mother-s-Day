import { motion } from "framer-motion";

import mom1 from "../assets/photos/mom1.jpeg";
import mom2 from "../assets/photos/mom2.jpeg";
import mom3 from "../assets/photos/mom3.jpeg";
import mom4 from "../assets/photos/mom4.jpeg";

const memories = [
  {
    image: mom1,
    text: "Some people make a house feel like home. You make my entire life feel safe.",
  },
  {
    image: mom2,
    text: "Your love exists in every quiet strength I carry inside me today.",
  },
  {
    image: mom3,
    text: "Even the simplest moments become beautiful when they are spent with you.",
  },
  {
    image: mom4,
    text: "No matter how far life takes me, my heart always finds its way back to you.",
  },
];

const MemorySection = () => {
  return (
    <section
      id="journey"
      className="relative py-32 px-6 bg-[#FAF3F0]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-28"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-[#8B6F6F] mb-4">
            Moments
          </p>

          <h2 className="text-4xl md:text-6xl leading-tight text-[#3E3232]">
            Every beautiful memory
            <br />
            begins with you.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="space-y-32">

          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              } items-center gap-14`}
            >

              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative group">

                  <div className="absolute inset-0 bg-white/40 rounded-[40px] blur-2xl scale-105"></div>

                  <img
                    src={memory.image}
                    alt="memory"
                    className="relative w-full h-[500px] object-cover rounded-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2">
                <p className="text-2xl md:text-4xl leading-relaxed text-[#5C4B4B] font-light">
                  “{memory.text}”
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default MemorySection;