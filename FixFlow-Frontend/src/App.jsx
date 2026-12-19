
import UserProfile from "./pages/UserProfile";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Navigate,
    useLocation
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import SubmitComplaint from "./pages/SubmitComplaint";
import TechnicianLogin from "./pages/TechnicianLogin";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import TechnicianProtectedRoute from "./components/TechnicianProtectedRoute";

function AppContent() {
    const user = JSON.parse(localStorage.getItem("user"));
    const technician = JSON.parse(localStorage.getItem("technician"));

    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("technician");
        window.location.href = "/login";
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark shadow">
                <div className="container">

                    <Link className="navbar-brand" to="/">
                        🔧 FixFlow
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#fixFlowNavbar"
                        aria-controls="fixFlowNavbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="fixFlowNavbar"
                    >

                        <div className="ms-auto d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">

                            {!user && !technician ? (
                                <>
                                    <Link
                                        className="btn btn-outline-light"
                                        to="/login"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        className="btn btn-success"
                                        to="/register"
                                    >
                                        Register
                                    </Link>

                                    <Link
                                        className="btn btn-warning"
                                        to="/technician-login"
                                    >
                                        Technician Login
                                    </Link>
                                </>
                            ) : (
                                <>
                                    {user?.role === "User" && (
                                        <>
                                            <Link
                                                className="btn btn-outline-light"
                                                to="/user"
                                            >
                                                Dashboard
                                            </Link>

                                            <Link
                                                className="btn btn-outline-light"
                                                to="/profile"
                                            >
                                                My Profile
                                            </Link>
                                        </>
                                    )}

                                    {user?.role === "Admin" && (
                                        <Link
                                            className="btn btn-outline-light"
                                            to="/admin"
                                        >
                                            Admin Dashboard
                                        </Link>
                                    )}

                                    {technician && (
                                        <Link
                                            className="btn btn-outline-light"
                                            to="/technician"
                                        >
                                            My Dashboard
                                        </Link>
                                    )}

                                    <button
                                        className="btn btn-danger"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </>
                            )}

                        </div>
                    </div>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/technician-login"
                    element={<TechnicianLogin />}
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRole="Admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user"
                    element={
                        <ProtectedRoute allowedRole="User">
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/technician"
                    element={
                        <TechnicianProtectedRoute>
                            <TechnicianDashboard />
                        </TechnicianProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute allowedRole="User">
                            <UserProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/submit-complaint"
                    element={
                        <ProtectedRoute allowedRole="User">
                            <SubmitComplaint />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/login" />}
                />
            </Routes>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
