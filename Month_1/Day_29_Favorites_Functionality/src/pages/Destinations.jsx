
import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destinations";

function Destinations() {

  return (
    <div className="destinations-page">

      <h1>Explore Destinations 🌍</h1>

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
