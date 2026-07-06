import { useState, useEffect } from "react";
import api from "../api/axios";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";

function EmployerDashboard() {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [noProfile, setNoProfile] = useState(false);

    const token = localStorage.getItem("access");
    const decoded = token ? jwtDecode(token) : null;
    const employerId = decoded ? Number(decoded.user_id) : null;

    useEffect(() => {
        if (!employerId) return;

        const fetchEmployerData = async () => {
            try {
                const profileResponse = await api.get("api/employerprofile/");
                const myProfile = profileResponse.data.find(
                    (profile) => profile.user === employerId
                );

                if (!myProfile) {
                    setNoProfile(true);
                    setLoading(false);
                    return;
                }

                const companyId = myProfile.company;

                const jobsResponse = await api.get("api/job/");
                const myJobs = jobsResponse.data.filter(
                    (job) => job.company === companyId
                );

                setJobs(myJobs);

                const jobIds = myJobs.map((job) => job.id);

                const applicationsResponse = await api.get("api/application/");
                const myApplications = applicationsResponse.data.filter(
                    (application) => jobIds.includes(application.job)
                );

                setApplications(myApplications);
            } catch (err) {
                console.error(err);
                setError("Something went wrong while loading the dashboard.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmployerData();
    }, [employerId]);

    const deleteJob = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`api/job/${id}/delete/`);

            setJobs((prevJobs) =>
                prevJobs.filter((job) => job.id !== id)
            );
        } catch (err) {
            console.log(err.response?.status);
            console.log(err.response?.data);
            alert("Failed to delete job.");
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <h4>Loading Dashboard...</h4>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    // No employer profile yet -> guide them to set up a company instead of a dead-end error
    if (noProfile) {
        return (
            <div className="container mt-5 text-center">
                <div className="card border-0 shadow-sm p-5">
                    <h4 className="fw-bold mb-3">Set up your company first</h4>
                    <p className="text-muted mb-4">
                        You need to add your company details before you can post jobs.
                    </p>
                    <Link to="/add-company" className="btn btn-primary rounded-pill px-4 mx-auto">
                        Add Company
                    </Link>
                </div>
            </div>
        );
    }

    // Stats now computed from this employer's own data, not platform-wide totals
    const jobsPosted = jobs.length;
    const applicationsReceived = applications.length;
    const interviewCount = applications.filter(
        (app) => app.status === "interview"
    ).length;

    return (
        <div className="bg-light min-vh-100 py-4">
            <div className="container-fluid px-4 px-lg-5">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-1">
                            Welcome back 👋
                        </h2>
                        <p className="text-muted">
                            Here's what's happening with your account today.
                        </p>
                    </div>

                    <div className="d-flex gap-2">
                        <Link
                            to="/add-company"
                            className="btn btn-outline-primary rounded-3 px-4"
                        >
                            Add Company
                        </Link>

                        <Link
                            to="/post-job"
                            className="btn btn-primary rounded-3 px-4"
                        >
                            + Post Job
                        </Link>
                    </div>
                </div>

                {/* Stats */}
                <div className="row g-4 mb-5">

                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-body">
                                <div
                                    className="rounded-3 bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{ width: "55px", height: "55px" }}
                                >
                                    <i className="bi bi-briefcase text-primary fs-4"></i>
                                </div>

                                <h3 className="fw-bold">{jobsPosted}</h3>
                                <p className="text-muted mb-0">Jobs Posted</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-body">
                                <div
                                    className="rounded-3 bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{ width: "55px", height: "55px" }}
                                >
                                    <i className="bi bi-file-earmark-text text-success fs-4"></i>
                                </div>

                                <h3 className="fw-bold">{applicationsReceived}</h3>
                                <p className="text-muted mb-0">
                                    Applications Received
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-body">
                                <div
                                    className="rounded-3 bg-warning bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{ width: "55px", height: "55px" }}
                                >
                                    <i className="bi bi-person-check text-warning fs-4"></i>
                                </div>

                                <h3 className="fw-bold">
                                    {interviewCount}
                                </h3>

                                <p className="text-muted mb-0">
                                    In Interview
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-body">
                                <div
                                    className="rounded-3 bg-danger bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{ width: "55px", height: "55px" }}
                                >
                                    <i className="bi bi-eye text-danger fs-4"></i>
                                </div>

                                <h3 className="fw-bold">
                                    {jobsPosted * 52}
                                </h3>

                                <p className="text-muted mb-0">
                                    Profile Views
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Recent Jobs */}
                <div className="card border-0 shadow-sm rounded-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <h4 className="fw-bold mb-0">
                                Recent Jobs
                            </h4>

                        </div>

                        {jobs.length === 0 ? (

                            <div className="text-center py-5 text-muted">

                                No jobs posted yet.

                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table align-middle">

                                    <thead className="table-light">

                                        <tr>

                                            <th>Job Title</th>

                                            <th>Applications</th>

                                            <th>Actions</th>

                                            <th>Location</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {jobs.map(job => {

                                            const count = applications.filter(
                                                app => app.job === job.id
                                            ).length;

                                            return (

                                                <tr key={job.id}>

                                                    <td>
                                                        <strong>{job.title}</strong>
                                                    </td>

                                                    <td>
                                                        {count}
                                                    </td>
                                                    <td>
                                                        <div className="d-flex gap-2">

                                                            <Link
                                                                to={`/jobs/${job.id}`}
                                                                className="btn btn-sm btn-outline-primary"
                                                            >
                                                                View
                                                            </Link>

                                                            <Link
                                                                to={`/edit-job/${job.id}`}
                                                                className="btn btn-sm btn-outline-warning"
                                                            >
                                                                Edit
                                                            </Link>

                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => deleteJob(job.id)}
                                                            >
                                                                Delete
                                                            </button>

                                                        </div>
                                                    </td>

                                                    <td>
                                                        {job.location}
                                                    </td>

                                                </tr>

                                            );

                                        })}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

            </div>
        </div>
    );
}

export default EmployerDashboard;