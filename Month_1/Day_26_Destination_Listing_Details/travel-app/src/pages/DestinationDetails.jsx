// src/pages/DestinationDetails.jsx
import { useParams, Link } from "react-router-dom";
import { destinations } from "../data/Destinations";

function DestinationDetails() {
  const { id } = useParams();
  const destination = destinations.find((item) => item.id === id);

  // Conditional rendering for invalid destination IDs
  if (!destination) {
    return (
      <div className="container not-found">
        <h2>Destination Not Found</h2>
        <p>No destination matches the ID: <strong>{id}</strong></p>
        <Link to="/" className="btn">
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="container details-page">
      <Link to="/" className="back-link">
        &larr; Back to All Destinations
      </Link>

      <img
        src={destination.image}
        alt={destination.name}
        className="details-img"
      />

      <h1>{destination.name}</h1>
      <p className="location">{destination.location}</p>
      <p className="description">{destination.description}</p>

      <div className="info-section">
        <h3>Top Attractions</h3>
        <ul>
          {destination.attractions.map((spot, index) => (
            <li key={index}>{spot}</li>
          ))}
        </ul>
      </div>

      <div className="info-section">
        <h3>Best Time to Visit</h3>
        <p>{destination.bestTime}</p>
      </div>

      <div className="info-section">
        <h3>Estimated Budget</h3>
        <p>{destination.budget}</p>
      </div>

      <div className="info-section">
        <h3>Travel Information</h3>
        <p>{destination.travelInfo}</p>
      </div>
    </div>
  );
}

export default DestinationDetails;