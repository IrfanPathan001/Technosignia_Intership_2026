import DestinationList from "./components/DestinationList";
import PackageList from "./components/PackageList";

import destinations from "./data/destinations.json";
import packages from "./data/packages.json";

import "./App.css";

function App() {

  return (
    <div>

      <header className="header">
        <h1>🌍 Travel Explorer</h1>
        <p>Discover beautiful destinations around the Maharashtra</p>
      </header>

      <section>
        <h1 className="section-title">
          Popular Destinations
        </h1>

        <DestinationList destinations={destinations} />
      </section>

      <section>
        <h1 className="section-title">
          Our Tour Packages
        </h1>

        <PackageList packages={packages} />
      </section>

      <footer>
        <p>© 2026 Travel Explorer | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;
