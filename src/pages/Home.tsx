import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";

const Home = () => {
  return (
    <div>
      <Navbar />

      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <h2 className="text-2xl font-bold">
              Upcoming Launches
            </h2>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <h2 className="text-2xl font-bold">
              SpaceX History
            </h2>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <h2 className="text-2xl font-bold">
              Rocket Collection
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;