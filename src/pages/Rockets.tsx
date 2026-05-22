import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa')] bg-cover bg-center opacity-30" />

      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Explore The Universe
        </motion.h1>

        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          Discover rockets, launches, missions and the
          incredible history of SpaceX.
        </p>

        <button className="mt-8 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-full transition">
          Explore Now
        </button>
      </div>
    </section>
  );
};

export default Hero;