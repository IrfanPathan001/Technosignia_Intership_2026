
import { Link } from 'react-router-dom';

function DestinationCard({ destination }) {
    return (
        <div className="destination-card">

            <img
                src={destination.image}
                alt={destination.name}
            />

            <div className="card-content">

                <h3>{destination.name}</h3>

                <p className="location">
                    {destination.location}
                </p>

                <p>{destination.description}</p>

                <div className="card-footer">
                    <div>
                        <h4>₹{destination.price.toLocaleString("en-IN")}</h4>
                        <small>{destination.duration}</small>
                    </div>

                    <Link
                        to={`/destinations/${destination.id}`}
                        className="details-btn"
                    >
                        View Details
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default DestinationCard;
