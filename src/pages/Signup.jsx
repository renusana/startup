
import { useState } from "react";
import signup from "../assets/images/signup.gif"; // add your image

function Signup() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.name) {
            newErrors.name = "Full name is required";
        }

        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Confirm password is required";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSuccess("");
        } else {
            setErrors({});
            setSuccess("Account Created Successfully 🎉");
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });
        }
    };

    return (
        <div className="container py-5">
            <div className="row shadow-lg rounded-5 overflow-hidden">

                {/* Left Side Form */}
                <div className="col-md-6 bg-white p-5">
                    <div className="text-center mb-4">
                        <i className="bi bi-person-plus-fill fs-1 text-success"></i>
                        <h3 className="fw-bold mt-2">Create Account</h3>
                        <p className="text-muted">Sign up to get started</p>
                    </div>

                    {success && (
                        <div className="alert alert-success text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* Full Name */}
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            {errors.name && (
                                <small className="text-danger">{errors.name}</small>
                            )}
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope-fill"></i>
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            {errors.email && (
                                <small className="text-danger">{errors.email}</small>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-lock-fill"></i>
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                <span
                                    className="input-group-text"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"}`}></i>
                                </span>
                            </div>
                            {errors.password && (
                                <small className="text-danger">{errors.password}</small>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="mb-3">
                            <label className="form-label">Confirm Password</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-lock-fill"></i>
                                </span>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    className="form-control"
                                    placeholder="Confirm password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                />
                                <span
                                    className="input-group-text"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    <i className={`bi ${showConfirmPassword ? "bi-eye-slash-fill" : "bi-eye-fill"}`}></i>
                                </span>
                            </div>
                            {errors.confirmPassword && (
                                <small className="text-danger">{errors.confirmPassword}</small>
                            )}
                        </div>

                        <button type="submit" className="btn btn-success w-100">
                            Signup
                        </button>

                        <p className="text-center mt-3">
                            Already have an account? <a href="/login">Login</a>
                        </p>
                    </form>
                </div>
                {/* Right Side Image */}
                <div className="col-md-6 d-none d-md-block p-0">
                    <img
                        src={signup}
                        alt="Signup"
                        className="img-fluid h-100 w-100 object-fit-cover"
                    />
                </div>
            </div>
        </div>
    );
}

export default Signup;
