import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import api from "../api/axios"

function PostJob() {
    const navigate = useNavigate()
    const [categories, setCategories] = useState([])
    const [error, setError] = useState('')

    const token = localStorage.getItem('access')
    const decoded = token ? jwtDecode(token) : null
    const employerId = decoded ? Number(decoded.user_id) : null

    const [form, setForm] = useState({
        title: '',
        category: '',
        job_type: '',
        experience_level: '',
        salary_min: '',
        salary_max: '',
        location: '',
        description: '',
        requirements: '',
        company: ''
    })

    useEffect(() => {
        api.get('api/categories/').then(res => setCategories(res.data))

        api.get('api/employerprofile/').then(res => {
            const myProfile = res.data.find(p => p.user === employerId)
            if (myProfile) {
                setForm(prev => ({ ...prev, company: myProfile.company }))
            }
        })
    }, [employerId])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await api.post('api/job/add/', form)
            navigate('/dashboard/employer')
        } catch (err) {
            setError('Failed to post job. Check all fields.')
        }
    }

    return (
        <div className="bg-light min-vh-100 py-5">
            <div className="container-fluid px-4 px-lg-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm p-4">
                            <h4 className="fw-bold mb-4">Post a New Job</h4>

                            {error && <div className="alert alert-danger">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Job Title</label>
                                    <input type="text" name="title" className="form-control" onChange={handleChange} required />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Category</label>
                                    <select name="category" className="form-select" onChange={handleChange} required>
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Job Type</label>
                                        <select name="job_type" className="form-select" onChange={handleChange} required>
                                            <option value="">Select Type</option>
                                            <option value="full-time">Full-time</option>
                                            <option value="part-time">Part-time</option>
                                            <option value="remote">Remote</option>
                                            <option value="contract">Contract</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Experience Level</label>
                                        <select name="experience_level" className="form-select" onChange={handleChange} required>
                                            <option value="">Select Level</option>
                                            <option value="entry">Entry</option>
                                            <option value="mid">Mid</option>
                                            <option value="senior">Senior</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Salary Min</label>
                                        <input type="number" name="salary_min" className="form-control" onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Salary Max</label>
                                        <input type="number" name="salary_max" className="form-control" onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Location</label>
                                    <input type="text" name="location" className="form-control" onChange={handleChange} required />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Description</label>
                                    <textarea name="description" className="form-control" rows="4" onChange={handleChange} required />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold">Requirements</label>
                                    <textarea name="requirements" className="form-control" rows="4" onChange={handleChange} required />
                                </div>

                                <button type="submit" className="btn btn-primary rounded-pill px-5">Post Job</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PostJob