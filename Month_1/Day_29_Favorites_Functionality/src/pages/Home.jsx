
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <h1>Welcome to Travel World 🌍</h1>

      <p>
        Discover beautiful destinations around the world.
        Plan your next adventure with us!
      </p>

      <Link to="/destinations">
        <button>Explore Destinations</button>
      </Link>

      <Link to="/favorites">
        <button>My Favorites ❤️</button>
      </Link>

    </div>
  );
}

export default Home;
