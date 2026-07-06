import { Link, NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
    const token = localStorage.getItem("access");
    const decoded = token ? jwtDecode(token) : null;

    const role = decoded?.role;

    const dashboardLink =
        role === "Employer"
            ? "/dashboard/employer"
            : "/dashboard/seeker";

    const logout = () => {
        localStorage.removeItem("access");
        window.location.href = "/login";
    };

    return (
        <div
            className="container-fluid px-3 px-md-4 px-lg-5"
            style={{
                marginTop: "18px",
                marginBottom: "30px",
            }}
        >
            <nav
                className="navbar navbar-expand-lg px-3 px-lg-4 py-3"
                style={{
                    background: "#fff",
                    borderRadius: "20px",
                    border: "1px solid #ececec",
                    boxShadow: "0 10px 30px rgba(0,0,0,.05)",
                }}
            >
                <div className="container-fluid p-0">

                    {/* Logo */}

                    <Link
                        to="/"
                        className="navbar-brand d-flex align-items-center gap-2 gap-lg-3 fw-bold text-dark text-decoration-none"
                    >
                        <div
                            className="d-flex align-items-center justify-content-center"
                            style={{
                                width: 45,
                                height: 45,
                                borderRadius: 14,
                                background:
                                    "linear-gradient(135deg,#4f46e5,#2563eb)",
                                color: "#fff",
                            }}
                        >
                            <i className="bi bi-briefcase-fill fs-5"></i>
                        </div>

                        <span className="fs-4">
                            JobPortal
                        </span>
                    </Link>

                    {/* Mobile Toggle */}

                    <button
                        className="navbar-toggler border-0 shadow-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarContent"
                        aria-controls="navbarContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navbar */}

                    <div
                        className="collapse navbar-collapse mt-4 mt-lg-0"
                        id="navbarContent"
                    >

                        {/* Center Links */}

                        <ul className="navbar-nav mx-auto gap-1 gap-lg-4">

                            <li className="nav-item">

                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `nav-link fw-medium ${
                                            isActive
                                                ? "text-primary"
                                                : "text-dark"
                                        }`
                                    }
                                >
                                    <i className="bi bi-house me-2"></i>

                                    Home
                                </NavLink>

                            </li>

                            <li className="nav-item">

                                <NavLink
                                    to="/jobs"
                                    className={({ isActive }) =>
                                        `nav-link fw-medium ${
                                            isActive
                                                ? "text-primary"
                                                : "text-dark"
                                        }`
                                    }
                                >
                                    <i className="bi bi-briefcase me-2"></i>

                                    Jobs
                                </NavLink>

                            </li>

                            <li className="nav-item">

                                <NavLink
                                    to="/companies"
                                    className={({ isActive }) =>
                                        `nav-link fw-medium ${
                                            isActive
                                                ? "text-primary"
                                                : "text-dark"
                                        }`
                                    }
                                >
                                    <i className="bi bi-buildings me-2"></i>

                                    Companies
                                </NavLink>

                            </li>

                        </ul>
                                                {/* Right Side */}

                        {token ? (

                            <div
                                className="
                                    d-flex
                                    flex-column
                                    flex-lg-row
                                    align-items-stretch
                                    align-items-lg-center
                                    gap-3
                                    mt-4
                                    mt-lg-0
                                "
                            >

                                {/* Dashboard */}

                                <Link
                                    to={dashboardLink}
                                    className="btn btn-outline-primary rounded-3 px-3"
                                >
                                    <i className="bi bi-grid me-2"></i>
                                    Dashboard
                                </Link>

                                {/* Notification */}

                                
                                {/* User */}

                                <div
                                    className="d-flex align-items-center gap-2 justify-content-center"
                                >

                                    <div
                                        style={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: "50%",
                                            background: "#eef2f7",
                                            fontWeight: 700,
                                            color: "#333",
                                        }}
                                        className="d-flex align-items-center justify-content-center"
                                    >
                                        {decoded?.username
                                            ? decoded.username[0].toUpperCase()
                                            : "U"}
                                    </div>

                                    <div className="d-none d-lg-block">

                                        <div
                                            className="fw-semibold"
                                            style={{ fontSize: ".9rem" }}
                                        >
                                            {decoded?.username}
                                        </div>

                                        <small className="text-muted">
                                            {role}
                                        </small>

                                    </div>

                                </div>

                                {/* Logout */}

                                <button
                                    onClick={logout}
                                    className="btn btn-light px-4 w-100 w-lg-auto"
                                    style={{
                                        borderRadius: "14px",
                                        border: "1px solid #e8e8e8",
                                    }}
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>

                            </div>

                        ) : (

                          <div
                                className="
                                    d-flex
                                    flex-column
                                    flex-lg-row
                                    align-items-stretch
                                    align-items-lg-center
                                    gap-3
                                    mt-4
                                    mt-lg-0
                                "
                            >
                                <Link
                                    to="/login"
                                    className="btn btn-outline-primary w-100 w-lg-auto px-4 py-2"
                                    style={{
                                        borderRadius: "14px",
                                        height: "44px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn btn-primary w-100 w-lg-auto px-4 py-2"
                                    style={{
                                        borderRadius: "14px",
                                        height: "44px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    Sign In
                                </Link>
                            </div>

                        )}

                    </div>

                </div>

            </nav>

        </div>

    );
}

export default Navbar;