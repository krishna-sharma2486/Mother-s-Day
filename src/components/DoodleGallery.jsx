import { motion } from "framer-motion";

import doodle1 from "../assets/doodles/mom-funny1.jpeg";
import doodle2 from "../assets/doodles/mom-funny2.jpeg";
import doodle3 from "../assets/doodles/mom-funny3.jpeg";
import doodle4 from "../assets/doodles/mom-funny4.jpeg";

const doodles = [
  {
    image: doodle1,
    caption: "Most Beautiful Woman in the World ❤️",
    rotate: "-rotate-3",
  },
  {
    image: doodle2,
    caption: "Feeling blessed to have you ❤️",
    rotate: "rotate-2",
  },
  {
    image: doodle3,
    caption: "POV: I am the Boss",
    rotate: "-rotate-2",
  },
  {
    image: doodle4,
    caption: "Three Cuties ❤️",
    rotate: "rotate-3",
  },
];

const DoodleGallery = () => {
  return (
    <section className="relative py-32 px-6 bg-[#FFF8F6] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-100/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-100/40 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-[#8B6F6F] mb-4">
            Chaos & Love
          </p>

          <h2 className="text-4xl md:text-6xl text-[#3E3232] leading-tight">
            The cutest moments
            <br />
            deserve their own wall.
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

          {doodles.map((doodle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`bg-white/50 backdrop-blur-md p-5 rounded-[35px] border border-white/40 shadow-[0_10px_40px_rgba(0,0,0,0.06)] ${doodle.rotate}`}
            >
              <div className="overflow-hidden rounded-[25px]">
                <img
                  src={doodle.image}
                  alt="funny memory"
                  className="w-full h-[350px] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <p className="mt-6 text-lg md:text-xl text-[#5C4B4B] leading-relaxed text-center">
                {doodle.caption}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default DoodleGallery;