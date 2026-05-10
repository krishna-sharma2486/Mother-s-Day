import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-rose-100 to-amber-50 px-6">
      
      {/* Background Blurs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/30 rounded-full blur-3xl"></div>

      <div className="absolute inset-0 overflow-hidden">
  {[...Array(15)].map((_, i) => (
    <div
      key={i}
      className="absolute w-2 h-2 bg-white/40 rounded-full animate-pulse"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${3 + Math.random() * 5}s`,
      }}
    />
  ))}
</div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="relative z-10 text-center max-w-3xl"
      >
        
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-[#6D5D5D] mb-6">
          Mother's Day 2026
        </p>

        <h1 className="text-5xl md:text-7xl leading-tight font-semibold text-[#3E3232]">
          For the woman
          <br />
          who gave me
          <br />
          everything.
        </h1>

        <div className="mt-8 text-xl md:text-3xl font-medium text-[#6D5D5D] h-16">
          <TypeAnimation
            sequence={[
              "Happy Mother's Day ❤️",
              2000,
              "You are my home.",
              2000,
              "Thank you for everything.",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <motion.a
          href="#journey"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-10 px-9 py-4 rounded-full bg-[#3E3232] text-white text-sm tracking-wide shadow-[0_10px_30px_rgba(62,50,50,0.25)] hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(62,50,50,0.35)] transition-all duration-500"
        >
          Begin Journey
        </motion.a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#6D5D5D] text-sm"
      >
        Scroll ↓
      </motion.div>
    </section>
  );
};

export default HeroSection;