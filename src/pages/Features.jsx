// Features page

import featuresbanner from "../assets/images/featuresbanner.webp";

function Features() {
    return (
        <>
            {/* Banner Section */}
            <div
                className="banner d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `url(${featuresbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "500px",
                    position: "relative"
                }}
            >
                {/* Overlay */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "rgba(0,0,0,0.6)"
                    }}
                ></div>

                {/* Banner Content */}
                <div style={{ position: "relative", zIndex: 2 }}>
                    <h1 className="fw-bold">Our Powerful Features</h1>
                    <p>Everything you need to grow your business faster</p>
                </div>
            </div>

            {/* Features Section */}
            <div className="container py-5">
                <h2 className="text-center fw-bold mb-5">Our Features</h2>

                <div className="row text-center">

                    {/* Feature 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card p-4 shadow-sm h-100 border-0">
                            <div className="mb-3">
                                <i className="bi bi-lightning-charge-fill fs-1 text-primary"></i>
                            </div>
                            <h5 className="fw-bold">Fast Performance</h5>
                            <p className="text-muted">
                                Optimized for speed and scalability to handle growth.
                            </p>
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card p-4 shadow-sm h-100 border-0">
                            <div className="mb-3">
                                <i className="bi bi-shield-lock-fill fs-1 text-success"></i>
                            </div>
                            <h5 className="fw-bold">Secure</h5>
                            <p className="text-muted">
                                Enterprise-level security and encrypted data protection.
                            </p>
                        </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card p-4 shadow-sm h-100 border-0">
                            <div className="mb-3">
                                <i className="bi bi-plug-fill fs-1 text-danger"></i>
                            </div>
                            <h5 className="fw-bold">Easy Integration</h5>
                            <p className="text-muted">
                                Connect seamlessly with your favorite tools and apps.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-primary-subtle text-dark py-5 text-center">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <h2 className="fw-bold">10K+</h2>
                            <p>Active Users</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold">500+</h2>
                            <p>Companies</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold">99%</h2>
                            <p>Uptime</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold">24/7</h2>
                            <p>Support</p>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Features;
