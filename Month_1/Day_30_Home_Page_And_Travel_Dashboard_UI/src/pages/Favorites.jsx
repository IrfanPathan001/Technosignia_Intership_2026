
import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useFavorites();

  const favoriteDestinations = destinations.filter((destination) =>
    favorites.includes(destination.id)
  );

  return (
    <div className="favorites-page">
      <h1>My Favorite Destinations ❤️</h1>
      <p>Your saved travel destinations.</p>

      {favoriteDestinations.length === 0 ? (
        <div className="empty-favorites">
          <h2>No Favorites Yet!</h2>
          <p>Add your favorite destinations to see them here.</p>
          <Link to="/destinations">Explore Destinations</Link>
        </div>
      ) : (
        <div className="destination-container">
          {favoriteDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
