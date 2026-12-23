
import { Link } from 'react-router-dom';
import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

function Home() {
    const popularDestinations = destinations.slice(0, 3);

    return (
        <div className="home-page">

            <section className="hero">
                <div className="hero-content">
                    <h1>Explore The World With SmartTravel</h1>

                    <p>
                        Discover amazing destinations and plan
                        your perfect holiday with us.
                    </p>

                    <Link to="/destinations" className="hero-btn">
                        Explore Destinations
                    </Link>
                </div>
            </section>

            <section className="popular-section">
                <h2>Popular Destinations</h2>

                <p className="section-description">
                    Discover some of our most loved travel destinations.
                </p>

                <div className="destination-grid">
                    {popularDestinations.map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}
                </div>

                <Link to="/destinations" className="view-all-btn">
                    View All Destinations
                </Link>
            </section>

        </div>
    );
}

export default Home;
