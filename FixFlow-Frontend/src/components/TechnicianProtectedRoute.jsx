
import { Navigate } from "react-router-dom";

function TechnicianProtectedRoute({ children }) {
    const technician = JSON.parse(
        localStorage.getItem("technician")
    );

    if (!technician || technician.role !== "Technician") {
        return <Navigate to="/technician-login" replace />;
    }

    return children;
}

export default TechnicianProtectedRoute;
