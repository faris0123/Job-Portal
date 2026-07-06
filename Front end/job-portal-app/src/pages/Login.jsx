import { useState } from "react"
import api from '../api/axios'
import { useNavigate, Link } from "react-router-dom"
import { jwtDecode } from "jwt-decode"

function Login() {
    const navigate = useNavigate()
    const [Username, setUsername] = useState('')
    const [Password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handlesubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await api.post('api/token/', {
                username: Username,
                password: Password
            })
            
            const decoded = jwtDecode(response.data.access)
            
            localStorage.setItem('access', response.data.access)
            localStorage.setItem("user_id", decoded.user_id)
            if (decoded.role === 'Employer') {
                window.location.href = '/dashboard/employer'
            } else {
                window.location.href = '/dashboard/seeker'
            }
            
        } catch (error) {
            setError('Invalid username or password')
        }
    }

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-5">
            <div className="container-fluid px-4 px-lg-5">
                <div className="row justify-content-center">
                    <div className="col-md-9 col-lg-7 col-xl-6">
                        <div className="card border-0 shadow-sm overflow-hidden">
                            <div className="row g-0">

                                {/* Left panel */}
                                <div className="col-md-5 bg-primary text-white p-4 d-flex flex-column justify-content-between">
                                    <div>
                                        {/* Logo */}
                                        <div className="d-flex align-items-center gap-2 mb-4">
                                            <svg width="24" height="24" viewBox="0 0 28 28">
                                                <polygon points="14,2 26,24 2,24" fill="white" />
                                            </svg>
                                            <span className="fw-bold fs-5">JobPortal</span>
                                        </div>
                                        <h5 className="fw-bold">Find Your Dream Job</h5>
                                        <p className="small opacity-75 mt-2">
                                            Explore thousands of job opportunities and take the next step in your career.
                                        </p>
                                    </div>

                                    <div className="d-flex flex-column gap-2 mt-4">
                                        {['Create Profile', 'Apply Easily', 'Find Jobs', 'Get Hired'].map(item => (
                                            <div key={item} className="d-flex align-items-center gap-2">
                                                <span className="bg-white bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center"
                                                    style={{ width: 20, height: 20, fontSize: 11 }}>✓</span>
                                                <small>{item}</small>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right — form */}
                                <div className="col-md-7 p-4">
                                    <h5 className="fw-bold mb-1">Welcome Back!</h5>
                                    <p className="text-muted small mb-4">Login to your account and find your dream job.</p>

                                    {error && (
                                        <div className="alert alert-danger py-2 small">{error}</div>
                                    )}

                                    <form onSubmit={handlesubmit}>
                                        <div className="mb-3">
                                            <label className="form-label small fw-semibold">Email address</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                onChange={(e) => setUsername(e.target.value)}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <div className="d-flex justify-content-between">
                                                <label className="form-label small fw-semibold">Password</label>
                                                <a href="#" className="small text-primary text-decoration-none">Forgot password?</a>
                                            </div>
                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Enter your password"
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100 rounded-pill mb-3">
                                            Login
                                        </button>
                                    </form>

                                    <div className="text-center small text-muted mb-3">or continue with</div>

                                    <div className="d-flex gap-2 mb-3">
                                        <button className="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center gap-2 small">
                                            <img src="https://www.google.com/favicon.ico" width="16" alt="Google" />
                                            Google
                                        </button>
                                        <button className="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center gap-2 small">
                                            <img src="https://www.linkedin.com/favicon.ico" width="16" alt="LinkedIn" />
                                            LinkedIn
                                        </button>
                                    </div>

                                    <p className="text-center small text-muted mb-0">
                                        Don't have an account? <Link to="/register" className="text-primary text-decoration-none">Sign up</Link>
                                    </p>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login