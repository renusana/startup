import pricinghero from "../assets/images/pricinghero.png";

function Pricing() {

    const plans = [
        {
            name: "Basic",
            price: 9,
            features: ["5 Projects", "Basic Support", "Analytics"],
            highlight: false
        },
        {
            name: "Pro",
            price: 29,
            features: ["20 Projects", "Priority Support", "Advanced Analytics"],
            highlight: true
        },
        {
            name: "Enterprise",
            price: 99,
            features: ["Unlimited Projects", "24/7 Support", "Custom Features"],
            highlight: false
        }
    ];

    return (
        <>
            {/* ================= HERO SECTION ================= */}
            <div className="container-fluid py-5 bg-primary-subtle">
                <div className="row align-items-center">

                    {/* Left Image */}
                    <div className="col-md-6 mb-4">
                        <img
                            src={pricinghero}
                            alt="Pricing Hero"
                            className="img-fluid rounded-4"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="col-md-6">
                        <h1 className="fw-bold mb-3">
                            Simple & Transparent Pricing
                        </h1>
                        <p className="text-muted mb-4">
                            Choose the perfect plan for your startup.
                            No hidden fees. Upgrade anytime as your business grows.
                        </p>
                        <button className="btn btn-primary me-3">
                            Get Started
                        </button>
                        <button className="btn btn-outline-dark">
                            Contact Sales
                        </button>
                    </div>

                </div>
            </div>


            {/* ================= PRICING SECTION ================= */}
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Pricing Plans</h2>
                    <p className="text-muted">
                        Flexible pricing for startups of all sizes
                    </p>
                </div>

                <div className="row text-center">
                    {plans.map((plan, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className={`card shadow h-100 ${plan.highlight ? "border-primary" : ""}`}>
                                <div className="card-body">
                                    <h5 className="fw-bold">{plan.name}</h5>
                                    <h3 className="my-3">${plan.price}/mo</h3>

                                    {plan.features.map((feature, i) => (
                                        <p key={i}>✔ {feature}</p>
                                    ))}

                                    <button
                                        className={`btn w-100 ${plan.highlight ? "btn-primary" : "btn-outline-primary"}`}
                                    >
                                        Choose Plan
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ================= FAQ SECTION ================= */}
            <div className="bg-light py-5">
                <div className="container">
                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Frequently Asked Questions</h2>
                    </div>

                    <div className="accordion" id="pricingFAQ">

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
                                    Can I upgrade my plan later?
                                </button>
                            </h2>
                            <div id="faq1" className="accordion-collapse collapse show">
                                <div className="accordion-body">
                                    Yes! You can upgrade or downgrade your plan anytime.
                                </div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
                                    Do you offer refunds?
                                </button>
                            </h2>
                            <div id="faq2" className="accordion-collapse collapse">
                                <div className="accordion-body">
                                    We offer a 14-day money-back guarantee.
                                </div>
                            </div>
                        </div>

                        {/* Question 3 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button
                                    className="accordion-button collapsed"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#faq3"
                                >
                                    Is there a free trial available?
                                </button>
                            </h2>
                            <div id="faq3" className="accordion-collapse collapse">
                                <div className="accordion-body">
                                    Yes, we offer a 7-day free trial on all plans so you can explore
                                    features before committing.
                                </div>
                            </div>
                        </div>

                        {/* Question 4 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button
                                    className="accordion-button collapsed"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#faq4"
                                >
                                    What payment methods do you accept?
                                </button>
                            </h2>
                            <div id="faq4" className="accordion-collapse collapse">
                                <div className="accordion-body">
                                    We accept all major credit cards, debit cards, and secure online
                                    payments.
                                </div>
                            </div>
                        </div>

                        {/* Question 5 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button
                                    className="accordion-button collapsed"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#faq5"
                                >
                                    Can I cancel my subscription anytime?
                                </button>
                            </h2>
                            <div id="faq5" className="accordion-collapse collapse">
                                <div className="accordion-body">
                                    Absolutely! You can cancel your subscription anytime from your
                                    dashboard without any hidden charges.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Pricing;
