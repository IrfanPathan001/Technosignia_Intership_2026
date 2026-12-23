
import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="card">
      <img
        src={destination.image}
        alt={destination.name}
        className="card-img"
      />
      <div className="card-body">
        <h3>{destination.name}</h3>
        <p className="location">{destination.location}</p>
        <p>{destination.shortDesc}</p>
        <Link to={`/destination/${destination.id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;