
const API_URL = "https://localhost:7007/api/Auth";

// Register user
export const registerUser = async (userData) => {
    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            typeof data === "string" ? data : "Registration failed"
        );
    }

    return data;
};

// Login user
export const loginUser = async (loginData) => {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            typeof data === "string" ? data : "Login failed"
        );
    }

    return data;
};
