
import { useParams, Link } from 'react-router-dom';
import destinations from '../data/destinations';

function DestinationDetails() {
    const { destinationId } = useParams();

    const destination = destinations.find(
        (item) => item.id === Number(destinationId)
    );

    if (!destination) {
        return (
            <div className="page-container">
                <h2>Destination Not Found!</h2>
                <Link to="/destinations">
                    Back to Destinations
                </Link>
            </div>
        );
    }

    return (
        <div className="details-page">

            <div className="details-image">
                <img
                    src={destination.image}
                    alt={destination.name}
                />
            </div>

            <div className="details-content">

                <h1>{destination.name}</h1>

                <p className="location">
                    {destination.location}
                </p>

                <p>{destination.description}</p>

                <h3>Category: {destination.category}</h3>

                <h3>Duration: {destination.duration}</h3>

                <h2>
                    Price: ₹{destination.price.toLocaleString("en-IN")}
                </h2>

                <Link to="/contact" className="details-btn">
                    Contact Us
                </Link>

                <br /><br />

                <Link to="/destinations">
                    Back to Destinations
                </Link>

            </div>

        </div>
    );
}

export default DestinationDetails;
