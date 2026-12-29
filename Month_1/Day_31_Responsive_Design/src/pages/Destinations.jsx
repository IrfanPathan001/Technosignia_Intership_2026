import DestinationCard from "../components/DestinationCard";
import { destinations } from "../data/destinations";

function Destinations() {
  return (
    <section className="page-container">
      <h1 className="page-title">Explore Destinations</h1>

      <div className="destination-grid">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    </section>
  );
}

export default Destinations;