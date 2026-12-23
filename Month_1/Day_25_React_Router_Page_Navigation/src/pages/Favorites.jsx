
import { useState } from 'react';
import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

function Favorites() {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (destinationId) => {
        setFavorites((previousFavorites) =>
            previousFavorites.includes(destinationId)
                ? previousFavorites.filter((id) => id !== destinationId)
                : [...previousFavorites, destinationId]
        );
    };

    const favoriteDestinations = destinations.filter(
        (destination) => favorites.includes(destination.id)
    );

    return (
        <div className="page-container">

            <div className="page-header">
                <h1>My Favorite Destinations ❤️</h1>
                <p>Save and explore your favorite travel destinations.</p>
            </div>

            <div className="destination-grid">
                {destinations.map((destination) => (
                    <div key={destination.id}>
                        <DestinationCard destination={destination} />

                        <button
                            className="favorite-btn"
                            onClick={() => toggleFavorite(destination.id)}
                        >
                            {favorites.includes(destination.id)
                                ? '❤️ Remove Favorite'
                                : '🤍 Add Favorite'}
                        </button>
                    </div>
                ))}
            </div>

            <section className="favorites-list">
                <h2>Saved Destinations</h2>

                {favoriteDestinations.length === 0 ? (
                    <p>You haven't added any favorites yet.</p>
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
            </section>

        </div>
    );
}

export default Favorites;
