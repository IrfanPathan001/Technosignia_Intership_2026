
import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar">

      <h2>Travel World 🌍</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/destinations">Destinations</Link>

        <Link to="/packages">Packages</Link>

        <Link to="/favorites">❤️ Favorites</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </div>

    </nav>
  );
}

export default Navbar;
