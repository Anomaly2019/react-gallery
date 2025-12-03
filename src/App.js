import React, { useState } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/SearchBar";
import "./index.css";

const samplePokemons = [
  { name: "Pikachu", type: "Electric" },
  { name: "Charmander", type: "Fire" },
  { name: "Bulbasaur", type: "Grass" },
  { name: "Squirtle", type: "Water" },
  { name: "Eevee", type: "Normal" }
];

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = samplePokemons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>React Gallery</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "12px",
        marginTop: "16px"
      }}>
        {filtered.map((p, i) => (
          <PokemonCard key={i} name={p.name} type={p.type} />
        ))}
      </div>
    </div>
  );
}
