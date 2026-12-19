
import { useEffect, useState } from "react";

function UserDashboard() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const response = await fetch(
                    `https://localhost:7007/api/Complaints/user/${user.userId}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load complaints");
                }

                const data = await response.json();
                setComplaints(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.userId) {
            fetchComplaints();
        } else {
            setLoading(false);
        }
    }, []);

    const pendingComplaints = complaints.filter(
        (c) => c.status !== "Resolved"
    ).length;

    const resolvedComplaints = complaints.filter(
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

    if (loading) {
        return (
            <div className="container text-center py-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="text-muted mt-3">Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="container-fluid px-4 py-4">

            {/* Dashboard Heading */}
            <div className="mb-4">
                <h2 className="fw-bold text-primary mb-1">
                    User Dashboard
                </h2>
                <p className="text-muted">
                    Welcome to FixFlow. Manage and track your complaints here.
                </p>
            </div>

            {/* Action Buttons */}
            <div className="d-flex flex-wrap gap-2 mb-4">
                <button
                    className="btn btn-primary px-4"
                    onClick={() => window.location.href = "/submit-complaint"}
                >
                    + Submit New Complaint
                </button>

                <button
                    className="btn btn-outline-primary px-4"
                    onClick={() => window.location.href = "/profile"}
                >
                    👤 My Profile
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="row g-4 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        My Complaints
                                    </p>
                                    <h2 className="fw-bold text-primary mb-0">
                                        {complaints.length}
                                    </h2>
                                </div>
                                <div className="user-icon">📋</div>
                            </div>
                            <small className="text-muted">
                                Total submitted complaints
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
                                        Pending Complaints
                                    </p>
                                    <h2 className="fw-bold text-warning mb-0">
                                        {pendingComplaints}
                                    </h2>
                                </div>
                                <div className="user-icon">⏳</div>
                            </div>
                            <small className="text-muted">
                                Complaints awaiting resolution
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
                                        Resolved Complaints
                                    </p>
                                    <h2 className="fw-bold text-success mb-0">
                                        {resolvedComplaints}
                                    </h2>
                                </div>
                                <div className="user-icon">✅</div>
                            </div>
                            <small className="text-muted">
                                Successfully resolved complaints
                            </small>
                        </div>
                    </div>
                </div>

            </div>

            {/* Complaints Table */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <h4 className="fw-bold text-primary mb-1">
                        My Complaints
                    </h4>

                    <p className="text-muted mb-4">
                        Track the progress and details of your submitted complaints.
                    </p>

                    {complaints.length === 0 ? (
                        <div className="text-center py-5">
                            <div style={{ fontSize: "45px" }}>📋</div>
                            <h5 className="mt-3">No Complaints Yet</h5>
                            <p className="text-muted">
                                You have not submitted any complaints yet.
                            </p>
                            <button
                                className="btn btn-primary"
                                onClick={() => window.location.href = "/submit-complaint"}
                            >
                                Submit Your First Complaint
                            </button>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>Title</th>
                                        <th>Description</th>
                                        <th>Category</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Technician</th>
                                        <th>Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {complaints.map((complaint) => (
                                        <tr key={complaint.complaintId}>
                                            <td className="fw-semibold">
                                                {complaint.title}
                                            </td>

                                            <td>
                                                <span
                                                    className="d-inline-block text-truncate"
                                                    style={{ maxWidth: "150px" }}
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
                                                {complaint.technicianName || "Not Assigned"}
                                            </td>

                                            <td>
                                                {complaint.createdAt
                                                    ? new Date(complaint.createdAt).toLocaleDateString()
                                                    : "N/A"}
                                            </td>

                                            <td>
                                                <button
                                                    className="btn btn-outline-primary btn-sm"
                                                    onClick={() => setSelectedComplaint(complaint)}
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>
            </div>

            {/* Complaint Details Modal */}
            {selectedComplaint && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow">

                            <div className="modal-header text-white"
                                style={{ background: "linear-gradient(90deg, #123b70, #1769aa)" }}
                            >
                                <h5 className="modal-title fw-bold">
                                    Complaint Details
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={() => setSelectedComplaint(null)}
                                ></button>
                            </div>

                            <div className="modal-body p-4">

                                <p>
                                    <strong>Title:</strong>{" "}
                                    {selectedComplaint.title}
                                </p>

                                <p>
                                    <strong>Description:</strong>{" "}
                                    {selectedComplaint.description}
                                </p>

                                <p>
                                    <strong>Category:</strong>{" "}
                                    {selectedComplaint.category}
                                </p>

                                <p>
                                    <strong>Priority:</strong>{" "}
                                    {getPriorityBadge(selectedComplaint.priority)}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    {getStatusBadge(selectedComplaint.status)}
                                </p>

                                <p>
                                    <strong>Assigned Technician:</strong>{" "}
                                    {selectedComplaint.technicianName || "Not Assigned"}
                                </p>

                                <p>
                                    <strong>Date Submitted:</strong>{" "}
                                    {selectedComplaint.createdAt
                                        ? new Date(selectedComplaint.createdAt).toLocaleDateString()
                                        : "N/A"}
                                </p>

                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-primary px-4"
                                    onClick={() => setSelectedComplaint(null)}
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default UserDashboard;
