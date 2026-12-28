
import { Link } from "react-router-dom";
import destinations from "../data/destinations";

function Packages() {
  return (
    <div className="packages-page">
      <h1>Travel Packages ✈️</h1>
      <p>Choose your dream holiday package.</p>

      <div className="packages-container">
        {destinations.map((destination) => (
          <div className="package-card" key={destination.id}>
            <img
              src={destination.image}
              alt={destination.name}
            />

            <div className="package-info">
              <h2>{destination.name} Package</h2>

              <p>📍 {destination.location}</p>

              <p>{destination.description}</p>

              <h3>Price: ₹{destination.price}</h3>

              <Link to={`/destinations/${destination.id}`}>
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;
