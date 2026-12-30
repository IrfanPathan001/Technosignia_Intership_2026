import "../styles/Home.css";

import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import "../styles/Home.css";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Explore The World With Us</h1>
          <p>
            Discover beautiful destinations and
            make unforgettable memories.
          </p>

          <Link to="/destinations" className="btn btn-primary">
            Explore Destinations
          </Link>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">
          Popular Destinations
        </h2>

        <div className="card-grid">
          {destinations.slice(0, 3).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
