
import DestinationCard from "../components/DestinationCard";
import { useFavorites } from "../context/FavoritesContext";
import destinations from "../data/destinations";

function Favorites() {

  const { favorites } = useFavorites();

  // Get saved destinations
  const favoriteDestinations = destinations.filter(
    (destination) => favorites.includes(destination.id)
  );

  return (
    <div className="favorites-page">

      <h1>My Favorite Destinations ❤️</h1>

      {favoriteDestinations.length === 0 ? (

        <div className="empty-favorites">

          <h2>No Favorites Yet!</h2>

          <p>
            You haven't added any destinations to your favorites.
          </p>

          <p>
            Explore destinations and save your favorites here.
          </p>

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
