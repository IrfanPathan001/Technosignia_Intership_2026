import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function DestinationCard({ destination }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="destination-card">
      <img src={destination.image} alt={destination.name} />

      <div className="card-content">
        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <p><strong>Category:</strong> {destination.category}</p>

        <p><strong>Price:</strong> ₹{destination.price}</p>

        <div className="card-actions">
          <Link to={`/destinations/${destination.id}`}>
            View Details
          </Link>

          <button
            onClick={() => toggleFavorite(destination.id)}
            className="favorite-btn"
          >
            {isFavorite(destination.id) ? "❤️ Remove" : "🤍 Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DestinationCard;