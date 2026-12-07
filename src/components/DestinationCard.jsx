
import React from "react";
import { Link } from "react-router-dom";
import "../styles/DestinationCard.css";

function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
    return (
        <div className="place-card">

            <div className="place-image">
                <img
                    src={destination.image}
                    alt={destination.name}
                />

                <span className="place-rating">
                    ⭐ {destination.rating}
                </span>

                <button
                    className="favorite-btn"
                    type="button"
                    onClick={() => onToggleFavorite(destination)}
                >
                    {isFavorite ? "❤️" : "🤍"}
                </button>
            </div>

            <div className="place-details">

                <span className="place-category">
                    {destination.category}
                </span>

                <h3>
                    {destination.name}, {destination.country}
                </h3>

                <p>
                    {destination.description ||
                        `Explore the beautiful destination of ${destination.name}.`}
                </p>

                <div className="place-meta">
                    <span>📅 {destination.duration}</span>
                    <span>📍 {destination.country}</span>
                </div>

                <div className="place-bottom">

                    <div>
                        <small>Starting from</small>

                        <h3>
                            ₹{destination.price.toLocaleString("en-IN")}
                        </h3>
                    </div>

                    <Link
                        to={`/destinations/${destination.id}`}
                        className="view-details-btn"
                    >
                        View Details →
                    </Link>

                </div>

            </div>
        </div>
    );
}

export default DestinationCard;
