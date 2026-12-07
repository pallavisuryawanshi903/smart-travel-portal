
import React from "react";
import "../styles/About.css";

function About() {
    return (
        <div className="about-page">

            <h1>About TravelExplore</h1>

            <p>
                Welcome to TravelExplore!
                We help travelers discover beautiful
                destinations and exciting tour packages.
            </p>

            <section className="about-section">
                <h2>Our Mission</h2>
                <p>
                    Our mission is to make travel planning
                    easy, affordable and enjoyable for everyone.
                </p>
            </section>

            <section className="about-section">
                <h2>Why Choose Us?</h2>
                <ul>
                    <li>Beautiful travel destinations</li>
                    <li>Affordable tour packages</li>
                    <li>Easy travel planning</li>
                    <li>Explore amazing places around the world</li>
                </ul>
            </section>

        </div>
    );
}

export default About;
