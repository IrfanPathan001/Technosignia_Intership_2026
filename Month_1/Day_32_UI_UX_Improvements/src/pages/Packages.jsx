import "../styles/Packages.css";

const packages = [
  {
    id: 1,
    name: "Goa Beach Package",
    duration: "3 Days / 2 Nights",
    price: 12000,
    description: "Enjoy beaches, hotels and sightseeing."
  },
  {
    id: 2,
    name: "Paris Holiday Package",
    duration: "5 Days / 4 Nights",
    price: 55000,
    description: "Explore famous places in Paris."
  },
  {
    id: 3,
    name: "Bali Adventure Package",
    duration: "4 Days / 3 Nights",
    price: 35000,
    description: "Enjoy nature and tropical adventures."
  }
];

function Packages() {
  return (
    <section className="container section">
      <h2 className="section-title">
        Our Travel Packages
      </h2>

      <div className="card-grid">
        {packages.map((item) => (
          <div className="card" key={item.id}>
            <div className="card-content">
              <h3>{item.name}</h3>

              <p className="muted">{item.duration}</p>

              <p>{item.description}</p>

              <h3>₹{item.price}</h3>

              <button className="btn btn-primary">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
