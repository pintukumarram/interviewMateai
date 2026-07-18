import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    Camera,
    Mic,
    AlertCircle,
    CheckCircle,
} from "lucide-react";

export default function InterviewPermission() {

    const navigate = useNavigate();
    const { interviewId } = useParams();

    const videoRef = useRef(null);

    const [cameraReady, setCameraReady] = useState(false);
    const [micReady, setMicReady] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let stream;

        const setupMedia = async () => {

            try {

                stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: true,
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }

                setCameraReady(true);
                setMicReady(true);

            } catch (error) {

                console.error(error);

                setCameraReady(false);
                setMicReady(false);

            } finally {

                setLoading(false);

            }

        };

        setupMedia();

        return () => {

            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }

        };

    }, []);

    const handleStart = () => {

        navigate(`/interview/${interviewId}/room`);

    };

    return (

        <div className="mx-auto max-w-5xl">

            <h1 className="mb-2 text-4xl font-bold text-white">
                Interview Permission Check
            </h1>

            <p className="mb-8 text-slate-400">
                Before starting, allow camera and microphone access.
            </p>

            <div className="grid gap-8 lg:grid-cols-2">

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="h-[350px] w-full rounded-xl bg-black object-cover"
                    />

                </div>

                <div className="space-y-6">

                    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                        <h2 className="mb-6 text-xl font-semibold text-white">
                            Device Status
                        </h2>

                        <div className="space-y-5">

                            <div className="flex items-center gap-4">

                                <Camera className="text-cyan-400" />

                                <div>

                                    <p className="text-white">
                                        Camera
                                    </p>

                                    {cameraReady ? (
                                        <p className="flex items-center gap-2 text-green-400">
                                            <CheckCircle size={16}/>
                                            Ready
                                        </p>
                                    ) : (
                                        <p className="flex items-center gap-2 text-red-400">
                                            <AlertCircle size={16}/>
                                            Not Available
                                        </p>
                                    )}

                                </div>

                            </div>

                            <div className="flex items-center gap-4">

                                <Mic className="text-cyan-400" />

                                <div>

                                    <p className="text-white">
                                        Microphone
                                    </p>

                                    {micReady ? (
                                        <p className="flex items-center gap-2 text-green-400">
                                            <CheckCircle size={16}/>
                                            Ready
                                        </p>
                                    ) : (
                                        <p className="flex items-center gap-2 text-red-400">
                                            <AlertCircle size={16}/>
                                            Not Available
                                        </p>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                        <h2 className="mb-4 text-xl font-semibold text-white">
                            Interview Rules
                        </h2>

                        <ul className="space-y-3 text-slate-300">

                            <li>• Camera must remain ON.</li>

                            <li>• Microphone must remain ON.</li>

                            <li>• Answer naturally.</li>

                            <li>• AI asks one question at a time.</li>

                            <li>• Don't refresh the page.</li>

                        </ul>

                    </div>

                    <button

                        disabled={
                            !cameraReady ||
                            !micReady ||
                            loading
                        }

                        onClick={handleStart}

                        className="w-full rounded-xl bg-cyan-500 py-4 text-lg font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"

                    >
                        Start Face-to-Face Interview
                    </button>

                </div>

            </div>

        </div>

    );

}