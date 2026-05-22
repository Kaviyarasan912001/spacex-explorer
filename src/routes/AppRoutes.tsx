import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Rockets from "../pages/Rockets";
import RocketDetails from "../pages/RocketDetails";
import Launches from "../pages/Launches";
import History from "../pages/History";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rockets" element={<Rockets />} />
        <Route path="/rockets/:id" element={<RocketDetails />} />
        <Route path="/launches" element={<Launches />} />
        <Route path="/history" element={<History />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;