
import destinations from "../data/destinations";

function Packages() {

  return (
    <div className="packages-page">

      <h1>Our Travel Packages ✈️</h1>

      <div className="destination-container">

        {destinations.map((destination) => (

          <div className="destination-card" key={destination.id}>

            <img
              src={destination.image}
              alt={destination.name}
            />

            <div className="destination-info">

              <h2>{destination.name} Package</h2>

              <p>{destination.description}</p>

              <h3>₹{destination.price}</h3>

              <p>Package includes travel and sightseeing.</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Packages;
