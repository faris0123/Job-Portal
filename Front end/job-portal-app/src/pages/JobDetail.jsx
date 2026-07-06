import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function JobDetail() {
    const [jobdetails, setJobdetails] = useState(null);
    const [loading, setLoading] = useState(true);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await api.get(`api/job/${id}/singleview/`);
                console.log("Job Loaded:", response.data);
                setJobdetails(response.data);
            } catch (error) {
                console.error("Error loading job:", error.response?.data || error);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    const handleApply = async () => {
        const token = localStorage.getItem("access");

        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        try {
            const res = await api.post("api/application/add/", {
                job: Number(id),
            });

            console.log(res.data);
            alert("Application submitted successfully!");

        } catch (error) {
            console.error("Apply Error:", error.response);

            if (error.response) {
                alert(
                    error.response.data.message ||
                    error.response.data.detail ||
                    JSON.stringify(error.response.data)
                );
            } else {
                alert("Unable to connect to server.");
            }
        }
    };

    const handSavejob = async () => {
        const token = localStorage.getItem("access");

        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        try {
            const res = await api.post("api/savedjob/add/", {
                job: Number(id),
            });

            console.log(res.data);
            alert("Job saved successfully!");

        } catch (error) {
            console.error("Save Error:", error.response);

            if (error.response) {
                alert(
                    error.response.data.message ||
                    error.response.data.detail ||
                    JSON.stringify(error.response.data)
                );
            } else {
                alert("Unable to connect to server.");
            }
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    if (!jobdetails) {
        return (
            <div className="container py-5 text-center">
                <h3>Job not found.</h3>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100 py-4 py-md-5">
            <div className="container-fluid px-3 px-md-4 px-lg-5">

                <nav className="mb-3 mb-md-4">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item">
                            <Link to="/">Home</Link>
                        </li>

                        <li className="breadcrumb-item">
                            <Link to="/jobs">Jobs</Link>
                        </li>

                        <li
                            className="breadcrumb-item active text-truncate"
                            style={{ maxWidth: "220px" }}
                            title={jobdetails.title}
                        >
                            {jobdetails.title}
                        </li>
                    </ol>
                </nav>

                <div className="card border-0 shadow-sm p-4 mb-4">
                    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center gap-4">

                        <div className="d-flex gap-3 align-items-center">

                            <div
                                className="bg-light border rounded d-flex align-items-center justify-content-center"
                                style={{ width: 70, height: 70 }}
                            >
                                <span className="fw-bold fs-3 text-primary">
                                    {jobdetails.company_name?.charAt(0)}
                                </span>
                            </div>

                            <div>
                                <h3 className="fw-bold mb-1">
                                    {jobdetails.title}
                                </h3>

                                <p className="text-muted mb-2">
                                    {jobdetails.company_name}
                                </p>

                                <div className="d-flex flex-wrap gap-2">

                                    <span className="badge bg-primary">
                                        {jobdetails.location}
                                    </span>

                                    <span className="badge bg-success">
                                        {jobdetails.job_type}
                                    </span>

                                    <span className="badge bg-warning text-dark">
                                        ${jobdetails.salary_min} - $
                                        {jobdetails.salary_max}
                                    </span>

                                </div>

                            </div>

                        </div>

                        <div className="d-flex gap-2">

                            <button
                                className="btn btn-outline-secondary"
                                onClick={handSavejob}
                            >
                                Save Job
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={handleApply}
                            >
                                Apply Now
                            </button>

                        </div>

                    </div>
                </div>

                <div className="row g-4">

                    <div className="col-lg-8">

                        <div className="card border-0 shadow-sm p-4">

                            <h4 className="fw-bold mb-3">
                                Job Description
                            </h4>

                            <p style={{ whiteSpace: "pre-line" }}>
                                {jobdetails.description}
                            </p>

                            <hr />

                            <h4 className="fw-bold mb-3">
                                Requirements
                            </h4>

                            <ul>

                                {jobdetails.requirements
                                    ?.split("\n")
                                    .filter(item => item.trim())
                                    .map((req, index) => (
                                        <li key={index}>{req}</li>
                                    ))}

                            </ul>

                        </div>

                    </div>

                    <div className="col-lg-4">

                        <div className="card border-0 shadow-sm p-4">

                            <h4 className="fw-bold mb-4">
                                Job Overview
                            </h4>

                            <p>
                                <strong>Job Type:</strong>{" "}
                                {jobdetails.job_type}
                            </p>

                            <p>
                                <strong>Experience:</strong>{" "}
                                {jobdetails.experience_level}
                            </p>

                            <p>
                                <strong>Location:</strong>{" "}
                                {jobdetails.location}
                            </p>

                            <p>
                                <strong>Salary:</strong> $
                                {jobdetails.salary_min} - $
                                {jobdetails.salary_max}
                            </p>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default JobDetail;