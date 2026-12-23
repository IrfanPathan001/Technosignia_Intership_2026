
import destinations from '../data/destinations';
import { Link } from 'react-router-dom';

function Packages() {
    return (
        <div className="page-container">

            <div className="page-header">
                <h1>Our Travel Packages</h1>
                <p>
                    Choose your perfect holiday package.
                </p>
            </div>

            <div className="package-grid">

                {destinations.map((destination) => (
                    <div className="package-card" key={destination.id}>

                        <img
                            src={destination.image}
                            alt={destination.name}
                        />

                        <div className="package-content">

                            <h2>{destination.name} Package</h2>

                            <p>{destination.description}</p>

                            <p>
                                <strong>Duration:</strong> {destination.duration}
                            </p>

                            <h3>
                                ₹{destination.price.toLocaleString("en-IN")}
                            </h3>

                            <Link
                                to={`/destinations/${destination.id}`}
                                className="details-btn"
                            >
                                View Package
                            </Link>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Packages;
