import { Link } from "react-router-dom";
import startlogo from "../assets/images/startlogo.png";

function Footer() {
    return (
        <footer className="text-light pt-5 pb-3 mt-5 bg-dark">
            <div className="container">
                <div className="row">

                    {/* Company + Logo */}
                    <div className="col-md-4 mb-4">
                        <div className="d-flex align-items-center mb-3">
                            <img
                                src={startlogo}
                                alt="Logo"
                                width="50"
                                height="50"
                                className="rounded-circle me-3"
                            />
                            <h5 className="fw-bold mb-0">Startup</h5>
                        </div>

                        <p>
                            We build modern SaaS solutions to help businesses grow faster
                            and smarter.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h6 className="fw-bold mb-3 text-primary">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/" className="text-light text-decoration-none footer-link">
                                    Home
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/features" className="text-light text-decoration-none footer-link">
                                    Features
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/pricing" className="text-light text-decoration-none footer-link">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-light text-decoration-none footer-link">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-md-4 mb-4">
                        <h6 className="fw-bold mb-3 text-primary">Follow Us</h6>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-light fs-5 footer-link">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="text-light fs-5 footer-link">
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" className="text-light fs-5 footer-link">
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>

                </div>

                <hr className="border-secondary" />

                <p className="text-center mb-0">
                    © 2026 Startup. All Rights Reserved.
                </p>
            </div>

            {/* Hover Effect */}
            <style>
                {`
          .footer-link:hover {
            color: #0d6efd !important;
            transition: 0.3s;
          }
        `}
            </style>
        </footer>
    );
}

export default Footer;
