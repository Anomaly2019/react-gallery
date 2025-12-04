import React from "react";

// Simple search + type filter bar
function SearchBar({
  searchText,
  onSearchTextChange,
  selectedType,
  onTypeChange,
}) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchText}
        onChange={(e) => onSearchTextChange(e.target.value)}
      />

      <select
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value)}
      >
        <option value="all">All types</option>
        <option value="grass">Grass</option>
        <option value="fire">Fire</option>
        <option value="water">Water</option>
        <option value="electric">Electric</option>
        <option value="bug">Bug</option>
        <option value="normal">Normal</option>
        <option value="poison">Poison</option>
        <option value="flying">Flying</option>
        <option value="ground">Ground</option>
        <option value="rock">Rock</option>
        <option value="psychic">Psychic</option>
        <option value="ice">Ice</option>
        <option value="dragon">Dragon</option>
      </select>
    </div>
  );
}

export default SearchBar;
