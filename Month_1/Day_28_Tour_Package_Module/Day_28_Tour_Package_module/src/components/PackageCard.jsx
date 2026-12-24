
function PackageCard({ packageData, onViewDetails }) {
  return (
    <div className="package-card">

      <h2>{packageData.name}</h2>

      <p>
        <strong>Destination:</strong> {packageData.destination}
      </p>

      <p>
        <strong>Duration:</strong> {packageData.duration} Days
      </p>

      <p>
        <strong>Price:</strong> ₹{packageData.price}
      </p>

      <h3>Highlights:</h3>

      <ul>
        {packageData.highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>

      <button onClick={() => onViewDetails(packageData)}>
        View Details
      </button>

    </div>
  );
}

export default PackageCard;
