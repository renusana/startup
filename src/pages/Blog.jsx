import "../App.css";
import blog1 from "../assets/images/blog1.webp";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.png";
import blog5 from "../assets/images/blog5.png";
import blog6 from "../assets/images/blog6.webp";
import blogbanner from "../assets/images/blogbanner.webp";
import { useState } from "react";


function Blog() {
    const [search, setSearch] = useState("");
    const blogs = [
        { title: "How to Launch a Startup in 2026", image: blog1 },
        { title: "Top 10 React UI Design Tips", image: blog2 },
        { title: "Why Bootstrap Still Matters", image: blog3 },
        { title: "Scaling Your SaaS Product", image: blog4 },
        { title: "UI/UX Trends for 2026", image: blog5 },
        { title: "Marketing Strategies for Startups", image: blog6 }
    ];


    return (
        <>
            {/* 🔹 Blog Top Banner */}
            <div
                className="blog-banner container-fluid d-flex align-items-center justify-content-center text-center text-white"
                style={{
                    backgroundImage: `url(${blogbanner})`,
                }}
            >
                <div className="banner-overlay"></div>

                <div className="banner-content">
                    <h1 className="fw-bold display-5">Our Blog</h1>
                    <p className="lead">Insights, tutorials & startup growth strategies</p>
                </div>
            </div>


            <div className="container py-5">
                <div className="row mb-4">
                    <div className="col-md-6 mx-auto">
                        <div className="input-group shadow-sm">
                            <span className="input-group-text bg-white">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search blog..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                </div>

                <div className="row g-4">
                    {blogs
                        .filter((blog) =>
                            blog.title.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((blog, index) => (
                            <div className="col-md-4" key={index}>
                                <div className="card h-100 shadow-sm">
                                    <img src={blog.image} className="card-img-top" alt="Blog" />
                                    <div className="card-body">
                                        <h5 className="card-title">{blog.title}</h5>
                                        <p className="card-text text-muted">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                        </p>
                                        <button className="btn btn-outline-primary btn-sm">
                                            Read More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>

            </div>


        </>
    );
}

export default Blog;
