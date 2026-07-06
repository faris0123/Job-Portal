import { useState, useEffect } from "react";
import api from "../api/axios";

function Companies() {
    const [company, setCompany] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        api.get('api/company/')
            .then(response => setCompany(response.data))
            .catch(error => console.error("Error fetching companies:", error));
    }, []);

    const filteredCompanies = company.filter((c) =>
        c.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="bg-light min-vh-100 py-4 py-md-5">
            <div className="container-fluid px-3 px-md-4 px-lg-5">

                {/* Responsive Header */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 mb-md-5">
                    <div className="text-center text-md-start">
                        <h2 className="fw-bold mb-1">Top Companies</h2>
                        <p className="text-muted mb-0">Discover top companies and explore career opportunities.</p>
                    </div>

                    {/* Responsive Search Input */}
                    <div className="w-100 mx-auto mx-md-0" style={{ maxWidth: "350px" }}>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search companies..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Responsive Grid */}
                <div className="row g-3 g-md-4">
                    {filteredCompanies.map(c => (
                        <div key={c.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <div className="card border-0 shadow-sm p-4 h-100 text-center transition-hover">

                                {/* Logo */}
                                {c.logo ? (
                                    <img
                                        src={c.logo}
                                        alt={c.name}
                                        className="mx-auto mb-3 rounded"
                                        style={{ width: 56, height: 56, objectFit: 'contain' }}
                                    />
                                ) : (
                                    <div className="mx-auto mb-3 bg-primary bg-opacity-10 rounded d-flex align-items-center justify-content-center"
                                        style={{ width: 56, height: 56 }}>
                                        <span className="fw-bold text-primary fs-4">{c.name?.[0]}</span>
                                    </div>
                                )}

                                <h6 className="fw-bold mb-1 text-truncate" title={c.name}>{c.name}</h6>
                                <small className="text-muted d-block mb-2 text-truncate" title={c.industry}>{c.industry}</small>

                                <div className="d-flex justify-content-center gap-3 mt-auto">
                                    <small className="text-muted">
                                        👥 {c.size} employees
                                    </small>
                                </div>

                                {c.website && (
                                    <a
                                        href={c.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-outline-primary btn-sm rounded-pill mt-3 w-100"
                                    >
                                        Visit Website
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Empty State */}
                    {filteredCompanies.length === 0 && (
                        <div className="col-12 text-center text-muted py-5">
                            <p className="fs-5">No companies found.</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Companies;