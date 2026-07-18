import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
    return (
        <section className="relative overflow-hidden bg-slate-950 py-28">

            {/* Background Glow */}
            <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-5xl px-6">

                <div className="rounded-[40px] border border-slate-800 bg-slate-900/70 p-14 text-center backdrop-blur-xl">

                    <span className="rounded-full bg-cyan-500/20 px-5 py-2 text-sm font-semibold text-cyan-400">
                        🚀 Ready to Practice?
                    </span>

                    <h2 className="mt-8 text-5xl font-bold text-white lg:text-6xl">
                        Ace Your Next Interview
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                        Upload your resume, experience a realistic AI interview,
                        receive personalized feedback, and improve your confidence
                        before your actual interview.
                    </p>

                    <motion.button
                        whileHover={{
                            scale: 1.05,
                        }}
                        whileTap={{
                            scale: 0.97,
                        }}
                        className="group mt-12 inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-cyan-600"
                    >
                        🚀 Start AI Interview

                        <ArrowRight
                            size={22}
                            className="transition group-hover:translate-x-1"
                        />
                    </motion.button>

                </div>

            </div>

        </section>
    );
}