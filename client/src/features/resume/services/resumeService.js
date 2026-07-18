import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api/resume";

/**
 * Upload Resume
 */
export const uploadResume = async (file) => {
    const token = localStorage.getItem("access_token");

    const formData = new FormData();
    formData.append("resume", file);

    const response = await axios.post(
        `${API_URL}/upload`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

/**
 * Get Resume List
 */
export const getResumeList = async () => {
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

/**
 * Get Resume Details
 */
export const getResumeById = async (resumeId) => {
    const token = localStorage.getItem("access_token");

    const response = await axios.get(
        `${API_URL}/${resumeId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

/**
 * Delete Resume
 */
export const deleteResume = async (resumeId) => {
    const token = localStorage.getItem("access_token");

    const response = await axios.delete(
        `${API_URL}/${resumeId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};