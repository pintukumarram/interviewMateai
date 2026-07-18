import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ResumeUploadCard from "../components/ResumeUploadCard";
import UploadZone from "../components/UploadZone";
import SelectedFile from "../components/SelectedFile";
import UploadButton from "../components/UploadButton";

import { uploadResume } from "../services/resumeService";

export default function UploadResume() {
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        if (selectedFile.type !== "application/pdf") {
            alert("Please select a PDF file.");
            return;
        }

        setFile(selectedFile);
    };

    const handleUpload = async () => {
        if (!file) {
            alert("Please select a resume.");
            return;
        }

        try {
            setLoading(true);

            const response = await uploadResume(file);

            alert(response.message);

            navigate("/history");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Upload failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-16">

            <ResumeUploadCard>

                <h1 className="mb-3 text-center text-4xl font-bold text-white">
                    Upload Resume
                </h1>

                <p className="mb-10 text-center text-slate-400">
                    Upload your latest resume in PDF format.
                </p>

                <UploadZone
                    onChange={handleFileChange}
                />

                <SelectedFile
                    file={file}
                />

                <div onClick={handleUpload}>
                    <UploadButton
                        loading={loading}
                    />
                </div>

            </ResumeUploadCard>

        </div>
    );
}