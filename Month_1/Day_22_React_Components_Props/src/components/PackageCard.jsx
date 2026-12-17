
function PackageCard({ tourPackage }) {

  return (
    <div className="package-card">

      <h2>{tourPackage.name}</h2>

      <h3>{tourPackage.duration}</h3>

      <h1>₹{tourPackage.price.toLocaleString("en-IN")}</h1>

      <h4>Package Includes:</h4>

      <ul>
        {tourPackage.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <button>Book Now</button>

    </div>
  );
}

export default PackageCard;
