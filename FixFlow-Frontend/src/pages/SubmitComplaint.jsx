
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addComplaint } from "../services/complaintService";

function SubmitComplaint() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            await addComplaint({
                title,
                description,
                category,
                priority,
                status: "Submitted",
                userId: user.userId,
                technicianId: null
            });

            setMessage("Complaint submitted successfully!");

            setTimeout(() => {
                navigate("/user");
            }, 1500);

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="row justify-content-center">
                <div className="col-lg-8 col-md-10">

                    <div className="card border-0 shadow-lg submit-complaint-card">

                        {/* Form Heading */}
                        <div
                            className="text-center text-white p-4 rounded-top"
                            style={{
                                background: "linear-gradient(90deg, #123b70, #1769aa)"
                            }}
                        >
                            <div style={{ fontSize: "45px" }}>📝</div>

                            <h2 className="fw-bold mt-2 mb-1">
                                Submit a Complaint
                            </h2>

                            <p className="mb-0">
                                Let us know about the issue you are experiencing.
                            </p>
                        </div>

                        <div className="card-body p-4 p-md-5">

                            <form onSubmit={handleSubmit}>

                                {/* Complaint Title */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Complaint Title
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter a short complaint title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Description */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="Describe your problem in detail..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Category and Priority */}
                                <div className="row">

                                    <div className="col-md-6 mb-4">
                                        <label className="form-label fw-semibold">
                                            Category
                                        </label>

                                        <select
                                            className="form-select"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            required
                                        >
                                            <option value="">Select Category</option>
                                            <option value="Electrical">Electrical</option>
                                            <option value="Plumbing">Plumbing</option>
                                            <option value="Internet">Internet</option>
                                            <option value="Maintenance">Maintenance</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label className="form-label fw-semibold">
                                            Priority Level
                                        </label>

                                        <select
                                            className="form-select"
                                            value={priority}
                                            onChange={(e) => setPriority(e.target.value)}
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>

                                </div>

                                {/* Information */}
                                <div className="alert alert-light border mb-4">
                                    <small className="text-muted">
                                        <strong>Note:</strong> After submission, your complaint
                                        will appear in your dashboard. An administrator can
                                        assign a technician to handle it.
                                    </small>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100 fw-semibold"
                                    disabled={loading}
                                >
                                    {loading ? "Submitting..." : "Submit Complaint"}
                                </button>

                            </form>

                            {message && (
                                <div className={`alert ${message.includes("successfully") ? "alert-success" : "alert-danger"} text-center mt-4 mb-0`}>
                                    {message}
                                </div>
                            )}

                        </div>
                    </div>

                    <div className="text-center mt-3">
                        <button
                            className="btn btn-link text-decoration-none"
                            onClick={() => navigate("/user")}
                        >
                            ← Back to User Dashboard
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default SubmitComplaint;
