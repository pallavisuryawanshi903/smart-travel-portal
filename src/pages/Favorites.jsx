
import React, { useEffect, useState } from "react";
import destinations from "../data/destinations";
import "../styles/Destinations.css";

function Favorites() {

    const [favorites, setFavorites] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("favorites")) || [];

        // Convert old saved objects into IDs
        return saved
            .map((item) =>
                typeof item === "object" && item !== null
                    ? Number(item.id)
                    : Number(item)
            )
            .filter(Number.isFinite);
    });

    // Save updated favorite IDs
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    // Get complete destination details using saved IDs
    const favoritePlaces = destinations.filter((place) =>
        favorites.includes(Number(place.id))
    );

    const removeFavorite = (id) => {
        setFavorites((previousFavorites) =>
            previousFavorites.filter(
                (favoriteId) => favoriteId !== Number(id)
            )
        );
    };

    return (
        <div className="destinations-page favorites-page">

            <section className="favorites-hero">
                <div className="favorites-hero-content">
                    <span>YOUR TRAVEL WISHLIST</span>

                    <h1>Your Favorite Destinations ❤️</h1>

                    <p>
                        All your dream destinations in one place.
                        Save your favorites and plan your next trip.
                    </p>
                </div>
            </section>

            <section className="destination-content">

                <div className="destination-heading">
                    <p>YOUR TRAVEL WISHLIST</p>
                    <h2>Saved Destinations</h2>
                </div>

                <div className="destination-list">

                    {favoritePlaces.length > 0 ? (

                        favoritePlaces.map((place) => (

                            <div className="place-card" key={place.id}>

                                <div className="place-image">
                                    <img
                                        src={place.image}
                                        alt={place.name}
                                    />

                                    <span className="place-rating">
                                        ⭐ {place.rating}
                                    </span>
                                </div>

                                <div className="place-details">

                                    <span className="place-category">
                                        {place.category}
                                    </span>

                                    <h3>
                                        {place.name}, {place.country}
                                    </h3>

                                    <div className="place-meta">
                                        <span>📅 {place.duration}</span>
                                        <span>📍 {place.country}</span>
                                    </div>

                                    <div className="place-bottom">

                                        <div>
                                            <small>Starting from</small>

                                            <h3>
                                                ₹{place.price.toLocaleString("en-IN")}
                                            </h3>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeFavorite(place.id)}
                                        >
                                            Remove ❤️
                                        </button>

                                    </div>
                                </div>
                            </div>
                        ))

                    ) : (

                        <div className="no-results">
                            <h3>No Favorites Yet! 🤍</h3>
                            <p>
                                Go to Destinations and add your favorite places.
                            </p>
                        </div>

                    )}

                </div>
            </section>
        </div>
    );
}

export default Favorites;
