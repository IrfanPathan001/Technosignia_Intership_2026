
function DestinationCard({ destination }) {
    return (
        <div className="destination-card">

            <img
                src={destination.image}
                alt={destination.name}
            />

            <div className="card-content">

                <h2>{destination.name}</h2>

                <p className="location">
                    📍 {destination.location}
                </p>

                <p>{destination.description}</p>

                <p>
                    <strong>Category:</strong> {destination.category}
                </p>

                <p>
                    <strong>Duration:</strong> {destination.duration}
                </p>

                <h3>
                    ₹{destination.price.toLocaleString("en-IN")}
                </h3>

            </div>
        </div>
    );
}

export default DestinationCard;
