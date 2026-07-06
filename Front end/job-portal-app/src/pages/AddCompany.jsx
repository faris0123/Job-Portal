import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import api from "../api/axios"

function AddCompany() {
    const navigate = useNavigate()
    const [error, setError] = useState('')

    const token = localStorage.getItem('access')
    const decoded = token ? jwtDecode(token) : null
    const employerId = decoded ? Number(decoded.user_id) : null

    const [form, setForm] = useState({
        name: '',
        description: '',
        website: '',
        industry: '',
        size: ''
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        try {
            // Step 1: create the company
            const companyRes = await api.post('api/company/add/', form)
            const newCompanyId = companyRes.data.id

            // Step 2: link the company to this employer's profile
            await api.post('api/employerprofile/add/', {
                user: employerId,
                company: newCompanyId
            })

            navigate('/post-job')
        } catch (err) {
            console.error(err)
            setError('Failed to add company. Check all fields.')
        }
    }

    return (
        <div className="bg-light min-vh-100 py-5">
            <div className="container-fluid px-4 px-lg-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm p-4">
                            <h4 className="fw-bold mb-4">Add Your Company</h4>

                            {error && <div className="alert alert-danger">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Company Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Description</label>
                                    <textarea
                                        name="description"
                                        className="form-control"
                                        rows="4"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Website</label>
                                    <input
                                        type="url"
                                        name="website"
                                        className="form-control"
                                        placeholder="https://example.com"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Industry</label>
                                        <input
                                            type="text"
                                            name="industry"
                                            className="form-control"
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Company Size</label>
                                        <input
                                            type="text"
                                            name="size"
                                            className="form-control"
                                            placeholder="e.g. 50-200 employees"
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary rounded-pill px-5">
                                    Save Company
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddCompany