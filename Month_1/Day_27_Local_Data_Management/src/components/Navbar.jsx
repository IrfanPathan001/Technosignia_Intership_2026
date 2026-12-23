import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">TravelWorld</h2>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/destinations">Destinations</NavLink>
                <NavLink to="/packages">Packages</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;