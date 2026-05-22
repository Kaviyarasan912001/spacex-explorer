import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import spacexApi from "../api/spacexApi";
import Navbar from "../components/layout/Navbar";

const RocketDetails = () => {
  const { id } = useParams();

  const [rocket, setRocket] = useState<any>(null);

  useEffect(() => {
    spacexApi.get(`/rockets/${id}`)
      .then((res) => setRocket(res.data))
      .catch(console.error);
  }, [id]);

  if (!rocket) {
    return <div className="text-center pt-40">Loading...</div>;
  }

  return (
    <div>
      <Navbar />

      <img
        src={rocket.flickr_images[0]}
        alt={rocket.name}
        className="w-full h-[500px] object-cover"
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold">
          {rocket.name}
        </h1>

        <p className="mt-8 text-gray-300 leading-8">
          {rocket.description}
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white/5 rounded-2xl p-6">
            <h3 className="text-gray-400">Height</h3>
            <p className="text-3xl font-bold mt-3">
              {rocket.height.meters}m
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6">
            <h3 className="text-gray-400">Mass</h3>
            <p className="text-3xl font-bold mt-3">
              {rocket.mass.kg}kg
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6">
            <h3 className="text-gray-400">Cost</h3>
            <p className="text-3xl font-bold mt-3">
              ${rocket.cost_per_launch}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RocketDetails;