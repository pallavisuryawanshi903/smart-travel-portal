
import React, { useState } from "react";
import "../styles/Destinations.css";
import PackageCard from "../components/PackageCard";
import packages from "../data/packages";

function Packages() {

    const [priceFilter, setPriceFilter] = useState("all");
    const [durationFilter, setDurationFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState("default");
    const [selectedPackage, setSelectedPackage] = useState(null);

    // Filter packages
    let filteredPackages = packages.filter((item) => {

        const priceMatch =
            priceFilter === "all" ||
            (priceFilter === "low" && item.price < 30000) ||
            (priceFilter === "medium" && item.price >= 30000 && item.price <= 50000) ||
            (priceFilter === "high" && item.price > 50000);

        const days = parseInt(item.duration);

        const durationMatch =
            durationFilter === "all" ||
            (durationFilter === "short" && days <= 5) ||
            (durationFilter === "medium" && days === 6) ||
            (durationFilter === "long" && days >= 7);

        return priceMatch && durationMatch;
    });

    // Sorting
    if (sortOrder === "low-high") {
        filteredPackages.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
        filteredPackages.sort((a, b) => b.price - a.price);
    }

    return (
        <div className="destinations-page packages-page">

            {/* Hero Section */}
            <section className="packages-hero">
                <div className="packages-hero-content">
                    <span>DISCOVER YOUR NEXT JOURNEY</span>
                    <h1>Explore Our Travel Packages</h1>
                    <p>
                        Choose your perfect holiday package
                        and create unforgettable memories.
                    </p>
                </div>
            </section>

            {/* Packages Section */}
            <section className="destination-content">

                <div className="destination-heading">
                    <p>TRAVEL MORE, WORRY LESS</p>
                    <h2>Popular Travel Packages</h2>
                </div>

                {/* Filters */}
                <div className="package-filters">

                    <select
                        value={priceFilter}
                        onChange={(e) => setPriceFilter(e.target.value)}
                    >
                        <option value="all">All Prices</option>
                        <option value="low">Below ₹30,000</option>
                        <option value="medium">₹30,000 - ₹50,000</option>
                        <option value="high">Above ₹50,000</option>
                    </select>

                    <select
                        value={durationFilter}
                        onChange={(e) => setDurationFilter(e.target.value)}
                    >
                        <option value="all">All Durations</option>
                        <option value="short">Up to 5 Days</option>
                        <option value="medium">6 Days</option>
                        <option value="long">7 Days or More</option>
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="default">Default Sorting</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>

                </div>

                {/* Package Cards */}
                <div className="destination-list">

                    {filteredPackages.length > 0 ? (
                        filteredPackages.map((item) => (
                            <PackageCard
                                key={item.id}
                                packageData={item}
                                onViewDetails={(selectedItem) =>
                                    setSelectedPackage(selectedItem)
                                }
                            />
                        ))
                    ) : (
                        <p className="no-results">
                            No Packages Found! Try changing your filters.
                        </p>
                    )}

                </div>

                {/* Package Details */}
                {selectedPackage && (
                    <div className="package-details-section">

                        <h2>Package Details</h2>

                        <img
                            src={selectedPackage.image}
                            alt={selectedPackage.name}
                        />

                        <h3>{selectedPackage.name}</h3>

                        <p>
                            <strong>Destination:</strong>{" "}
                            {selectedPackage.location}
                        </p>

                        <p>
                            <strong>Duration:</strong>{" "}
                            {selectedPackage.duration}
                        </p>

                        <p>
                            <strong>Price:</strong>{" "}
                            ₹{selectedPackage.price.toLocaleString("en-IN")}
                        </p>

                        <h3>Package Highlights</h3>

                        <ul>
                            {selectedPackage.features.map((feature, index) => (
                                <li key={index}>✓ {feature}</li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            onClick={() => setSelectedPackage(null)}
                        >
                            Close Details ✕
                        </button>

                    </div>
                )}

            </section>
        </div>
    );
}

export default Packages;
