import {
  Upload,
  ScanSearch,
  MessageSquareText,
  FileCheck,
} from "lucide-react";

import StepCard from "./StepCard";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Resume",
    description:
      "Upload your latest resume in PDF format. Our AI securely analyzes your skills, experience, and projects.",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "AI Resume Analysis",
    description:
      "The AI extracts your technical skills, work experience, education, and projects to generate personalized questions.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Face-to-Face Interview",
    description:
      "Practice a realistic AI interview with voice interaction and resume-based technical & HR questions.",
  },
  {
    number: "04",
    icon: FileCheck,
    title: "Detailed Feedback",
    description:
      "Receive performance analysis, communication tips, confidence score, and improvement suggestions.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-950 py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Process
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            How InterviewMate Works
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400">
            Get interview-ready in just four simple steps.
          </p>

        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-4">

          {steps.map((step) => (
            <StepCard
              key={step.number}
              {...step}
            />
          ))}

        </div>

      </div>
    </section>
  );
}