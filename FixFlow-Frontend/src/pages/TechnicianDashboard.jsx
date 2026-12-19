
import { useEffect, useState } from "react";

function TechnicianDashboard() {
    const technician = JSON.parse(
        localStorage.getItem("technician")
    );

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const response = await fetch(
                    `https://localhost:7007/api/Complaints/technician/${technician.technicianId}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load complaints.");
                }

                const data = await response.json();
                setComplaints(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (technician?.technicianId) {
            fetchComplaints();
        } else {
            setError("Technician information not found.");
            setLoading(false);
        }
    }, []);

    const handleStatusChange = async (complaint, newStatus) => {
        try {
            const response = await fetch(
                `https://localhost:7007/api/Complaints/${complaint.complaintId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...complaint,
                        status: newStatus
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update complaint status.");
            }

            setComplaints((prev) =>
                prev.map((c) =>
                    c.complaintId === complaint.complaintId
                        ? { ...c, status: newStatus }
                        : c
                )
            );

            alert("Complaint status updated successfully!");
        } catch (error) {
            alert(error.message);
        }
    };

    const totalComplaints = complaints.length;

    const inProgress = complaints.filter(
        (c) => c.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        (c) => c.status === "Resolved"
    ).length;

    const getStatusBadge = (status) => {
        const styles = {
            Submitted: "bg-primary",
            Pending: "bg-warning text-dark",
            "In Progress": "bg-info text-dark",
            Resolved: "bg-success"
        };

        return (
            <span className={`badge ${styles[status] || "bg-secondary"}`}>
                {status}
            </span>
        );
    };

    const getPriorityBadge = (priority) => {
        const styles = {
            High: "bg-danger",
            Medium: "bg-warning text-dark",
            Low: "bg-success"
        };

        return (
            <span className={`badge ${styles[priority] || "bg-secondary"}`}>
                {priority}
            </span>
        );
    };

    return (
        <div className="container-fluid px-4 py-4">

            {/* Dashboard Heading */}
            <div className="mb-4">
                <h2 className="fw-bold text-primary mb-1">
                    Technician Dashboard
                </h2>
                <p className="text-muted">
                    Manage your assigned complaints and update their progress.
                </p>
            </div>

            {/* Technician Information */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <div className="d-flex align-items-center flex-wrap gap-3">

                        <div
                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                            style={{
                                width: "65px",
                                height: "65px",
                                fontSize: "28px"
                            }}
                        >
                            👨‍🔧
                        </div>

                        <div>
                            <h4 className="fw-bold text-primary mb-1">
                                Welcome, {technician?.fullName}
                            </h4>
                            <p className="text-muted mb-1">
                                {technician?.email}
                            </p>
                            <span className="badge bg-primary">
                                Technician
                            </span>
                        </div>

                    </div>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="row g-4 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Total Assigned
                                    </p>
                                    <h2 className="fw-bold text-primary mb-0">
                                        {totalComplaints}
                                    </h2>
                                </div>
                                <div className="technician-icon">📋</div>
                            </div>
                            <small className="text-muted">
                                Total assigned complaints
                            </small>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        In Progress
                                    </p>
                                    <h2 className="fw-bold text-info mb-0">
                                        {inProgress}
                                    </h2>
                                </div>
                                <div className="technician-icon">🔧</div>
                            </div>
                            <small className="text-muted">
                                Complaints currently being handled
                            </small>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Resolved
                                    </p>
                                    <h2 className="fw-bold text-success mb-0">
                                        {resolved}
                                    </h2>
                                </div>
                                <div className="technician-icon">✅</div>
                            </div>
                            <small className="text-muted">
                                Successfully completed complaints
                            </small>
                        </div>
                    </div>
                </div>

            </div>

            {/* Assigned Complaints */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <h4 className="fw-bold text-primary mb-1">
                        My Assigned Complaints
                    </h4>

                    <p className="text-muted mb-4">
                        View your assigned complaints and update their status.
                    </p>

                    {loading && (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary"></div>
                            <p className="text-muted mt-2">
                                Loading complaints...
                            </p>
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {!loading && !error && complaints.length === 0 && (
                        <div className="text-center py-5">
                            <div style={{ fontSize: "45px" }}>📋</div>
                            <h5 className="mt-3">
                                No Assigned Complaints
                            </h5>
                            <p className="text-muted">
                                You don't have any complaints assigned yet.
                            </p>
                        </div>
                    )}

                    {!loading && !error && complaints.length > 0 && (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Title</th>
                                        <th>Description</th>
                                        <th>Category</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Update Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {complaints.map((complaint) => (
                                        <tr key={complaint.complaintId}>
                                            <td className="fw-bold">
                                                #{complaint.complaintId}
                                            </td>

                                            <td className="fw-semibold">
                                                {complaint.title}
                                            </td>

                                            <td>
                                                <span
                                                    className="d-inline-block text-truncate"
                                                    style={{ maxWidth: "160px" }}
                                                    title={complaint.description}
                                                >
                                                    {complaint.description}
                                                </span>
                                            </td>

                                            <td>{complaint.category}</td>

                                            <td>
                                                {getPriorityBadge(complaint.priority)}
                                            </td>

                                            <td>
                                                {getStatusBadge(complaint.status)}
                                            </td>

                                            <td>
                                                <select
                                                    className="form-select form-select-sm"
                                                    value={complaint.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            complaint,
                                                            e.target.value
                                                        )
                                                    }
                                                    disabled={complaint.status === "Resolved"}
                                                >
                                                    {!["In Progress", "Resolved"].includes(complaint.status) && (
                                                        <option value={complaint.status}>
                                                            {complaint.status}
                                                        </option>
                                                    )}

                                                    <option value="In Progress">
                                                        In Progress
                                                    </option>

                                                    <option value="Resolved">
                                                        Resolved
                                                    </option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>
            </div>

        </div>
    );
}

export default TechnicianDashboard;
