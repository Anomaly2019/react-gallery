import React from "react";

const typeColors = {
  Fire: "#F08030",
  Water: "#6890F0",
  Grass: "#78C850",
  Electric: "#F8D030",
  Normal: "#A8A878"
};

export default function PokemonCard({ name, type }) {
  const bg = typeColors[type] || "#ddd";

  return (
    <div style={{
      background: "#fff",
      borderRadius: 8,
      padding: 12,
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      textAlign: "center"
    }}>
      <div style={{
        height: 110,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: bg,
        color: "#111",
        borderRadius: 6,
        marginBottom: 8
      }}>
        <strong style={{ fontSize: 20 }}>{name[0]}</strong>
      </div>
      <div style={{ fontWeight: 600 }}>{name}</div>
      <div style={{ color: "#555", fontSize: 12 }}>{type}</div>
    </div>
  );
}
