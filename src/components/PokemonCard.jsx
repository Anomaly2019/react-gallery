import React from "react";

// Small card showing one Pokémon
function PokemonCard({ pokemon, onClick }) {
  return (
    <div className="pokemon-card" onClick={onClick}>
      <img
        src={pokemon.animatedImage || pokemon.image}
        alt={pokemon.name}
        className="pokemon-image"
      />
      <h2 className="pokemon-name">{pokemon.name}</h2>
      <p className="pokemon-type">{pokemon.type}</p>
    </div>
  );
}

export default PokemonCard;
