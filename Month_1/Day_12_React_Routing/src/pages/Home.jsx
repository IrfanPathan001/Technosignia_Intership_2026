
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Welcome to Irfan Academy</h1>

        <p>
          simple student management website.
        </p>

        <Link to="/students" className="btn">
          View Students
        </Link>
      </div>
    </div>
  );
}

export default Home;
