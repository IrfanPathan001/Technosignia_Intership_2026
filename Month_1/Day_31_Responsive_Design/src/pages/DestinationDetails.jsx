import { useParams, Link } from "react-router-dom";
import { destinations } from "../data/destinations";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return <h2 className="page-title">Destination Not Found</h2>;
  }

  return (
    <section className="page-container details-container">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <h1>{destination.name}</h1>

      <h3>📍 {destination.location}</h3>

      <p>{destination.description}</p>

      <h2>{destination.price}</h2>

      <Link to="/contact" className="view-btn">
        Book Your Trip
      </Link>
    </section>
  );
}

export default DestinationDetails;