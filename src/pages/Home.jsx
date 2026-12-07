
import React from "react";
import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import packages from "../data/packages";
import "../styles/Home.css";

function Home() {

    // Read favorite IDs from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const favoriteCount = savedFavorites.length;

    // Featured content from local data
    const featuredDestinations = destinations.slice(0, 3);
    const popularPackages = packages.slice(0, 3);

    // Travel categories
    const categories = [
        {
            name: "Beach",
            icon: "🏖️",
            description: "Relax on beautiful beaches"
        },
        {
            name: "City",
            icon: "🏙️",
            description: "Explore amazing cities"
        },
        {
            name: "Mountain",
            icon: "🏔️",
            description: "Enjoy breathtaking mountains"
        }
    ];

    return (
        <div className="home">

            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-content">

                    <p className="hero-tag">
                        ✈ YOUR JOURNEY STARTS HERE
                    </p>

                    <h1>
                        Explore The World,
                        <span> Create Memories</span>
                    </h1>

                    <p className="hero-description">
                        Discover amazing destinations, explore exciting
                        tour packages and plan your perfect holiday with us.
                    </p>

                    <Link to="/destinations" className="explore-btn">
                        Explore Destinations →
                    </Link>

                </div>
            </section>


            {/* DASHBOARD SUMMARY */}
            <section className="home-summary">

                <div className="summary-heading">
                    <p>YOUR TRAVEL DASHBOARD</p>
                    <h2>Explore Your Travel World</h2>
                </div>

                <div className="summary-grid">

                    <div className="summary-card">
                        <div className="summary-icon">🌍</div>
                        <h3>{destinations.length}</h3>
                        <p>Total Destinations</p>
                        <Link to="/destinations">Explore Now →</Link>
                    </div>

                    <div className="summary-card">
                        <div className="summary-icon">🧳</div>
                        <h3>{packages.length}</h3>
                        <p>Available Packages</p>
                        <Link to="/packages">View Packages →</Link>
                    </div>

                    <div className="summary-card">
                        <div className="summary-icon">❤️</div>
                        <h3>{favoriteCount}</h3>
                        <p>My Favorites</p>
                        <Link to="/favorites">View Favorites →</Link>
                    </div>

                </div>
            </section>


            {/* SEARCH SECTION */}
            <section className="search-section">

                <h2>Where do you want to go?</h2>

                <p>Find your next unforgettable destination.</p>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search your destination..."
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                window.location.href =
                                    `/destinations?search=${encodeURIComponent(e.target.value)}`;
                            }
                        }}
                    />

                    <Link to="/destinations">
                        <button type="button">Explore</button>
                    </Link>

                </div>
            </section>


            {/* FEATURED DESTINATIONS */}
            <section className="destinations" id="destinations">

                <div className="section-heading">

                    <p>DISCOVER NEW PLACES</p>

                    <h2>Featured Destinations</h2>

                    <span>
                        Explore the most beautiful places around the world.
                    </span>

                </div>

                <div className="destination-grid">

                    {featuredDestinations.map((place) => (

                        <div className="destination-card" key={place.id}>

                            <img
                                src={place.image}
                                alt={place.name}
                            />

                            <div className="destination-info">

                                <span className="home-category">
                                    {place.category}
                                </span>

                                <h3>
                                    {place.name}, {place.country}
                                </h3>

                                <p>
                                    {place.description ||
                                        `Explore the beautiful destination of ${place.name}.`}
                                </p>

                                <Link to={`/destinations/${place.id}`}>
                                    Discover More →
                                </Link>

                            </div>
                        </div>

                    ))}

                </div>

                <div className="home-view-all">
                    <Link to="/destinations">
                        View All Destinations →
                    </Link>
                </div>

            </section>


            {/* CATEGORY CARDS */}
            <section className="home-categories">

                <div className="section-heading">

                    <p>CHOOSE YOUR EXPERIENCE</p>

                    <h2>Explore By Category</h2>

                    <span>
                        Find the perfect destination for your travel style.
                    </span>

                </div>

                <div className="category-grid">

                    {categories.map((category) => {

                        const count = destinations.filter(
                            (place) => place.category === category.name
                        ).length;

                        return (
                            <Link
                                to={`/destinations?category=${category.name}`}
                                className="category-card"
                                key={category.name}
                            >

                                <div className="category-icon">
                                    {category.icon}
                                </div>

                                <h3>{category.name}</h3>

                                <p>{category.description}</p>

                                <span>{count} Destinations →</span>

                            </Link>
                        );
                    })}

                </div>
            </section>


            {/* POPULAR PACKAGES */}
            <section className="home-packages">

                <div className="section-heading">

                    <p>PLAN YOUR HOLIDAY</p>

                    <h2>Popular Tour Packages</h2>

                    <span>
                        Choose your dream holiday package and start exploring.
                    </span>

                </div>

                <div className="package-grid">

                    {popularPackages.map((item) => (

                        <div className="home-package-card" key={item.id}>

                            <div className="home-package-image">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                />
                            </div>

                            <div className="home-package-info">

                                <span>✈ Holiday Package</span>

                                <h3>{item.name}</h3>

                                <p>📍 {item.location}</p>

                                <p>📅 {item.duration}</p>

                                <h3 className="home-package-price">
                                    ₹{item.price.toLocaleString("en-IN")}
                                </h3>

                                <Link to="/packages">
                                    View Package →
                                </Link>

                            </div>
                        </div>

                    ))}

                </div>

                <div className="home-view-all">
                    <Link to="/packages">
                        View All Packages →
                    </Link>
                </div>

            </section>


            {/* PROMOTIONAL SECTION */}
            <section className="home-promo">

                <div className="promo-content">

                    <p>🌴 SPECIAL TRAVEL EXPERIENCE</p>

                    <h2>
                        Your Dream Vacation
                        <span> Is Just One Click Away!</span>
                    </h2>

                    <p>
                        Discover amazing destinations and find the perfect
                        holiday package for your next adventure.
                    </p>

                    <Link to="/packages">
                        Explore Packages →
                    </Link>

                </div>

            </section>


            {/* FINAL CALL TO ACTION */}
            <section className="travel-cta">

                <h2>Ready for Your Next Adventure?</h2>

                <p>
                    Make your travel dreams come true with us.
                </p>

                <Link to="/contact">
                    Plan Your Trip →
                </Link>

            </section>

        </div>
    );
}

export default Home;
