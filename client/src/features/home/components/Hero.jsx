import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../../../common/animations/fadeIn";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-slate-950">
            {/* Background Glow */}

            <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

            <div className="absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[150px]" />

            <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[120px]" />
            <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-[1400px] flex-col items-center justify-between gap-12 px-6 py-12 lg:flex-row">

                <motion.div
  variants={fadeLeft}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  <HeroContent />
</motion.div>

                <motion.div
  variants={fadeRight}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  <HeroImage />
</motion.div>

            </div>
        </section>
    );
}