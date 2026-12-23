// src/pages/DestinationList.jsx
import { destinations } from "../data/Destinations";
import DestinationCard from "../components/DestinationCard";

function DestinationList() {
  return (
    <div className="container">
      <h1>Explore Destinations</h1>
      <div className="grid">
        {destinations.map((place) => (
          <DestinationCard key={place.id} destination={place} />
        ))}
      </div>
    </div>
  );
}

export default DestinationList;