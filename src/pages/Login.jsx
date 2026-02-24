import { useState } from "react";
import login from "../assets/images/login.gif";

function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const validate = () => {
        let newErrors = {};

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
            setSuccess("Login Successful 🎉");
            setFormData({ email: "", password: "" });
        }
    };

    return (
        <div className="container py-5">
            <div className="row shadow-lg rounded-5 overflow-hidden">

                {/* Left Side Image */}
                <div className="col-md-6 d-none d-md-block p-0">
                    <img
                        src={login}
                        alt="Login"
                        className="img-fluid h-100 w-100 object-fit-cover"
                    />
                </div>

                {/* Right Side Form */}
                <div className="col-md-6 bg-white p-5">
                    <div className="text-center mb-4">
                        <i className="bi bi-person-circle fs-1 text-primary"></i>
                        <h3 className="fw-bold mt-2">User Login</h3>
                        <p className="text-muted">Please login to your account</p>
                    </div>

                    {success && (
                        <div className="alert alert-success text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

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
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />

                                {/* Toggle Icon */}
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

                        <button type="submit" className="btn btn-primary w-100">
                            Login
                        </button>

                        <p className="text-center mt-3">
                            Don't have an account? <a href="/signup">Signup</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
