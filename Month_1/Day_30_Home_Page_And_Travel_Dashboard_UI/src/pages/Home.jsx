
import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Home() {
  const featuredDestinations = destinations.slice(0, 3);

  const categories = [
    { id: 1, name: "Beaches", icon: "🏖️", description: "Relax near beautiful beaches" },
    { id: 2, name: "Mountains", icon: "🏔️", description: "Explore amazing mountains" },
    { id: 3, name: "City Tours", icon: "🏙️", description: "Discover beautiful cities" },
    { id: 4, name: "Adventure", icon: "🏕️", description: "Enjoy exciting adventures" }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Explore The World,<br />Create Beautiful Memories!</h1>
          <p>
            Discover amazing destinations, explore exciting travel packages
            and plan your dream vacation.
          </p>
          <Link to="/destinations">
            <button className="hero-btn">Explore Destinations →</button>
          </Link>
        </div>
      </section>

      {/* Dashboard Summary */}
      <section className="dashboard-section">
        <h2>Travel Dashboard</h2>
        <p>Explore your travel opportunities</p>

        <div className="summary-container">
          <div className="summary-card">
            <h2>🌍</h2>
            <h3>{destinations.length}</h3>
            <p>Total Destinations</p>
          </div>

          <div className="summary-card">
            <h2>✈️</h2>
            <h3>{destinations.length}</h3>
            <p>Available Packages</p>
          </div>

          <div className="summary-card">
            <h2>❤️</h2>
            <h3>Favorites</h3>
            <p>Save Your Favorite Places</p>
            <Link to="/favorites">View Favorites</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2>Explore By Category</h2>
        <p>Choose your favorite travel experience</p>

        <div className="categories-container">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <h1>{category.icon}</h1>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <Link to="/destinations">Explore</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-section">
        <h2>Featured Destinations 🌍</h2>
        <p>Discover some of our best travel destinations</p>

        <div className="destination-container">
          {featuredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>

        <Link to="/destinations">
          <button className="section-btn">View All Destinations</button>
        </Link>
      </section>

      {/* Popular Packages */}
      <section className="popular-packages">
        <h2>Popular Travel Packages ✈️</h2>
        <p>Choose your next holiday destination</p>

        <div className="packages-container">
          {featuredDestinations.map((destination) => (
            <div className="package-card" key={destination.id}>
              <img src={destination.image} alt={destination.name} />

              <div className="package-info">
                <h3>{destination.name} Package</h3>
                <p>{destination.description}</p>
                <h3>₹{destination.price}</h3>
                <Link to="/packages">View Package</Link>
              </div>
            </div>
          ))}
        </div>

        <Link to="/packages">
          <button className="section-btn">View All Packages</button>
        </Link>
      </section>

      {/* Promotion */}
      <section className="promotion-section">
        <h2>Ready For Your Next Adventure? 🎒</h2>
        <p>
          Your dream destination is waiting. Start planning your next
          unforgettable journey today!
        </p>
        <Link to="/destinations">
          <button className="promotion-btn">Start Exploring</button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>Travel World 🌍</h2>
        <p>Discover the world and create unforgettable memories.</p>
        <p>© 2026 Travel World. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
