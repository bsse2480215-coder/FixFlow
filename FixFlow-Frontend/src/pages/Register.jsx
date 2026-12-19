
import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setSuccess(false);

        try {
            setLoading(true);

            await registerUser({
                fullName,
                email,
                phone,
                passwordHash: password
            });

            setSuccess(true);
            setMessage("Registration successful! You can now login.");

            setFullName("");
            setEmail("");
            setPhone("");
            setPassword("");

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-7 col-lg-5">

                    <div className="card shadow-lg register-card">

                        <div className="text-center mb-4">

                            <div style={{ fontSize: "48px" }}>
                                👤
                            </div>

                            <h2 className="register-title">
                                Create Account
                            </h2>

                            <p className="text-muted">
                                Join FixFlow to manage your complaints easily.
                            </p>

                        </div>

                        <form onSubmit={handleRegister}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 register-btn"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>

                        </form>

                        {message && (
                            <div className={`alert ${
                                success ? "alert-success" : "alert-danger"
                            } text-center mt-3 mb-0`}>
                                {message}
                            </div>
                        )}

                        <hr className="my-4" />

                        <div className="text-center">

                            <p className="text-muted mb-1">
                                Already have an account?
                            </p>

                            <Link
                                to="/login"
                                className="fw-bold text-primary"
                            >
                                Login Here
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;
