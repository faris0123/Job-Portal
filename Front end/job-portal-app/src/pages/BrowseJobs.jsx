import { useState, useEffect, useMemo } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function BrowseJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");

    const [selectedJobTypes, setSelectedJobTypes] = useState([]);
    const [selectedExperience, setSelectedExperience] = useState([]);

    const [sortOrder, setSortOrder] = useState("Latest");

    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const token = localStorage.getItem("access");
    const decoded = token ? jwtDecode(token) : null;
    const isEmployer = decoded?.role === "Employer";

    const jobTypeOptions = ["part-time", "full-time", "remote", "contract"];
    const experienceOptions = ["entry", "mid", "senior"];

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const response = await api.get("api/job/");
                setJobs(response.data);
                setError(null);
            } catch (err) {
                console.error(err);
                setError("Unable to load jobs.");
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const toggleArrayFilter = (setter, value) => {
        setter((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value)
                : [...prev, value]
        );
    };

    const clearAllFilters = () => {
        setKeyword("");
        setLocation("");
        setSelectedJobTypes([]);
        setSelectedExperience([]);
        setSortOrder("Latest");
    };

    const filteredJobs = useMemo(() => {
        let result = jobs.filter((job) => {
            const title = job.title?.toLowerCase() || "";
            const company = job.company_name?.toLowerCase() || "";
            const city = job.location?.toLowerCase() || "";

            const key = keyword.toLowerCase();
            const place = location.toLowerCase();

            const keywordMatch = title.includes(key) || company.includes(key);
            const locationMatch = city.includes(place);

            const typeMatch =
                selectedJobTypes.length === 0 ||
                selectedJobTypes.includes(job.job_type);

            const experienceMatch =
                selectedExperience.length === 0 ||
                selectedExperience.includes(job.experience_level);

            return keywordMatch && locationMatch && typeMatch && experienceMatch;
        });

        if (sortOrder === "Latest") {
            result.sort((a, b) => b.id - a.id);
        }
        if (sortOrder === "Oldest") {
            result.sort((a, b) => a.id - b.id);
        }

        return result;
    }, [jobs, keyword, location, selectedJobTypes, selectedExperience, sortOrder]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    return (
        <div className="bg-light">

            {/* ================= HERO ================= */}
            <section
                className="py-5"
                style={{ background: "linear-gradient(135deg,#0d6efd,#4f8ef7)" }}
            >
                <div className="container">
                    <div className="text-center text-white">
                        <h1 className="fw-bold display-5">Find Your Dream Job</h1>
                        <p className="lead opacity-75 mt-3">
                            Discover thousands of opportunities from
                            top companies around the world.
                        </p>

                        {isEmployer && (
                            <Link
                                to="/post-job"
                                className="btn btn-light rounded-pill px-4 mt-3"
                            >
                                <i className="bi bi-plus-circle me-2"></i>
                                Post a New Job
                            </Link>
                        )}
                    </div>

                    {/* Search Box */}
                    <div className="card border-0 shadow-lg rounded-4 mt-5">
                        <div className="card-body p-4">
                            <div className="row g-3 align-items-center">
                                <div className="col-lg-5">
                                    <div className="input-group">
                                        <span className="input-group-text bg-white">
                                            <i className="bi bi-search"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control border-start-0"
                                            placeholder="Job title or company"
                                            value={keyword}
                                            onChange={(e) => setKeyword(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="col-lg-5">
                                    <div className="input-group">
                                        <span className="input-group-text bg-white">
                                            <i className="bi bi-geo-alt"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control border-start-0"
                                            placeholder="Location"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="col-lg-2">
                                    <button className="btn btn-primary w-100 rounded-3">
                                        <i className="bi bi-search me-2"></i>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <div className="row g-4">

                        {/* Mobile Filter Button */}
                        <div className="col-12 d-lg-none">
                            <button
                                className="btn btn-primary rounded-3 w-100 d-flex justify-content-between align-items-center"
                                onClick={() => setShowMobileFilters(!showMobileFilters)}
                            >
                                <span>
                                    <i className="bi bi-sliders me-2"></i>
                                    Filters
                                </span>
                                <i
                                    className={`bi ${
                                        showMobileFilters ? "bi-chevron-up" : "bi-chevron-down"
                                    }`}
                                ></i>
                            </button>
                        </div>

                        {/* Sidebar */}
                        <div
                            className={`col-lg-3 ${
                                showMobileFilters ? "d-block" : "d-none d-lg-block"
                            }`}
                        >
                            <div className="card border-0 shadow-sm rounded-4 sticky-top" style={{ top: "20px" }}>
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0">
                                            <i className="bi bi-funnel me-2"></i>
                                            Filters
                                        </h5>
                                        <button
                                            className="btn btn-link text-decoration-none p-0"
                                            onClick={clearAllFilters}
                                        >
                                            Clear
                                        </button>
                                    </div>

                                    {/* Job Type */}
                                    <div className="mb-4">
                                        <h6 className="fw-semibold mb-3">Job Type</h6>
                                        {jobTypeOptions.map((type) => (
                                            <div className="form-check mb-2" key={type}>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={selectedJobTypes.includes(type)}
                                                    onChange={() => toggleArrayFilter(setSelectedJobTypes, type)}
                                                />
                                                <label className="form-check-label">{type}</label>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Experience */}
                                    <div>
                                        <h6 className="fw-semibold mb-3">Experience</h6>
                                        {experienceOptions.map((level) => (
                                            <div className="form-check mb-2" key={level}>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={selectedExperience.includes(level)}
                                                    onChange={() => toggleArrayFilter(setSelectedExperience, level)}
                                                />
                                                <label className="form-check-label">{level}</label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Jobs */}
                        <div className="col-lg-9">

                            {/* Results */}
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
                                <div>
                                    <h4 className="fw-bold mb-1">{filteredJobs.length} Jobs Found</h4>
                                    <p className="text-muted mb-0">Explore the latest opportunities</p>
                                </div>

                                <select
                                    className="form-select mt-3 mt-md-0"
                                    style={{ width: 180 }}
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                >
                                    <option value="Latest">Latest</option>
                                    <option value="Oldest">Oldest</option>
                                </select>
                            </div>

                            {/* Job Cards */}
                            <div className="d-flex flex-column gap-4">
                                {filteredJobs.map((job) => (
                                    <div key={job.id} className="card border-0 shadow-sm rounded-4" style={{ transition: ".3s" }}>
                                        <div className="card-body p-4">
                                            <div className="row align-items-center">
                                                <div className="col-lg-8">
                                                    <div className="d-flex">
                                                        <div
                                                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                                                            style={{ width: 65, height: 65, fontSize: 24, fontWeight: 700 }}
                                                        >
                                                            {job.company_name?.charAt(0)}
                                                        </div>

                                                        <div>
                                                            <Link to={`/jobs/${job.id}`} className="text-decoration-none">
                                                                <h4 className="fw-bold text-dark">{job.title}</h4>
                                                            </Link>

                                                            <h6 className="text-muted">
                                                                <i className="bi bi-building me-2"></i>
                                                                {job.company_name}
                                                            </h6>

                                                            <div className="d-flex flex-wrap gap-2 mt-3">
                                                                <span className="badge bg-light text-dark border">
                                                                    <i className="bi bi-geo-alt me-1"></i>
                                                                    {job.location}
                                                                </span>
                                                                <span className="badge bg-primary-subtle text-primary">
                                                                    <i className="bi bi-briefcase me-1"></i>
                                                                    {job.job_type}
                                                                </span>
                                                                <span className="badge bg-success-subtle text-success">
                                                                    <i className="bi bi-graph-up-arrow me-1"></i>
                                                                    {job.experience_level}
                                                                </span>
                                                                <span className="badge bg-warning-subtle text-dark">
                                                                    <i className="bi bi-cash-stack me-1"></i>
                                                                    ₹{job.salary_min} - ₹{job.salary_max}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 mt-4 mt-lg-0 text-lg-end">
                                                    <Link to={`/jobs/${job.id}`} className="btn btn-primary rounded-pill px-4">
                                                        <i className="bi bi-arrow-right-circle me-2"></i>
                                                        View Details
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Empty State */}
                                {filteredJobs.length === 0 && (
                                    <div className="card border-0 shadow-sm rounded-4">
                                        <div className="card-body text-center py-5">
                                            <i className="bi bi-search display-1 text-primary"></i>
                                            <h3 className="fw-bold mt-4">No Jobs Found</h3>
                                            <p className="text-muted mb-4">
                                                We couldn't find any jobs matching your search.
                                            </p>
                                            <button className="btn btn-primary rounded-pill px-4" onClick={clearAllFilters}>
                                                <i className="bi bi-arrow-clockwise me-2"></i>
                                                Reset Filters
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {filteredJobs.length > 0 && (
                                <nav className="mt-5">
                                    <ul className="pagination justify-content-center">
                                        <li className="page-item disabled">
                                            <a href="#" className="page-link">Previous</a>
                                        </li>
                                        <li className="page-item active">
                                            <a href="#" className="page-link">1</a>
                                        </li>
                                        <li className="page-item">
                                            <a href="#" className="page-link">2</a>
                                        </li>
                                        <li className="page-item">
                                            <a href="#" className="page-link">3</a>
                                        </li>
                                        <li className="page-item">
                                            <a href="#" className="page-link">Next</a>
                                        </li>
                                    </ul>
                                </nav>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Floating Scroll To Top */}
            <button
                className="btn btn-primary rounded-circle shadow position-fixed"
                style={{ width: "50px", height: "50px", bottom: "25px", right: "25px", zIndex: 1000 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                <i className="bi bi-arrow-up"></i>
            </button>
        </div>
    );
}

export default BrowseJobs;