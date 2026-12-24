

import { useState } from "react";
import packages from "../data/Packages";
import PackageCard from "../components/PackageCard";
import PackageDetails from "../components/PackageDetails";

function Packages() {
  const [maxPrice, setMaxPrice] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedPackage, setSelectedPackage] = useState(null);

  let filteredPackages = [...packages];

  // Price filter
  if (maxPrice !== "all") {
    filteredPackages = filteredPackages.filter(
      (item) => item.price <= Number(maxPrice)
    );
  }

  // Duration filter
  if (duration !== "all") {
    filteredPackages = filteredPackages.filter(
      (item) => item.duration <= Number(duration)
    );
  }

  // Price sorting
  if (sortOrder === "low") {
    filteredPackages.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    filteredPackages.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="packages-page">

      <h1>Explore Our Tour Packages</h1>

      <div className="filters">

        <label>Maximum Price:</label>
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="15000">Under ₹15,000</option>
          <option value="20000">Under ₹20,000</option>
          <option value="30000">Under ₹30,000</option>
        </select>

        <label>Trip Duration:</label>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        >
          <option value="all">All Durations</option>
          <option value="3">Up to 3 Days</option>
          <option value="5">Up to 5 Days</option>
          <option value="7">Up to 7 Days</option>
        </select>

        <label>Sort By Price:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

      </div>

      <div className="packages-container">

        {filteredPackages.length > 0 ? (
          filteredPackages.map((item) => (
            <PackageCard
              key={item.id}
              packageData={item}
              onViewDetails={setSelectedPackage}
            />
          ))
        ) : (
          <p>No packages found. Try changing your filters.</p>
        )}

      </div>

      <PackageDetails
        selectedPackage={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />

    </div>
  );
}

export default Packages;
