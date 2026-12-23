import destinations from "../data/destinations.json";
import packages from "../data/packages.json";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="page-container">

            <section className="hero">
                <h1>Welcome to TravelWorld</h1>
                <p>Explore amazing destinations and discover your next adventure.</p>

                <Link to="/destinations" className="explore-btn">
                    Explore Destinations
                </Link>
            </section>

            <section>
                <div className="page-header">
                    <h1>Popular Destinations</h1>
                </div>

                {destinations.length === 0 ? (
                    <p>No destinations available.</p>
                ) : (
                    <div className="destination-grid">
                        {destinations.slice(0, 3).map((destination) => (
                            <DestinationCard
                                key={destination.id}
                                destination={destination}
                            />
                        ))}
                    </div>
                )}

                <Link to="/destinations">View All Destinations →</Link>
            </section>

            <section>
                <div className="page-header">
                    <h1>Featured Packages</h1>
                </div>

                {packages.length === 0 ? (
                    <p>No packages available.</p>
                ) : (
                    <div className="package-grid">
                        {packages.slice(0, 3).map((travelPackage) => (
                            <PackageCard
                                key={travelPackage.id}
                                travelPackage={travelPackage}
                            />
                        ))}
                    </div>
                )}

                <Link to="/packages">View All Packages →</Link>
            </section>

        </div>
    );
}

export default Home;