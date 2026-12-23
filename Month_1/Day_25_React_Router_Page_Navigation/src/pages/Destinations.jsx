
import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

function Destinations() {
    return (
        <div className="page-container">

            <div className="page-header">
                <h1>Explore Destinations</h1>
                <p>
                    Find your next adventure and explore beautiful places.
                </p>
            </div>

            <div className="destination-grid">
                {destinations.map((destination) => (
                    <DestinationCard
                        key={destination.id}
                        destination={destination}
                    />
                ))}
            </div>

        </div>
    );
}

export default Destinations;
