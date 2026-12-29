
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Packages from "./pages/Packages";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/destinations" element={<Destinations />} />

        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />

        <Route path="/packages" element={<Packages />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        <p>© 2026 TravelWorld. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;