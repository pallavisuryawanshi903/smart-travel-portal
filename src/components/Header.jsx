
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

function Header() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="header">

            <div className="logo">
                🌍 Travel<span>Explore</span>
            </div>

            {/* HAMBURGER BUTTON */}

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {/* NAVIGATION */}

            <nav className={`navbar ${menuOpen ? "open" : ""}`}>

                <Link to="/" onClick={closeMenu}>Home</Link>

                <Link to="/destinations" onClick={closeMenu}>
                    Destinations
                </Link>

                <Link to="/packages" onClick={closeMenu}>
                    Packages
                </Link>

                <Link to="/favorites" onClick={closeMenu}>
                    Favorites
                </Link>

                <Link to="/about" onClick={closeMenu}>
                    About
                </Link>

                <Link to="/contact" onClick={closeMenu}>
                    Contact
                </Link>

            </nav>

        </header>
    );
}

export default Header;
