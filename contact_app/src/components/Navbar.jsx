import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">

                <h1 className="nav-logo">
                    Contact<span className="highlight">App</span>
                </h1>
                <ul className="nav-links">
                    <li>
                        <Link to="/" className="nav-item"> Home </Link>
                    </li>
                    <li>
                        <Link to="/contactlist" className="nav-item">
                            Contacts
                        </Link>
                    </li>
                    <li>
                        <Link to="/contactform" className="nav-item">
                            Add Contact
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
