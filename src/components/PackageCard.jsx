
import React from "react";

function PackageCard({ packageData, onViewDetails }) {
    return (
        <div className="place-card">

            <div className="place-image">
                <img
                    src={packageData.image}
                    alt={packageData.name}
                />
            </div>

            <div className="place-details">

                <span className="place-category">
                    Holiday Package
                </span>

                <h3>{packageData.name}</h3>

                <div className="place-meta">
                    <span>📍 {packageData.location}</span>
                    <span>📅 {packageData.duration}</span>
                </div>

                <h4>Package Includes:</h4>

                <ul className="package-features">
                    {packageData.features.map((feature, index) => (
                        <li key={index}>✓ {feature}</li>
                    ))}
                </ul>

                <div className="place-bottom">
                    <div>
                        <small>Starting from</small>
                        <h3>
                            ₹{packageData.price.toLocaleString("en-IN")}
                        </h3>
                    </div>

                    <button
                        type="button"
                        onClick={() => alert(
                            `Thank you for choosing ${packageData.name}!`
                        )}
                    >
                        Book Now →
                    </button>
                </div>

                    <button
                        type="button"
                        className="view-details-btn"
                        onClick={() => onViewDetails(packageData)}
                    >
                        View Details
                    </button>

            </div>
        </div>
    );
}

export default PackageCard;
