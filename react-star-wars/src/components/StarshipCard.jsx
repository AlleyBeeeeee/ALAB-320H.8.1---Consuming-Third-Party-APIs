import React from "react";
// Note: Styles are now in style.css

/**
 * Renders a card for a single Starship with name, model, manufacturer, crew, and cost.
 * * @param {Object} props - Component props.
 * @param {Object} props.starship - The starship object.
 */
const StarshipCard = ({ starship }) => {
  return (
    <div className="starship-card">
      <div className="text-content">
        <h2 className="card-title">{starship.name}</h2>
        <p className="card-detail">
          <span className="card-detail-label">Model:</span> {starship.model}
        </p>
        <p className="card-detail">
          <span className="card-detail-label">Manufacturer:</span>{" "}
          {starship.manufacturer}
        </p>
      </div>
      <div className="card-footer">
        <p>Crew: {starship.crew}</p>
        <p>
          Cost:{" "}
          {starship.cost_in_credits === "unknown"
            ? "N/A"
            : `${starship.cost_in_credits} credits`}
        </p>
      </div>
    </div>
  );
};

export default StarshipCard;
