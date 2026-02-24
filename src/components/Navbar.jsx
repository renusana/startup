
// Navbar page

import { useState } from "react";
import startlogo from "../assets/images/startlogo.png";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim() !== "") {
            navigate(`/search?q=${search}`);
            setSearch("");
        }
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark"
            style={{ backgroundColor: "#092c60" }}
        >
            <div className="container">

                {/* BRAND LOGO */}
                <NavLink className="navbar-brand" to="/">
                    <img
                        src={startlogo}
                        alt="Logo"
                        width="45"
                        height="45"
                        className="rounded-circle"
                    />
                </NavLink>

                {/* TOGGLER */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* NAV LINKS */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        {/* Home */}
                        <li className="nav-item">
                            <NavLink to="/" className="nav-link text-white fw-semibold">
                                Home
                            </NavLink>
                        </li>

                        {/* Features Dropdown */}
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle text-white fw-semibold"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Features
                            </a>
                            <ul className="dropdown-menu">
                                <li>
                                    <NavLink className="dropdown-item" to="/features/analytics">
                                        Analytics
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className="dropdown-item" to="/features/security">
                                        Security
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className="dropdown-item" to="/features/support">
                                        24/7 Support
                                    </NavLink>
                                </li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <NavLink to="/pricing" className="nav-link text-white fw-semibold">
                                Pricing
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink to="/about" className="nav-link text-white fw-semibold">
                                About
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink to="/blog" className="nav-link text-white fw-semibold">
                                Blog
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink to="/contact" className="nav-link text-white fw-semibold">
                                Contact
                            </NavLink>
                        </li>

                        {/* Search */}
                        <li className="nav-item ms-lg-3">
                            <form className="d-flex" onSubmit={handleSearch}>
                                <input
                                    type="search"
                                    className="form-control form-control-sm me-2"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <button className="btn btn-light btn-sm">
                                    🔍
                                </button>
                            </form>
                        </li>

                        {/* Buttons */}
                        <li className="nav-item ms-lg-3">
                            <NavLink className="btn btn-outline-light" to="/login">
                                Login
                            </NavLink>
                        </li>

                        <li className="nav-item ms-2">
                            <NavLink className="btn btn-light text-dark fw-bold" to="/signup">
                                Signup
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

