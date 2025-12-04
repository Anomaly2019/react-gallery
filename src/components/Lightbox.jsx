import React from "react";

// Simple modal overlay to show details
function Lightbox({ pokemon, onClose }) {
  if (!pokemon) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="lightbox-close" onClick={onClose}>
          ×
        </button>
        <img
          src={pokemon.animatedImage || pokemon.image}
          alt={pokemon.name}
          className="lightbox-image"
        />
        <h2 className="lightbox-name">{pokemon.name}</h2>
        <p className="lightbox-type">Type: {pokemon.type}</p>
        <p className="lightbox-hp">HP: {pokemon.hp}</p>
      </div>
    </div>
  );
}

export default Lightbox;
