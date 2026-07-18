import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import CameraView from "../components/CameraView";
import InterviewHeader from "../components/InterviewHeader";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import TranscriptBox from "../components/TranscriptBox";

import { getInterview } from "../services/interviewService";

import { speak } from "../utils/speech";
import {
    startListening,
    stopListening,
} from "../utils/speechRecognition";
import { submitInterview } from "../services/interviewService";

import { useNavigate } from "react-router-dom";

export default function InterviewRoom() {

    const { interviewId } = useParams();

    const navigate = useNavigate();

    const videoRef = useRef(null);

    const [interview, setInterview] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [transcript, setTranscript] = useState("");
    const [, setAnswers] = useState([]);
    const transcriptRef = useRef("");
    const answersRef = useRef([]);
    const currentQuestionRef = useRef(0);
    const finishingRef = useRef(false);

    useEffect(() => {

        loadInterview();
        startCamera();

    }, []);

    useEffect(() => {

        if (!interview) return;

        startInterview();

    }, [interview]);

    useEffect(() => {

    return () => {

        stopCamera();

    };

}, []);

    const startInterview = async () => {

        answersRef.current = [];
        currentQuestionRef.current = 0;

        await speak("Hello. Welcome to Interview Mate.");

        await speak(
            "I will be conducting your technical interview today."
        );

        await speak("Let's begin.");

        await speak(
            interview.questions[0].question
        );

        startListening(

            (text) => {

                updateTranscript(text);

            },

            async (finalAnswer) => {

                updateTranscript(finalAnswer);

                await finishAnswer(finalAnswer);

            }

        );

    };

    const loadInterview = async () => {

        try {

            const response = await getInterview(interviewId);

            setInterview(response.interview);

        }

        catch (error) {

            console.error(error);

        }

    };

    const startCamera = async () => {

        try {

            const stream =
                await navigator.mediaDevices.getUserMedia({

                    video: true,

                    audio: true,

                });

            if (videoRef.current) {

                videoRef.current.srcObject = stream;

            }

        }

        catch (error) {

            console.error(error);

        }

    };

    const stopCamera = () => {

        if (videoRef.current?.srcObject) {

            const stream = videoRef.current.srcObject;

            stream.getTracks().forEach(track => track.stop());

            videoRef.current.srcObject = null;
        }

        stopListening();

        window.speechSynthesis.cancel();

    };

    const updateTranscript = (value) => {

        const safeValue =
            typeof value === "string"
                ? value
                : "";

        transcriptRef.current = safeValue;
        setTranscript(safeValue);

    };

    const finishAnswer = async (answerValue) => {

        if (finishingRef.current) {
            return;
        }

        finishingRef.current = true;

        stopListening();

        const finalAnswer =
            typeof answerValue === "string"
                ? answerValue
                : transcriptRef.current;

        const updatedAnswers = [
            ...answersRef.current,
            finalAnswer,
        ];

        answersRef.current = updatedAnswers;
        setAnswers(updatedAnswers);

        await speak("Thank you.");

        // Last Question
        if (currentQuestionRef.current + 1 >= interview.questions.length) {

            await speak(

                "Interview completed. Please wait while I evaluate your interview."

            );

            try {

                await submitInterview(
                    interview.id,
                    updatedAnswers,
                );

                // Stop camera, mic and speech
                stopCamera();

                navigate(
                    `/interview/result/${interview.id}`
                );

            }

            catch (error) {

                console.error(error);

                alert("Failed to submit interview.");

            }

            finishingRef.current = false;

            return;

        }

        const nextQuestion = currentQuestionRef.current + 1;

        currentQuestionRef.current = nextQuestion;
        setCurrentQuestion(nextQuestion);

        updateTranscript("");

        finishingRef.current = false;

        setTimeout(async () => {

            await speak(
                interview.questions[nextQuestion].question
            );

            startListening(

                (text) => {

                    updateTranscript(text);

                },

                async (finalAnswer) => {

                    console.log(
                        "Final Answer:",
                        finalAnswer
                    );

                    updateTranscript(finalAnswer);

                    await finishAnswer(finalAnswer);

                }

            );

        }, 800);

    };

    if (!interview) {

        return (

            <div className="flex h-screen items-center justify-center bg-slate-950">

                <h1 className="text-2xl text-white">

                    Loading Interview...

                </h1>

            </div>

        );

    }

    const question = interview.questions[currentQuestion];

    return (

        <div className="min-h-screen bg-slate-950 p-8">

            <div className="mx-auto max-w-7xl">

                <InterviewHeader

                    currentQuestion={currentQuestion}

                    totalQuestions={interview.questions.length}

                />

                <div className="my-8">

                    <ProgressBar

                        currentQuestion={currentQuestion}

                        totalQuestions={interview.questions.length}

                    />

                </div>

                <div className="grid gap-8 lg:grid-cols-2">

                    <CameraView

                        videoRef={videoRef}

                    />

                    <div className="space-y-6">

                        <QuestionCard

                            question={question.question}

                        />

                        <TranscriptBox

                            transcript={transcript}

                        />

                        <button
                            onClick={() => finishAnswer()}
                            className="mt-4 w-full rounded-xl bg-cyan-600 py-3 text-lg font-semibold text-white hover:bg-cyan-700"
                        >
                            Finish Answer
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}
