
function PackageDetails({ selectedPackage, onClose }) {
  if (!selectedPackage) {
    return null;
  }

  return (
    <div className="package-details">

      <h2>{selectedPackage.name}</h2>

      <p>
        <strong>Destination:</strong> {selectedPackage.destination}
      </p>

      <p>
        <strong>Duration:</strong> {selectedPackage.duration} Days
      </p>

      <p>
        <strong>Price:</strong> ₹{selectedPackage.price}
      </p>

      <h3>Package Highlights</h3>

      <ul>
        {selectedPackage.highlights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button onClick={onClose}>
        Close Details
      </button>

    </div>
  );
}

export default PackageDetails;
