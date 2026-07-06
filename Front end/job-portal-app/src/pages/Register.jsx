import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../api/axios"

function Register() {
    const navigate = useNavigate()
    const [Username, setUsername] = useState('')
    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('')
    const [Role, setRole] = useState('')
    const [error, setError] = useState('')

    const handlesubmit = async (e) => {
        e.preventDefault()
        try {
            await api.post('api/auth/register/', {
                username: Username,
                email: Email,
                password: Password,
                role: Role
            })
            navigate('/login')
        } catch (error) {
            setError('Registration failed. Please check your details.')
        }
    }

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-5">
            <div className="container-fluid px-4 px-lg-5">
                <div className="row justify-content-center">
                    <div className="col-md-9 col-lg-7 col-xl-6">
                        <div className="card border-0 shadow-sm overflow-hidden">
                            <div className="row g-0">

                                {/* Left blue panel */}
                                <div className="col-md-5 bg-primary text-white p-4 d-flex flex-column justify-content-between">
                                    <div>
                                        <div className="d-flex align-items-center gap-2 mb-4">
                                            <svg width="24" height="24" viewBox="0 0 28 28">
                                                <polygon points="14,2 26,24 2,24" fill="white" />
                                            </svg>
                                            <span className="fw-bold fs-5">JobPortal</span>
                                        </div>
                                        <h5 className="fw-bold">Join JobPortal Today</h5>
                                        <p className="small opacity-75 mt-2">
                                            Create your account and start your journey toward the perfect job.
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
                                    <h5 className="fw-bold mb-1">Create Account</h5>
                                    <p className="text-muted small mb-4">Fill in your details to get started.</p>

                                    {error && (
                                        <div className="alert alert-danger py-2 small">{error}</div>
                                    )}

                                    <form onSubmit={handlesubmit}>
                                        <div className="mb-3">
                                            <label className="form-label small fw-semibold">Username</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter your username"
                                                onChange={(e) => setUsername(e.target.value)}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label small fw-semibold">Email address</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label small fw-semibold">Password</label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Enter your password"
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label small fw-semibold">I am a...</label>
                                            <select
                                                className="form-select"
                                                onChange={(e) => setRole(e.target.value)}
                                                defaultValue=""
                                            >
                                                <option value="" disabled>Select Role</option>
                                                <option value="Seeker">Job Seeker</option>
                                                <option value="Employer">Employer</option>
                                            </select>
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100 rounded-pill mb-3">
                                            Sign Up
                                        </button>
                                    </form>

                                    <p className="text-center small text-muted mb-0">
                                        Already have an account? <Link to="/login" className="text-primary text-decoration-none">Log in</Link>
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

export default Register