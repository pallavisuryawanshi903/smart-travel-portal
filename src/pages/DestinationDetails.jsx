
import React from "react";
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations";
import "../styles/DestinationDetails.css";

function DestinationDetails() {

    const { id } = useParams();

    const destination = destinations.find(
        (item) => item.id === Number(id)
    );

    // Handle invalid destination ID
    if (!destination) {
        return (
            <div className="destination-not-found">
                <h1>Destination Not Found!</h1>
                <p>Sorry, this destination does not exist.</p>

                <Link to="/destinations">
                    Back to Destinations
                </Link>
            </div>
        );
    }

    return (
        <div className="destination-details">

            <h1>{destination.name}</h1>

            <img
                src={destination.image}
                alt={destination.name}
            />

            <p><strong>Country:</strong> {destination.country}</p>

            <p><strong>Category:</strong> {destination.category}</p>

            <p><strong>Rating:</strong> ⭐ {destination.rating}</p>

            <p><strong>Duration:</strong> {destination.duration}</p>

            <h2>Description</h2>
            <p>{destination.description}</p>

            <h2>Popular Attractions</h2>

            <ul>
                {(destination.attractions || []).map((place, index) => (
                    <li key={index}>{place}</li>
                ))}
            </ul>

            <h2>Best Time to Visit</h2>
            <p>{destination.bestTime}</p>

            <h2>Estimated Budget</h2>
            <p>{destination.estimatedBudget}</p>

            <h2>Travel Information</h2>
            <p>{destination.travelInfo}</p>

            <Link to="/destinations">
                Back to Destinations
            </Link>

        </div>
    );
}

export default DestinationDetails;
