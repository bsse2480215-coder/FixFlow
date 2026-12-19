
import { useEffect, useState } from "react";
import {
    assignTechnician,
    updateComplaint
} from "../services/complaintService";

function AdminDashboard() {
    const [complaints, setComplaints] = useState([]);
    const [technicians, setTechnicians] = useState([]);
    const [users, setUsers] = useState(0);
    const [selectedTechnicians, setSelectedTechnicians] = useState({});

    const fetchDashboardData = async () => {
        try {
            const [complaintsRes, techniciansRes, usersRes] =
                await Promise.all([
                    fetch("https://localhost:7007/api/Complaints"),
                    fetch("https://localhost:7007/api/Technicians"),
                    fetch("https://localhost:7007/api/Users/count")
                ]);

            if (!complaintsRes.ok || !techniciansRes.ok || !usersRes.ok) {
                throw new Error("Failed to load dashboard data");
            }

            const complaintsData = await complaintsRes.json();
            const techniciansData = await techniciansRes.json();
            const usersData = await usersRes.json();

            setComplaints(complaintsData);
            setTechnicians(techniciansData);
            setUsers(usersData.totalUsers);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleAssign = async (complaintId) => {
        const technicianId = selectedTechnicians[complaintId];

        if (!technicianId) {
            alert("Please select a technician.");
            return;
        }

        try {
            await assignTechnician(complaintId, Number(technicianId));
            alert("Technician assigned successfully!");
            await fetchDashboardData();
        } catch (error) {
            alert(error.message);
        }
    };

    const handleStatusChange = async (complaintId, newStatus) => {
        const complaint = complaints.find(
            (c) => c.complaintId === complaintId
        );

        if (!complaint) return;

        try {
            await updateComplaint(complaintId, {
                ...complaint,
                status: newStatus
            });

            setComplaints((prev) =>
                prev.map((c) =>
                    c.complaintId === complaintId
                        ? { ...c, status: newStatus }
                        : c
                )
            );

            alert("Complaint status updated successfully!");
        } catch (error) {
            alert("Failed to update complaint status.");
            console.error(error);
        }
    };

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
            <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">
                        Admin Dashboard
                    </h2>
                    <p className="text-muted mb-0">
                        Welcome to FixFlow Administration Panel. Manage your system from here.
                    </p>
                </div>

                <span className="badge bg-primary fs-6 p-2 mt-2">
                    Administrator
                </span>
            </div>

            {/* Statistics Cards */}
            <div className="row g-4 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Total Complaints
                                    </p>
                                    <h2 className="fw-bold text-primary mb-0">
                                        {complaints.length}
                                    </h2>
                                </div>
                                <div className="admin-icon">📋</div>
                            </div>
                            <small className="text-muted">
                                All submitted complaints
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
                                        Total Technicians
                                    </p>
                                    <h2 className="fw-bold text-success mb-0">
                                        {technicians.length}
                                    </h2>
                                </div>
                                <div className="admin-icon">👨‍🔧</div>
                            </div>
                            <small className="text-muted">
                                Available technicians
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
                                        Registered Users
                                    </p>
                                    <h2 className="fw-bold text-info mb-0">
                                        {users}
                                    </h2>
                                </div>
                                <div className="admin-icon">👥</div>
                            </div>
                            <small className="text-muted">
                                Total registered accounts
                            </small>
                        </div>
                    </div>
                </div>

            </div>

            {/* Complaints Table */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">

                    <div className="mb-3">
                        <h4 className="fw-bold text-primary mb-1">
                            All Complaints
                        </h4>
                        <p className="text-muted mb-0">
                            View complaints, assign technicians and update their status.
                        </p>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>User ID</th>
                                    <th>Technician</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {complaints.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="text-center py-4 text-muted">
                                            No complaints found.
                                        </td>
                                    </tr>
                                ) : (
                                    complaints.map((complaint) => (
                                        <tr key={complaint.complaintId}>
                                            <td className="fw-bold">
                                                #{complaint.complaintId}
                                            </td>

                                            <td>{complaint.title}</td>
                                            <td>{complaint.category}</td>

                                            <td>
                                                {getPriorityBadge(complaint.priority)}
                                            </td>

                                            <td>
                                                <div className="mb-2">
                                                    {getStatusBadge(complaint.status)}
                                                </div>

                                                <select
                                                    className="form-select form-select-sm"
                                                    value={complaint.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            complaint.complaintId,
                                                            e.target.value
                                                        )
                                                    }
                                                >
                                                    <option value="Submitted">Submitted</option>
                                                    <option value="Pending">Pending</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Resolved">Resolved</option>
                                                </select>
                                            </td>

                                            <td>{complaint.userId}</td>

                                            <td>
                                                <select
                                                    className="form-select form-select-sm"
                                                    value={
                                                        selectedTechnicians[complaint.complaintId]
                                                        ?? (complaint.technicianId?.toString() || "")
                                                    }
                                                    onChange={(e) =>
                                                        setSelectedTechnicians((prev) => ({
                                                            ...prev,
                                                            [complaint.complaintId]: e.target.value
                                                        }))
                                                    }
                                                >
                                                    <option value="">
                                                        Select Technician
                                                    </option>

                                                    {technicians.map((technician) => (
                                                        <option
                                                            key={technician.technicianId}
                                                            value={technician.technicianId}
                                                        >
                                                            {technician.fullName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td>
                                                <button
                                                    className="btn btn-primary btn-sm px-3"
                                                    onClick={() =>
                                                        handleAssign(complaint.complaintId)
                                                    }
                                                >
                                                    Assign
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Admin Activities */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h4 className="fw-bold text-primary mb-3">
                        Admin Activities
                    </h4>

                    <div className="row g-3">

                        <div className="col-md-4">
                            <div className="p-3 bg-light rounded">
                                📋 Manage all complaints
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="p-3 bg-light rounded">
                                👨‍🔧 Assign technicians
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="p-3 bg-light rounded">
                                🔄 Update complaint status
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="p-3 bg-light rounded">
                                👥 View registered users
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="p-3 bg-light rounded">
                                🛠️ Manage technicians
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default AdminDashboard;
