import {
  FileText,
  Bot,
  Mic,
  BarChart3,
  Zap,
  TrendingUp,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: FileText,
    title: "Resume Based Questions",
    description:
      "Interview questions are generated from your uploaded resume, projects, and technical skills.",
  },
  {
    icon: Bot,
    title: "AI Interviewer",
    description:
      "Experience a realistic AI interviewer that behaves like a technical interviewer.",
  },
  {
    icon: Mic,
    title: "Voice Conversation",
    description:
      "Speak naturally during the interview just like a real face-to-face interview.",
  },
  {
    icon: BarChart3,
    title: "Instant Feedback",
    description:
      "Receive AI-generated strengths, weaknesses, and improvement suggestions.",
  },
  {
    icon: Zap,
    title: "15-Min Mock Interview",
    description:
      "Practice time-bound interviews that simulate real company interview rounds.",
  },
  {
    icon: TrendingUp,
    title: "Performance Analytics",
    description:
      "Track interview history, scores, confidence level, and improvement over time.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 py-24"
    >
      <div className="mx-auto max-w-[1400px] px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Why Choose InterviewMate?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Practice AI-powered interviews that are personalized,
            interactive, and designed to improve your confidence.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
}