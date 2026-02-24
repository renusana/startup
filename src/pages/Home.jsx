// home page

import { useState } from "react";
import homebanner from "../assets/images/homebanner.jpg";
import homechoose from "../assets/images/homechoose.webp";
import sarah from "../assets/images/sarah.jpg";
import james from "../assets/images/james.jpg";
import priya from "../assets/images/priya.jpg";

function Home() {

    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim() !== "") {
            setSubscribed(true);
            setEmail("");
        }
    };

    return (
        <div>

            {/* ================= HERO SECTION ================= */}
            <div className="container-fluid bg-light">
                <div className="container py-5">
                    <div className="row align-items-center">

                        <div className="col-md-6">
                            <h1 className="display-4 fw-bold">
                                Build Your Startup Faster 🚀
                            </h1>
                            <p className="lead mt-3 text-muted">
                                Launch your SaaS product with modern tools and scalable architecture.
                            </p>

                            <div className="mt-4">
                                <a href="#pricing" className="btn btn-primary btn-lg me-3">
                                    Get Started
                                </a>
                                <a href="#about" className="btn btn-outline-dark btn-lg">
                                    Learn More
                                </a>
                            </div>
                        </div>

                        <div className="col-md-6 text-center">
                            <img
                                src={homebanner}
                                alt="Startup Illustration"
                                className="img-fluid rounded-5 shadow-sm"
                                style={{ maxHeight: "400px" }}
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* ================= ABOUT SECTION ================= */}
            <div id="about" className="container py-5">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <img
                            src={homechoose}
                            alt="About"
                            className="img-fluid rounded-4 shadow"
                        />
                    </div>
                    <div className="col-md-6">
                        <h2 className="fw-bold">Why Choose Us?</h2>
                        <p className="text-muted mt-3">
                            We help startups launch faster with clean UI, powerful backend,
                            and scalable cloud solutions.
                        </p>
                        <ul>
                            <li>✔ Modern Tech Stack</li>
                            <li>✔ Scalable Infrastructure</li>
                            <li>✔ 24/7 Support</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* ================= HOW IT WORKS ================= */}
            <div className="bg-light py-5">
                <div className="container text-center">
                    <h2 className="fw-bold mb-4">How It Works</h2>
                    <div className="row">

                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm h-100 bg-success-subtle">
                                <h5>Sign Up</h5>
                                <p>Create your free account in seconds.</p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm h-100 bg-success-subtle">
                                <h5>Customize</h5>
                                <p>Set up your platform with easy tools.</p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm h-100 bg-success-subtle">
                                <h5>Launch</h5>
                                <p>Go live and scale your business.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ================= PRICING SECTION ================= */}
            <div id="pricing" className="container py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Simple Pricing</h2>
                </div>

                <div className="row text-center">

                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100 p-4">
                            <h4>Starter</h4>
                            <h2 className="text-primary">$19/mo</h2>
                            <ul className="list-unstyled mt-3">
                                <li>✔ Basic Features</li>
                                <li>✔ Email Support</li>
                            </ul>
                            <button className="btn btn-outline-primary mt-3">
                                Choose Plan
                            </button>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100 p-4 border-primary">
                            <h4>Pro</h4>
                            <h2 className="text-primary">$49/mo</h2>
                            <ul className="list-unstyled mt-3">
                                <li>✔ All Starter Features</li>
                                <li>✔ Advanced Analytics</li>
                                <li>✔ Priority Support</li>
                            </ul>
                            <button className="btn btn-primary mt-3">
                                Choose Plan
                            </button>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100 p-4">
                            <h4>Enterprise</h4>
                            <h2 className="text-primary">$99/mo</h2>
                            <ul className="list-unstyled mt-3">
                                <li>✔ Full Access</li>
                                <li>✔ Dedicated Support</li>
                            </ul>
                            <button className="btn btn-outline-primary mt-3">
                                Contact Sales
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            {/* ================= TESTIMONIALS ================= */}
            <div className="bg-light py-5">
                <div className="container text-center">
                    <h2 className="fw-bold mb-5">What Our Clients Say</h2>

                    <div className="row">

                        {/* Testimonial 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm border-0 h-100">

                                <img
                                    src={sarah}
                                    alt="Sarah"
                                    className="rounded-circle mx-auto mb-3"
                                    width="90"
                                    height="90"
                                />

                                <p className="text-muted">
                                    "Amazing platform! Helped us scale quickly."
                                </p>

                                <div className="text-warning mb-2">
                                    ★★★★★
                                </div>

                                <h6 className="fw-bold mb-0">Sarah</h6>
                                <small className="text-muted">Founder</small>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm border-0 h-100">

                                <img
                                    src={james}
                                    alt="James"
                                    className="rounded-circle mx-auto mb-3"
                                    width="90"
                                    height="90"
                                />

                                <p className="text-muted">
                                    "Very easy to use and powerful tools."
                                </p>

                                <div className="text-warning mb-2">
                                    ★★★★★
                                </div>

                                <h6 className="fw-bold mb-0">James</h6>
                                <small className="text-muted">CEO</small>
                            </div>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="col-md-4 mb-4">
                            <div className="card p-4 shadow-sm border-0 h-100">

                                <img
                                    src={priya}
                                    alt="Priya"
                                    className="rounded-circle mx-auto mb-3"
                                    width="90"
                                    height="90"
                                />

                                <p className="text-muted">
                                    "Support team is fantastic and responsive."
                                </p>

                                <div className="text-warning mb-2">
                                    ★★★★★
                                </div>

                                <h6 className="fw-bold mb-0">Priya</h6>
                                <small className="text-muted">CTO</small>
                            </div>
                        </div>

                    </div>
                </div>
            </div>


            {/* ================= FAQ SECTION ================= */}
            <div className="container py-5">
                <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
                <div className="accordion" id="faqAccordion">

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
                                Is there a free trial?
                            </button>
                        </h2>
                        <div id="faq1" className="accordion-collapse collapse show">
                            <div className="accordion-body">
                                Yes, we offer a 14-day free trial.
                            </div>
                        </div>
                    </div>

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
                                Can I cancel anytime?
                            </button>
                        </h2>
                        <div id="faq2" className="accordion-collapse collapse">
                            <div className="accordion-body">
                                Yes, you can cancel your subscription anytime.
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* ================= NEWSLETTER ================= */}
            <div className="bg-success-subtle text-white py-5 text-center">
                <div className="container">
                    <h3 className="text-dark">Subscribe to Our Newsletter</h3>

                    {subscribed ? (
                        <p className="text-success mt-3 fs-5">
                            🎉 Thank you for subscribing!
                        </p>
                    ) : (
                        <form onSubmit={handleSubscribe} className="mt-3">
                            <div className="row justify-content-center">
                                <div className="col-md-4">
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="col-md-2">
                                    <button className="btn btn-primary w-100">
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>

        </div>
    );
}

export default Home;
