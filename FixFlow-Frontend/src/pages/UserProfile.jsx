
import { useEffect, useState } from "react";

function UserProfile() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        phone: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `https://localhost:7007/api/Users/${user.userId}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load profile");
                }

                const data = await response.json();
                setProfile(data);
            } catch (error) {
                setMessage(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (user?.userId) {
            fetchProfile();
        }
    }, []);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");

            const response = await fetch(
                `https://localhost:7007/api/Users/${user.userId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(profile)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update profile");
            }

            setMessage("Profile updated successfully!");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">

                    <div className="card shadow-lg profile-card">

                        <div className="text-center mb-4">

                            <div className="profile-icon">
                                👤
                            </div>

                            <h2 className="profile-title">
                                My Profile
                            </h2>

                            <p className="text-muted">
                                Manage and update your personal information.
                            </p>

                            <span className="badge bg-primary px-3 py-2">
                                User Account
                            </span>

                        </div>

                        {loading ? (
                            <div className="text-center py-4">
                                <div className="spinner-border text-primary"></div>
                                <p className="text-muted mt-3">
                                    Loading your profile...
                                </p>
                            </div>
                        ) : (

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        className="form-control"
                                        placeholder="Enter your full name"
                                        value={profile.fullName || ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={profile.email || ""}
                                        readOnly
                                    />

                                    <small className="text-muted">
                                        Your email address cannot be changed.
                                    </small>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        className="form-control"
                                        placeholder="Enter your phone number"
                                        value={profile.phone || ""}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 profile-btn"
                                    disabled={saving}
                                >
                                    {saving ? "Updating..." : "Update Profile"}
                                </button>

                            </form>
                        )}

                        {message && (
                            <div className={`alert ${
                                message.includes("successfully")
                                    ? "alert-success"
                                    : "alert-danger"
                            } text-center mt-3 mb-0`}>
                                {message}
                            </div>
                        )}

                    </div>

                </div>
            </div>

        </div>
    );
}

export default UserProfile;
