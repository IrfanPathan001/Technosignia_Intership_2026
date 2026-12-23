
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">

            {/* Website Logo */}
            <Link to="/" className="logo">
                🌍 SmartTravel
            </Link>

            {/* Navigation Links */}
            <div className="nav-links">

                <NavLink to="/">Home</NavLink>

                <NavLink to="/destinations">
                    Destinations
                </NavLink>

                <NavLink to="/packages">
                    Packages
                </NavLink>

                <NavLink to="/favorites">
                    Favorites ❤️
                </NavLink>

                <NavLink to="/about">
                    About
                </NavLink>

                <NavLink to="/contact">
                    Contact
                </NavLink>

            </div>

        </nav>
    );
}

export default Navbar;
