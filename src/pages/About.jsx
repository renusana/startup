
import aboutimg from "../assets/images/aboutimg.png";
import aboutbanner from "../assets/images/aboutbanner.jpg";
import james from "../assets/images/james.jpg";
import sarah from "../assets/images/sarah.jpg";
import michael from "../assets/images/michael.jpg";

function About() {

    const stats = [
        { number: "500+", label: "Happy Clients" },
        { number: "120+", label: "Projects Completed" },
        { number: "10+", label: "Years Experience" },
        { number: "24/7", label: "Support" }
    ];

    const team = [
        { name: "John Doe", role: "CEO & Founder", image: james },
        { name: "Sarah Lee", role: "Product Manager", image: sarah },
        { name: "Michael Smith", role: "Lead Developer", image: michael }
    ];

    return (
        <>

            {/* ================= BANNER SECTION ================= */}
            <div
                className="d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `url(${aboutbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "400px",
                    position: "relative"
                }}
            >
                <div
                    style={{
                        backgroundColor: "rgba(0,0,0,0.6)",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%"
                    }}
                ></div>

                <div style={{ position: "relative", zIndex: 2 }}>
                    <h1 className="fw-bold">About Our Startup</h1>
                    <p className="lead">
                        Building innovative SaaS solutions for growing businesses
                    </p>
                </div>
            </div>


            {/* ================= ABOUT CONTENT ================= */}
            <div className="container py-5">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-4">
                        <img
                            src={aboutimg}
                            className="img-fluid rounded shadow"
                            alt="About"
                        />
                    </div>
                    <div className="col-md-6">
                        <h4 className="fw-bold">Our Mission</h4>
                        <p>
                            Our mission is to empower startups and businesses with modern,
                            reliable and easy-to-use software solutions.
                        </p>

                        <h4 className="fw-bold mt-4">Our Vision</h4>
                        <p>
                            To become a leading SaaS provider trusted by companies worldwide.
                        </p>
                    </div>
                </div>
            </div>


            {/* ================= STATS SECTION (Dynamic) ================= */}
            <div className="bg-secondary-subtle py-5">
                <div className="container">
                    <div className="row text-center">
                        {stats.map((item, index) => (
                            <div className="col-md-3 mb-4" key={index}>
                                <h2 className="fw-bold text-primary">
                                    {item.number}
                                </h2>
                                <p className="text-muted">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


            {/* ================= TEAM SECTION (Dynamic) ================= */}
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Meet Our Team</h2>
                    <p className="text-muted">
                        The people behind our success
                    </p>
                </div>

                <div className="row text-center">
                    {team.map((member, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card shadow h-100">
                                <img
                                    src={member.image}
                                    className="card-img-top"
                                    alt={member.name}
                                />
                                <div className="card-body">
                                    <h5 className="fw-bold">{member.name}</h5>
                                    <p className="text-muted">{member.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
}

export default About;
