function SearchBar({search, setsearch}){
    return(
        <div className="search-container">
            <input type="text"
            placeholder="search destinations by name or locations"
            value={search}
            onChange={(e) => setsearch(e.target.va)}
            />

            <button onClick={() => setSearch("")}>
             Clear
            </button>
        </div>

    )

}

export default SearchBar;