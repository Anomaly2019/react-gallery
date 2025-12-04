import React, { useEffect, useState } from "react";
import "./index.css";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import Lightbox from "./components/Lightbox";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [activePokemon, setActivePokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all generation 1 Pokémon (ids 1 to 151)
  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError("");

      const ids = Array.from({ length: 151 }, (_, i) => i + 1);

      const detailedList = await Promise.all(
        ids.map(async (id) => {
          const detailsResponse = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${id}`
          );
          const details = await detailsResponse.json();

          const animated =
            details.sprites.versions["generation-v"]["black-white"].animated
              .front_default || details.sprites.front_default;

          return {
            id: details.id,
            name: details.name,
            type: details.types[0].type.name,
            image: details.sprites.front_default,
            animatedImage: animated,
            hp: details.stats[0].base_stat,
          };
        })
      );

      setPokemonList(detailedList);
    } catch (err) {
      console.error(err);
      setError("Failed to load Pokémon. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Filter by name and type
  const filteredPokemon = pokemonList.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesType =
      selectedType === "all" ||
      p.type.toLowerCase() === selectedType.toLowerCase();
    return matchesName && matchesType;
  });

  const handleCardClick = (pokemon) => {
    setActivePokemon(pokemon);
  };

  const closeLightbox = () => {
    setActivePokemon(null);
  };

  return (
    <div className="app">
      <div className="pokedex">
        <div className="pokedex-top">
          <div className="pokedex-main-light" />
          <div className="pokedex-small-lights">
            <div className="pokedex-small-light red" />
            <div className="pokedex-small-light yellow" />
            <div className="pokedex-small-light green" />
          </div>
        </div>

        <div className="pokedex-bar" />

        <div className="pokedex-body">
          <h1 className="title">React Pokémon Gallery (Gen 1)</h1>

          <SearchBar
            searchText={searchText}
            onSearchTextChange={setSearchText}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
          />

          {loading && <p>Loading Pokémon...</p>}
          {error && <p className="error">{error}</p>}

          <div className="gallery">
            {filteredPokemon.map((p) => (
              <PokemonCard
                key={p.id}
                pokemon={p}
                onClick={() => handleCardClick(p)}
              />
            ))}
          </div>

          <Lightbox pokemon={activePokemon} onClose={closeLightbox} />
        </div>
      </div>
    </div>
  );
}

export default App;
