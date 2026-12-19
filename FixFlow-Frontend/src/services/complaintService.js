
const API_URL = "https://localhost:7007/api/Complaints";

// Get all complaints
export const getComplaints = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch complaints");
    }

    return await response.json();
};

// Get complaints by user ID
export const getUserComplaints = async (userId) => {
    const response = await fetch(`${API_URL}/user/${userId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch user complaints");
    }

    return await response.json();
};

// Add new complaint
export const addComplaint = async (complaintData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(complaintData)
    });

    if (!response.ok) {
        throw new Error("Failed to submit complaint");
    }

    return await response.json();
};

// Update complaint
export const updateComplaint = async (id, complaintData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(complaintData)
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error || "Failed to update complaint");
    }

    return true;
};

// Delete complaint
export const deleteComplaint = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete complaint");
    }
    
};
export const assignTechnician = async (complaintId, technicianId) => {
    const response = await fetch(
        `${API_URL}/assign/${complaintId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(technicianId)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to assign technician");
    }

    return await response.text();
};
