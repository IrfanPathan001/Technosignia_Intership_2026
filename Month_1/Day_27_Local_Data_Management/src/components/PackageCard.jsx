function PackageCard({ travelPackage }) {
    return (
        <div className="package-card">
            <img
                src={travelPackage.image}
                alt={travelPackage.name}
            />

            <div className="package-content">
                <h2>{travelPackage.name}</h2>

                <p>{travelPackage.description}</p>

                <p>
                    <strong>Destination:</strong>{" "}
                    {travelPackage.destination}
                </p>

                <p>
                    <strong>Duration:</strong>{" "}
                    {travelPackage.duration}
                </p>

                <h3>
                    ₹{travelPackage.price.toLocaleString("en-IN")}
                </h3>
            </div>
        </div>
    );
}

export default PackageCard;