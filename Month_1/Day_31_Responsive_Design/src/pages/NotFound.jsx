import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page-container not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <Link to="/" className="view-btn">
        Back To Home
      </Link>
    </div>
  );
}

export default NotFound;