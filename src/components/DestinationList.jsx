
import React from "react";
import DestinationCard from "./DestinationCard";

function DestinationList({ destinations, favorites, toggleFavorite }) {
    return (
        <div className="destination-list">

            {destinations.length > 0 ? (
                destinations.map((place) => {

                    const isFavorite = favorites.includes(Number(place.id));

                    return (
                        <DestinationCard
                            key={place.id}
                            destination={place}
                            isFavorite={isFavorite}
                            onToggleFavorite={toggleFavorite}
                        />
                    );
                })
            ) : (
                <div className="no-results">
                    <h3>No destinations found!</h3>
                    <p>Try searching with another destination.</p>
                </div>
            )}

        </div>
    );
}

export default DestinationList;
