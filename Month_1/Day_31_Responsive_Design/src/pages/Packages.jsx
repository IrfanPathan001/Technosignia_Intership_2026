const packages = [
  {
    id: 1,
    name: "Basic Package",
    price: "₹10,000",
    duration: "3 Days",
    description: "Affordable travel experience."
  },
  {
    id: 2,
    name: "Standard Package",
    price: "₹25,000",
    duration: "5 Days",
    description: "Comfortable hotels and sightseeing."
  },
  {
    id: 3,
    name: "Premium Package",
    price: "₹50,000",
    duration: "7 Days",
    description: "Luxury hotels and premium experiences."
  }
];

function Packages() {
  return (
    <section className="page-container">
      <h1 className="page-title">Our Travel Packages</h1>

      <div className="package-grid">
        {packages.map((item) => (
          <div className="package-card" key={item.id}>
            <h2>{item.name}</h2>

            <h3>{item.price}</h3>

            <p>Duration: {item.duration}</p>

            <p>{item.description}</p>

            <a href="/contact" className="view-btn">
              Book Now
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
