
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Destinations() {
  return (
    <div className="destinations-page">
      <h1>Explore Destinations 🌍</h1>
      <p>Discover amazing places around the world.</p>

      <div className="destination-container">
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
