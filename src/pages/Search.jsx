// search page

import { useLocation, Link } from "react-router-dom";

// Import images
import analyticsimg from "../assets/images/analyticsimg.jpg";
import securityimg from "../assets/images/securityimg.jpg";
import supportimg from "../assets/images/supportimg.jpg";

function Search() {
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const keyword = query.get("q")?.toLowerCase() || "";

    const features = [
        {
            name: "Analytics",
            path: "/features/analytics",
            image: analyticsimg
        },
        {
            name: "Security",
            path: "/features/security",
            image: securityimg
        },
        {
            name: "Support",
            path: "/features/support",
            image: supportimg
        },
    ];

    const results = features.filter((item) =>
        item.name.toLowerCase().includes(keyword)
    );

    return (
        <div className="container py-5">
            <h2 className="mb-4 text-center">
                Search Results for "<span className="text-primary">{keyword}</span>"
            </h2>

            {results.length > 0 ? (
                <div className="row">
                    {results.map((item, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card shadow-sm h-100">

                                {/* Image at Top */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="card-img-top"
                                    style={{ height: "200px", objectFit: "cover" }}
                                />

                                <div className="card-body text-center">
                                    <h5 className="card-title">{item.name}</h5>
                                    <Link to={item.path} className="btn btn-primary mt-3">
                                        View Feature
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center mt-5">
                    <p className="text-danger fs-5">No results found.</p>
                </div>
            )}
        </div>
    );
}

export default Search;
