import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-info">
        <h3>{destination.name}</h3>

        <p>📍 {destination.location}</p>

        <p>{destination.description}</p>

        <h4>{destination.price}</h4>

        <Link
          to={`/destinations/${destination.id}`}
          className="view-btn"
        >
          Explore Now
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;