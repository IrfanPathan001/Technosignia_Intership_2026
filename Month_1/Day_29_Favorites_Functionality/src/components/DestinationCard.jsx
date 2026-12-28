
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

        <h2>{destination.name}</h2>

        <p>{destination.location}</p>

        <p>{destination.description}</p>

        <h3>Price: ₹{destination.price}</h3>

        <button
          className={favorite ? "remove-btn" : "favorite-btn"}
          onClick={() => toggleFavorite(destination.id)}
        >
          {favorite
            ? "❤️ Remove from Favorites"
            : "🤍 Add to Favorites"}
        </button>

      </div>

    </div>
  );
}

export default DestinationCard;
