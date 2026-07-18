import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api/resume";

export const getResumeHistory = async () => {
    const token = localStorage.getItem("access_token");

    const response = await axios.get(
        `${API_URL}/list`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};