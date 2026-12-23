import "../styles/FilterSection.css";

function FilterSection({
  category,
  setCategory,
  region,
  setRegion,
  budget,
  setBudget
}) {
  return (
    <div className="filter-container">

      <div className="filter-group">
        <label>Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Historical">Historical</option>
          <option value="Beach">Beach</option>
          <option value="Hill Station">Hill Station</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Region</label>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="All">All Regions</option>
          <option value="Satara">Satara</option>
          <option value="Pune">Pune</option>
          <option value="Ratnagiri">Ratnagiri</option>
          <option value="Raigad">Raigad</option>
          <option value="Lonavala">Lonavala</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Maximum Budget</label>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="All">All Budgets</option>
          <option value="1000">Under ₹1000</option>
          <option value="2000">Under ₹2000</option>
          <option value="3000">Under ₹3000</option>
          <option value="5000">Under ₹5000</option>
        </select>
      </div>

    </div>
  );
}

export default FilterSection;