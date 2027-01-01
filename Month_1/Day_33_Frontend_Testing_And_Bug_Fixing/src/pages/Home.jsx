import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Explore The World With Us</h1>
        <p>Discover beautiful destinations and plan your next adventure.</p>
        <Link to="/destinations" className="primary-btn">
          Explore Destinations
        </Link>
      </section>

      <h2>Featured Destinations</h2>

      <div className="destination-grid">
        {destinations.slice(0, 3).map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;