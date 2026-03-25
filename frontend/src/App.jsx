import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/NavBar";

import Home from "./pages/Home";
import HowToPlay from "./pages/HowToPlay";
import Rules from "./pages/Rules";
import PointsSystem from "./pages/PointSystem";
import Calculator from "./pages/PointCalculator";
import Notes from "./pages/Notes";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/how-to-play" element={<HowToPlay />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/points" element={<PointsSystem />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/notes" element={<Notes />} />
      </Routes>
    </Router>
  );
}

export default App;