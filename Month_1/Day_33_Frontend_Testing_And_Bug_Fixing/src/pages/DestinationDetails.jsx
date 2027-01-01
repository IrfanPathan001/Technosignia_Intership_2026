import { useParams, Link } from "react-router-dom";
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
      <div className="container">
        <h1>Destination Not Found!</h1>
        <p>The destination you are looking for does not exist.</p>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  return (
    <div className="container details">
      <img src={destination.image} alt={destination.name} />

      <h1>{destination.name}</h1>
      <p>{destination.description}</p>
      <p>Country: {destination.country}</p>
      <p>Category: {destination.category}</p>
      <h3>Price: ₹{destination.price}</h3>

      <button onClick={() => toggleFavorite(destination.id)}>
        {isFavorite(destination.id)
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>

      <Link to="/destinations">Back</Link>
    </div>
  );
}

export default DestinationDetails;