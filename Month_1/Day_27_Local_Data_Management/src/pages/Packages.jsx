import { useEffect, useState } from "react";
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";
import EmptyState from "../components/EmptyState";

function Packages() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulating loading for local JSON data
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <h2>Loading packages...</h2>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Travel Packages</h1>
                <p>Choose your perfect travel package.</p>
            </div>

            {packages.length === 0 ? (
                <EmptyState
                    title="No Packages Available"
                    message="Please add packages to the JSON file."
                />
            ) : (
                <div className="package-grid">
                    {packages.map((travelPackage) => (
                        <PackageCard
                            key={travelPackage.id}
                            travelPackage={travelPackage}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Packages;