
import React, { useEffect, useState } from "react";
import destinations from "../data/destinations";
import DestinationList from "../components/DestinationList";
import "../styles/Destinations.css";

function Destinations() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [budget, setBudget] = useState("All");

    // Load favorite IDs from localStorage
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

    // Save favorite IDs in localStorage
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (place) => {
        const placeId = Number(place.id);

        setFavorites((previousFavorites) => {
            if (previousFavorites.includes(placeId)) {
                return previousFavorites.filter((id) => id !== placeId);
            }

            return [...previousFavorites, placeId];
        });
    };

    const filteredDestinations = destinations.filter((place) => {
        const searchText = search.toLowerCase().trim();

        const matchesSearch =
            place.name.toLowerCase().includes(searchText) ||
            place.country.toLowerCase().includes(searchText) ||
            (place.location || "").toLowerCase().includes(searchText);

        const matchesCategory =
            category === "All" || place.category === category;

        const matchesBudget =
            budget === "All" || place.price <= Number(budget);

        return matchesSearch && matchesCategory && matchesBudget;
    });

    return (
        <div className="destinations-page">

            <section className="destination-hero">
                <div className="destination-hero-content">
                    <span>EXPLORE BEAUTIFUL PLACES</span>
                    <h1>Discover Amazing Destinations</h1>
                    <p>
                        Explore breathtaking places and plan your next
                        unforgettable adventure.
                    </p>
                </div>
            </section>

            <section className="destination-content">

                <div className="destination-heading">
                    <p>FIND YOUR NEXT ADVENTURE</p>
                    <h2>Popular Destinations</h2>
                </div>

                <div className="destination-controls">

                    <input
                        type="text"
                        placeholder="🔍 Search destination or country..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Beach">Beach</option>
                        <option value="City">City</option>
                        <option value="Mountain">Mountain</option>
                    </select>

                    <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                    >
                        <option value="All">All Budgets</option>
                        <option value="20000">Under ₹20,000</option>
                        <option value="40000">Under ₹40,000</option>
                        <option value="60000">Under ₹60,000</option>
                    </select>

                </div>

                <p className="result-count">
                    Showing {filteredDestinations.length} destinations
                </p>

                {filteredDestinations.length > 0 ? (
                    <DestinationList
                        destinations={filteredDestinations}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                    />
                ) : (
                    <div className="no-results">
                        <h3>😔 No Destinations Found!</h3>
                        <p>Try another search or change your filters.</p>
                    </div>
                )}

            </section>
        </div>
    );
}

export default Destinations;
