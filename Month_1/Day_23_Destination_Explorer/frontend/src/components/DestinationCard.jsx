
function DestinationCard({ destination }) {
  return (
    <div className="destination-card">

      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="card-content">

        <h3>{destination.name}</h3>

        <p>📍 {destination.location}</p>

        <span className="category">
          {destination.category}
        </span>

        <p>{destination.description}</p>

        <h4>Budget: ₹{destination.price}</h4>

        <button className="explore-btn">
          Explore More
        </button>

      </div>

    </div>
  );
}

export default DestinationCard;