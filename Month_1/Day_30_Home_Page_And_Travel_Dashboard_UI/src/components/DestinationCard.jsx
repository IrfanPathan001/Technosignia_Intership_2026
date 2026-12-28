
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function DestinationCard({ destination }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(destination.id);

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

        <h3>₹{destination.price}</h3>

        <Link to={`/destinations/${destination.id}`}>
          View Details
        </Link>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(destination.id)}
        >
          {favorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;
