import api from "../api/axios";
export const register = (data) => {
return api.post("/auth/register", data);
};

export const login = (data) => {
return api.post("/auth/login", data);
};

// utils/auth.js
export const parseToken = (token) => {
    if (!token) return null;

    try {
        const base64Url = token.split(".")[1]; // Lấy payload
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const decoded = JSON.parse(atob(base64));
        return decoded; // { id: "...", role: "user" / "admin", iat, exp }
    } catch (error) {
        console.error("Error parsing token:", error);
        return null;
    }
};

// Lấy role từ localStorage
export const getUserRole = () => {
    const token = localStorage.getItem("token");
    const decoded = parseToken(token);
    return decoded?.role || "user"; // mặc định là user nếu ko có token
};