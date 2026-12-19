
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../services/authService";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            setLoading(true);

            const result = await loginUser({
                email,
                passwordHash: password
            });

            localStorage.setItem("user", JSON.stringify(result));

            if (result.role === "Admin") {
                navigate("/admin");
            } else {
                navigate("/user");
            }

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="row justify-content-center align-items-center">

                <div className="col-md-7 col-lg-5">

                    <div className="card shadow-lg login-card">

                        <div className="text-center mb-4">

                            <div style={{ fontSize: "50px" }}>
                                🔧
                            </div>

                            <h2 className="login-title">
                                FixFlow
                            </h2>

                            <h5 className="text-dark mt-2">
                                Welcome Back!
                            </h5>

                            <p className="text-muted">
                                Login to access your FixFlow account.
                            </p>

                        </div>

                        <form onSubmit={handleLogin}>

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

                            <div className="mb-4">

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login to Account"}
                            </button>

                        </form>

                        {message && (
                            <div className="alert alert-danger text-center mt-3 mb-0">
                                {message}
                            </div>
                        )}

                        <hr className="my-4" />

                        <div className="text-center">

                            <p className="text-muted mb-0">
                                Don't have an account?
                            </p>

                            <Link
                                to="/register"
                                className="fw-bold text-primary"
                            >
                                Create New Account
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
