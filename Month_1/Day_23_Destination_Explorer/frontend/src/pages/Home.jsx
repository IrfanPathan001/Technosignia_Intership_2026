import { useState } from "react";

import destinations from "../data/destinations.json";

import SearchBar from "../components/SearchBar";
import FilterSection from "../components/FilterSection";
import DestinationCard from "../components/DestinationCard";
import useDestinations from "../hooks/useDestinations";
function Home() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");

  const filteredDestinations = useDestinations(
    destinations,
    search,
    category,
    region,
    budget
  );

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setRegion("All");
    setBudget("All");
  };

  return (
    <main className="home-container">

      <section className="hero-section">
        <h1>Discover Amazing Destinations</h1>

        <p>
          Explore beautiful places across Maharashtra.
          Plan your next adventure with us!
        </p>
      </section>

      <section className="explore-section">

        <h2>Explore Destinations</h2>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterSection
          category={category}
          setCategory={setCategory}
          region={region}
          setRegion={setRegion}
          budget={budget}
          setBudget={setBudget}
        />

        <div className="results-header">

          <p>
            Showing {filteredDestinations.length} destinations
          </p>

          <button
            className="reset-btn"
            onClick={handleReset}
          >
            Reset Filters
          </button>

        </div>

        {filteredDestinations.length > 0 ? (

          <div className="destination-container">

            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}

          </div>

        ) : (

          <div className="no-results">
            <h2>No Destinations Found!</h2>

            <p>
              Try changing your search or filters.
            </p>

            <button onClick={handleReset}>
              Clear All Filters
            </button>
          </div>

        )}

      </section>

    </main>
  );
}

export default Home;