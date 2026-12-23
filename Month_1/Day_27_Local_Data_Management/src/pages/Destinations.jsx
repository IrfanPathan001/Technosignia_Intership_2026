import { useEffect, useState } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "../components/DestinationCard";
import EmptyState from "../components/EmptyState";

function Destinations() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulating a short loading time for local JSON data
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <h2>Loading destinations...</h2>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Explore Destinations</h1>
                <p>Discover beautiful places around the world.</p>
            </div>

            {destinations.length === 0 ? (
                <EmptyState
                    title="No Destinations Available"
                    message="Please add destinations to the JSON file."
                />
            ) : (
                <div className="destination-grid">
                    {destinations.map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Destinations;