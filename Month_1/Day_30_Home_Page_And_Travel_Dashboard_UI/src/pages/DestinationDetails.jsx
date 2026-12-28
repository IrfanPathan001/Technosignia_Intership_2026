
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations";
import { useFavorites } from "../context/FavoritesContext";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  const { toggleFavorite, isFavorite } = useFavorites();

  if (!destination) {
    return (
      <div className="details-page">
        <h2>Destination Not Found!</h2>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  const favorite = isFavorite(destination.id);

  return (
    <div className="details-page">
      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <h1>{destination.name}</h1>
      <h3>📍 {destination.location}</h3>

      <p>{destination.description}</p>

      <h2>Price: ₹{destination.price}</h2>

      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(destination.id)}
      >
        {favorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>

      <br />
      <br />

      <Link to="/destinations">← Back to Destinations</Link>
    </div>
  );
}

export default DestinationDetails;
