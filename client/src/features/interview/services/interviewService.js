import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api/interview";

const getToken = () => localStorage.getItem("access_token");

export const generateInterview = async (data) => {
    const response = await axios.post(
        `${API_URL}/generate`,
        data,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        }
    );

    return response.data;
};


export const getResumes = async () => {
    const token = localStorage.getItem("access_token");

    const response = await axios.get(
        "http://127.0.0.1:5000/api/resume/list",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const getInterview = async (interviewId) => {

    const response = await axios.get(
        `${API_URL}/${interviewId}`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        }
    );

    return response.data;
};

export const getInterviewResult = async (interviewId) => {

    const response = await axios.get(

        `${API_URL}/result/${interviewId}`,

        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }

    );

    return response.data;

};

export const submitInterview = async (

    interviewId,

    answers,

) => {

    const response = await axios.post(

        `${API_URL}/submit`,

        {

            interview_id: interviewId,

            answers,

        },

        {

            headers: {

                Authorization: `Bearer ${getToken()}`,

            },

        }

    );

    return response.data;

};