const packages = [
  {
    id: 1,
    name: "Goa Beach Package",
    duration: "3 Days",
    price: 12000
  },
  {
    id: 2,
    name: "Manali Adventure",
    duration: "5 Days",
    price: 15000
  },
  {
    id: 3,
    name: "Kerala Nature Tour",
    duration: "4 Days",
    price: 18000
  }
];

function Packages() {
  return (
    <div className="container">
      <h1>Travel Packages</h1>

      <div className="destination-grid">
        {packages.map((item) => (
          <div className="destination-card package-card" key={item.id}>
            <div className="card-content">
              <h2>{item.name}</h2>
              <p>Duration: {item.duration}</p>
              <h3>₹{item.price}</h3>
              <button>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;