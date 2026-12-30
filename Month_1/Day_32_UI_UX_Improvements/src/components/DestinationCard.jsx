import "../styles/Destinations.css";
function DestinationCard({ destination }) {
  return (
    <div className="card destination-card">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="card-content">
        <h3>{destination.name}</h3>

        <p className="muted">{destination.country}</p>

        <p>{destination.description}</p>

        <h4>₹{destination.price}</h4>

        <button className="btn btn-primary">
          Explore Now
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;
