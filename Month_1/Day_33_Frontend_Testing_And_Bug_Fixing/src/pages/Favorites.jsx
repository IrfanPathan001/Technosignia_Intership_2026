import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useFavorites();

  const favoriteDestinations = destinations.filter((destination) =>
    favorites.includes(destination.id)
  );

  return (
    <div className="container">
      <h1>My Favorite Destinations ❤️</h1>

      {favoriteDestinations.length === 0 ? (
        <p>No favorite destinations found. Add some destinations!</p>
      ) : (
        <div className="destination-grid">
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