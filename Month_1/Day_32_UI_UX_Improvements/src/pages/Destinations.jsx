import "../styles/Destinations.css";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Destinations() {
  return (
    <section className="container section">
      <h2 className="section-title">
        Explore Destinations
      </h2>

      <div className="card-grid">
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
