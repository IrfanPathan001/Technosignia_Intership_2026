
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function DestinationDetails() {

  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return <h2>Destination Not Found!</h2>;
  }

  return (
    <div className="details-page">

      <h1>Destination Details</h1>

      <DestinationCard destination={destination} />

      <Link to="/destinations">
        Back to Destinations
      </Link>

    </div>
  );
}

export default DestinationDetails;
