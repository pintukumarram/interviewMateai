import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api/dashboard";

export const getDashboard = async () => {
    const token = localStorage.getItem("access_token");

    const response = await axios.get(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};