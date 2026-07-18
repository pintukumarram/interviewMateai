import { motion } from "framer-motion";

export default function StepCard({
    number,
    icon: Icon,
    title,
    description,
}) {
    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.03,
            }}
            transition={{
                duration: 0.25,
            }}
            className="group relative rounded-3xl border border-slate-800 bg-slate-900/60 p-8 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_20px_60px_rgba(34,211,238,0.15)]"
        >
            <span className="absolute right-6 top-6 text-5xl font-bold text-slate-800">
                {number}
            </span>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                <Icon size={30} />
            </div>

            <h3 className="mt-8 text-2xl font-bold text-white">
                {title}
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
                {description}
            </p>
        </motion.div>
    );
}