import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Explore The World With Us</h1>
          <p>
            Discover amazing destinations and create
            unforgettable travel memories.
          </p>

          <Link to="/destinations" className="hero-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      <section className="page-container">
        <h2 className="page-title">Popular Destinations</h2>

        <div className="destination-grid">
          {destinations.slice(0, 3).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>

        <div className="center-btn">
          <Link to="/destinations" className="view-btn">
            View All Destinations
          </Link>
        </div>
      </section>

      <section className="stats">
        <div>
          <h2>{destinations.length}+</h2>
          <p>Destinations</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Happy Travelers</p>
        </div>

        <div>
          <h2>50+</h2>
          <p>Travel Packages</p>
        </div>
      </section>
    </>
  );
}

export default Home;