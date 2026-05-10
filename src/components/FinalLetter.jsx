import { motion } from "framer-motion";

const FinalLetter = () => {
  return (
    <section className="relative py-40 px-6 bg-gradient-to-b from-[#FAF3F0] to-[#F8EDEB] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/40 blur-3xl rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto backdrop-blur-sm bg-white/30 border border-white/40 rounded-[45px] px-8 md:px-16 py-16 shadow-[0_10px_50px_rgba(0,0,0,0.06)]"
      >

        {/* Small Heading */}
        <p className="uppercase tracking-[0.35em] text-sm text-[#8B6F6F] mb-6 text-center">
          A Letter For You
        </p>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl text-center text-[#3E3232] leading-tight mb-14">
          To the most important
          <br />
          woman in my life.
        </h2>

        {/* Letter */}
        <div className="space-y-8 text-lg md:text-2xl leading-relaxed text-[#5C4B4B] font-light">

          <p>
            Mom,
          </p>

          <p>
            I don’t think I will ever truly be able to explain how much your love has shaped my life.
          </p>

          <p>
            In every difficult moment, your strength became my strength.
            In every moment of doubt, your belief in me kept me moving forward.
          </p>

          <p>
            You gave me love in the purest form — quietly, selflessly, and endlessly.
          </p>

          <p>
            And even though I may not say it enough,
            I carry your sacrifices, your care, and your warmth with me every single day.
          </p>

          <p>
            Thank you for being my home,
            my comfort,
            and the heart of our family.
          </p>

          <p className="pt-8 text-center text-3xl md:text-5xl font-semibold text-[#3E3232]">
            I love you, Mom ❤️
          </p>
          <p className="text-center mt-10 text-lg text-[#8B6F6F] italic">
  — Kannu
</p>

        </div>
      </motion.div>
    </section>
  );
};

export default FinalLetter;