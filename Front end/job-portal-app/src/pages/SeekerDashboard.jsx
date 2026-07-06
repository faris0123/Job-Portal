import { useState, useEffect } from "react";
import api from "../api/axios";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";

function SeekerDashboard() {

    const [applicationCount, setApplicationCount] = useState(0);
    const [savedJobsCount, setSavedJobsCount] = useState(0);

    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);

    const token = localStorage.getItem("access");
    const decoded = token ? jwtDecode(token) : null;
    const seekerId = decoded ? Number(decoded.user_id) : null;

    useEffect(() => {
        api.get("api/dashboard/seeker/")
            .then(response => {
                setApplicationCount(response.data.applications);
                setSavedJobsCount(response.data.savedjobs);
            });
    }, []);

    useEffect(() => {

        if (!seekerId) return;

        api.get("api/application/")
            .then(response => {
                const myApps = response.data.filter(
                    app => app.seeker === seekerId
                );
                setApplications(myApps);
            });

        api.get("api/savedjob/")
            .then(response => {
                const mySaved = response.data.filter(
                    job => job.seeker === seekerId
                );
                setSavedJobs(mySaved);
            });

    }, [seekerId]);

    return (

        <div className="bg-light min-vh-100 py-4">

            <div className="container-fluid px-4 px-lg-5">

                {/* Header */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2 className="fw-bold">
                            Welcome Back 👋
                        </h2>

                        <p className="text-muted mb-0">
                            Here's your job activity.
                        </p>

                    </div>

                    <Link
                        to="/jobs"
                        className="btn btn-primary rounded-3 px-4"
                    >
                        Browse Jobs
                    </Link>

                </div>

                {/* Cards */}

                <div className="row g-4 mb-5">

                    <div className="col-lg-6">

                        <div className="card border-0 shadow-sm rounded-4 h-100">

                            <div className="card-body p-4">

                                <div
                                    className="rounded-3 bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{
                                        width: 60,
                                        height: 60
                                    }}
                                >
                                    <i className="bi bi-file-earmark-text fs-3 text-primary"></i>
                                </div>

                                <h2 className="fw-bold">
                                    {applicationCount}
                                </h2>

                                <p className="text-muted mb-0">
                                    Applications
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-6">

                        <div className="card border-0 shadow-sm rounded-4 h-100">

                            <div className="card-body p-4">

                                <div
                                    className="rounded-3 bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                                    style={{
                                        width: 60,
                                        height: 60
                                    }}
                                >
                                    <i className="bi bi-bookmark-heart fs-3 text-success"></i>
                                </div>

                                <h2 className="fw-bold">
                                    {savedJobsCount}
                                </h2>

                                <p className="text-muted mb-0">
                                    Saved Jobs
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Applications */}

                <div className="card border-0 shadow-sm rounded-4 mb-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between mb-4">

                            <h4 className="fw-bold">
                                Recent Applications
                            </h4>

                        </div>

                        {applications.length === 0 ? (

                            <div className="text-center py-5 text-muted">
                                No applications found.
                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table align-middle">

                                    <thead className="table-light">

                                        <tr>

                                            <th>Job ID</th>

                                            <th>Status</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {applications.map(app => (

                                            <tr key={app.id}>

                                                <td>

                                                    {app.job}

                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            app.status === "Accepted"
                                                                ? "badge bg-success rounded-pill px-3 py-2"
                                                                : app.status === "Rejected"
                                                                    ? "badge bg-danger rounded-pill px-3 py-2"
                                                                    : "badge bg-warning text-dark rounded-pill px-3 py-2"
                                                        }
                                                    >
                                                        {app.status}
                                                    </span>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

                {/* Saved Jobs */}

                <div className="card border-0 shadow-sm rounded-4">

                    <div className="card-body">

                        <h4 className="fw-bold mb-4">

                            Saved Jobs

                        </h4>

                        {savedJobs.length === 0 ? (

                            <div className="text-center py-5 text-muted">
                                No saved jobs.
                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table align-middle">

                                    <thead className="table-light">

                                        <tr>

                                            <th>Job ID</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {savedJobs.map(job => (

                                            <tr key={job.id}>

                                                <td>

                                                    {job.job}

                                                </td>

                                            </tr>

                                        ))}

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

export default SeekerDashboard;