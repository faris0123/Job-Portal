import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

function JobAlert() {
    const [alerts, setAlerts] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [matchedJobs, setMatchedJobs] = useState([]);

    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");

    const userId = localStorage.getItem("user_id");

    useEffect(() => {
        fetchAlerts();
        fetchJobs();
        fetchCategories();
    }, []);

    useEffect(() => {
        filterJobs();
    }, [alerts, jobs]);

    const fetchAlerts = async () => {
        try {
            const response = await api.get("api/jobalert/");

            const userAlerts = response.data.filter(
                (alert) => String(alert.seeker) === String(userId)
            );

            setAlerts(userAlerts);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchJobs = async () => {
        try {
            const response = await api.get("api/job/");
            setJobs(response.data);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get("api/categories/");
            setCategories(response.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("api/jobalert/add/", {
                seeker: userId,
                keyword,
                category,
                location,
            });

            setKeyword("");
            setCategory("");
            setLocation("");

            fetchAlerts();
        } catch (err) {
            console.log(err.response?.data || err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`api/jobalert/${id}/delete/`);

            fetchAlerts();
        } catch (err) {
            console.log(err);
        }
    };

    const filterJobs = () => {
        let matches = [];

        alerts.forEach((alert) => {
            jobs.forEach((job) => {
                const keywordMatch =
                    job.title
                        .toLowerCase()
                        .includes(alert.keyword.toLowerCase()) ||
                    job.description
                        .toLowerCase()
                        .includes(alert.keyword.toLowerCase());

                const categoryMatch =
                    Number(job.category) === Number(alert.category);

                const locationMatch = job.location
                    .toLowerCase()
                    .includes(alert.location.toLowerCase());

                if (keywordMatch && categoryMatch && locationMatch) {
                    if (!matches.find((j) => j.id === job.id)) {
                        matches.push(job);
                    }
                }
            });
        });

        setMatchedJobs(matches);
    };

        return (
        <div className="container py-5">

            <div className="row">

                {/* Create Alert */}
                <div className="col-lg-4 mb-4">
                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body">

                            <h4 className="fw-bold mb-4">
                                Create Job Alert
                            </h4>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Keyword
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="React, Python..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Category
                                    </label>

                                    <select
                                        className="form-select"
                                        value={category}
                                        onChange={(e) =>
                                            setCategory(e.target.value)
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select Category
                                        </option>

                                        {categories.map((cat) => (
                                            <option
                                                key={cat.id}
                                                value={cat.id}
                                            >
                                                {cat.name}
                                            </option>
                                        ))}

                                    </select>

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Kochi"
                                        value={location}
                                        onChange={(e) =>
                                            setLocation(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <button
                                    className="btn btn-primary w-100"
                                >
                                    Create Alert
                                </button>

                            </form>

                        </div>
                    </div>
                </div>

                {/* Alerts & Matches */}

                <div className="col-lg-8">

                    <div className="card shadow-sm border-0 rounded-4">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <h4 className="fw-bold">
                                    Your Job Alerts
                                </h4>

                                <span className="badge bg-primary fs-6">
                                    {alerts.length}
                                </span>

                            </div>

                            {alerts.length === 0 ? (

                                <div className="alert alert-info">
                                    No Job Alerts Created.
                                </div>

                            ) : (

                                alerts.map((alert) => (

                                    <div
                                        key={alert.id}
                                        className="border rounded-4 p-3 mb-3"
                                    >

                                        <div className="d-flex justify-content-between">

                                            <div>

                                                <h5 className="fw-bold">
                                                    {alert.keyword}
                                                </h5>

                                                <p className="mb-1">
                                                    Category ID :
                                                    {alert.category}
                                                </p>

                                                <p className="text-muted">
                                                    {alert.location}
                                                </p>

                                            </div>

                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(alert.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                    <div className="card shadow-sm border-0 rounded-4 mt-4">

                        <div className="card-body">

                            <h4 className="fw-bold mb-4">

                                Matching Jobs

                                <span className="badge bg-success ms-2">
                                    {matchedJobs.length}
                                </span>

                            </h4>

                            {matchedJobs.length === 0 ? (

                                <div className="alert alert-warning">
                                    No Matching Jobs Found.
                                </div>

                            ) : (

                                matchedJobs.map((job) => (

                                    <div
                                        key={job.id}
                                        className="border rounded-4 p-4 mb-3"
                                    >

                                        <div className="d-flex justify-content-between align-items-center">

                                            <div>

                                                <h5 className="fw-bold">
                                                    {job.title}
                                                </h5>

                                                <p className="mb-1">
                                                    {job.company_name}
                                                </p>

                                                <p className="text-muted mb-1">
                                                    {job.location}
                                                </p>

                                                <p className="text-success fw-bold">
                                                    ₹{job.salary_min} - ₹{job.salary_max}
                                                </p>

                                            </div>

                                            <Link
                                                to={`/jobs/${job.id}`}
                                                className="btn btn-primary"
                                            >
                                                View Job
                                            </Link>

                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default JobAlert;