import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "../images/img1.webp";

function Home() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        navigate(
            `/jobs?search=${encodeURIComponent(search)}&location=${encodeURIComponent(location)}`
        );
    };

    return (
        <>
            {/* Hero Section */}

            <section className="bg-light py-5 overflow-hidden">

                <div className="container-fluid px-3 px-md-4 px-lg-5">

                    <div className="row align-items-center gy-5">

                        {/* Left */}

                        <div className="col-12 col-lg-6 text-center text-lg-start">

                            <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                                🚀 #1 Job Portal Platform
                            </span>

                            <h1
                                className="fw-bold mb-4"
                                style={{
                                    fontSize: "clamp(2.3rem,5vw,4.3rem)",
                                    lineHeight: 1.15,
                                }}
                            >
                                Find The Job That Fits{" "}
                                <span className="text-primary">
                                    Your Life
                                </span>
                            </h1>

                            <p
                                className="text-muted mb-4"
                                style={{
                                    fontSize: "1.1rem",
                                    maxWidth: "620px",
                                }}
                            >
                                Millions of people are searching for jobs,
                                salary information and company reviews.
                                Discover your next opportunity today.
                            </p>

                            {/* Search */}

                            <form
                                onSubmit={handleSearch}
                                className="bg-white rounded-4 shadow-sm p-3"
                            >

                                <div className="row g-3">

                                    <div className="col-12 col-md-5">

                                        <input
                                            type="text"
                                            className="form-control form-control-lg border-0 bg-light"
                                            placeholder="Job title..."
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                        />

                                    </div>

                                    <div className="col-12 col-md-4">

                                        <input
                                            type="text"
                                            className="form-control form-control-lg border-0 bg-light"
                                            placeholder="Location"
                                            value={location}
                                            onChange={(e) =>
                                                setLocation(e.target.value)
                                            }
                                        />

                                    </div>

                                    <div className="col-12 col-md-3 d-grid">

                                        <button
                                            className="btn btn-primary btn-lg"
                                            type="submit"
                                        >
                                            Search
                                        </button>

                                    </div>

                                </div>

                            </form>

                            {/* Popular */}

                            <div className="mt-4 d-flex flex-wrap justify-content-center justify-content-lg-start align-items-center gap-2">

                                <small className="text-muted">
                                    Popular:
                                </small>

                                {[
                                    "Web Developer",
                                    "Designer",
                                    "Marketing",
                                    "Software",
                                ].map((tag) => (

                                    <button
                                        key={tag}
                                        className="btn btn-sm btn-light border rounded-pill"
                                    >
                                        {tag}
                                    </button>

                                ))}

                            </div>

                        </div>

                        {/* Right */}

                        <div className="col-12 col-lg-6">

                            <div className="position-relative text-center">

                                <img
                                    src={heroImage}
                                    alt="Hero"
                                    className="img-fluid"
                                    style={{
                                        maxHeight: "600px",
                                        width: "100%",
                                        objectFit: "contain",
                                    }}
                                />

                                {/* Badge */}

                                <div
                                    className="position-absolute shadow rounded-circle bg-primary text-white d-flex flex-column justify-content-center align-items-center"
                                    style={{
                                        width: "95px",
                                        height: "95px",
                                        top: "5%",
                                        right: "8%",
                                    }}
                                >

                                    <h4 className="fw-bold mb-0">
                                        24k+
                                    </h4>

                                    <small
                                        style={{
                                            fontSize: ".72rem",
                                        }}
                                    >
                                        Jobs
                                    </small>

                                </div>

                                

                            </div>

                        </div>

                    </div>

                </div>

            </section>

                        {/* Categories */}

            <section className="py-5 bg-white">

                <div className="container-fluid px-3 px-md-4 px-lg-5">

                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5">

                        <div className="mb-3 mb-md-0">

                            <h2 className="fw-bold mb-2">
                                Popular Categories
                            </h2>

                            <p className="text-muted mb-0">
                                Explore by category and find your perfect career opportunity.
                            </p>

                        </div>

                        <Link
                            to="/jobs"
                            className="btn btn-outline-primary rounded-pill px-4"
                        >
                            View All
                        </Link>

                    </div>

                    <div className="row g-4">

                        {[
                            {
                                name: "Development",
                                jobs: "24,456 Jobs",
                                icon: "bi-code-slash",
                            },
                            {
                                name: "UI / UX Design",
                                jobs: "12,466 Jobs",
                                icon: "bi-palette",
                            },
                            {
                                name: "Marketing",
                                jobs: "8,456 Jobs",
                                icon: "bi-megaphone",
                            },
                            {
                                name: "Sales",
                                jobs: "6,456 Jobs",
                                icon: "bi-graph-up-arrow",
                            },
                            {
                                name: "Customer Support",
                                jobs: "4,456 Jobs",
                                icon: "bi-headset",
                            },
                            {
                                name: "Business",
                                jobs: "3,456 Jobs",
                                icon: "bi-briefcase",
                            },
                        ].map((cat) => (

                            <div
                                key={cat.name}
                                className="col-6 col-md-4 col-lg-2"
                            >

                                <div
                                    className="card border-0 h-100 text-center p-4"
                                    style={{
                                        borderRadius: "20px",
                                        transition: "all .3s ease",
                                        cursor: "pointer",
                                        boxShadow: "0 8px 24px rgba(0,0,0,.06)",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-8px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 18px 40px rgba(37,99,235,.15)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow =
                                            "0 8px 24px rgba(0,0,0,.06)";
                                    }}
                                >

                                    <div
                                        className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "70px",
                                            height: "70px",
                                            borderRadius: "18px",
                                            background: "#EEF4FF",
                                        }}
                                    >
                                        <i
                                            className={`${cat.icon} text-primary`}
                                            style={{
                                                fontSize: "2rem",
                                            }}
                                        ></i>
                                    </div>

                                    <h6 className="fw-bold mb-2">
                                        {cat.name}
                                    </h6>

                                    <small className="text-muted">
                                        {cat.jobs}
                                    </small>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </>
    );
}

export default Home;