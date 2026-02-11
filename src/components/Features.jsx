import { motion } from 'framer-motion'
import { ScanEye, ShieldCheck, Brain, Zap, Activity, Smartphone } from 'lucide-react'

export default function Features() {
    const features = [
        {
            title: "AI Diagnosis",
            desc: "Instant breakdown of eye conditions with 99.8% clinical accuracy.",
            icon: Brain,
            color: "emerald"
        },
        {
            title: "Real-time Scan",
            desc: "Live camera analysis detects issues in under 2 seconds.",
            icon: ScanEye,
            color: "blue"
        },
        {
            title: "Secure Health Data",
            desc: "End-to-end encrypted medical reports stored locally on your device.",
            icon: ShieldCheck,
            color: "purple"
        }
    ]

    // Colors for dynamic styling
    const colors = {
        emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10 shadow-emerald-500/20",
        blue: "text-blue-400 border-blue-500/30 bg-blue-500/10 shadow-blue-500/20",
        purple: "text-purple-400 border-purple-500/30 bg-purple-500/10 shadow-purple-500/20",
    }

    return (
        <section id="features" className="py-24 bg-bg-deep relative">
            <div className="container mx-auto px-6 relative z-10">

                <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white">
                        Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Eye Gem?</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Advanced medical AI technology, simplified for everyone.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.15 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className={`bg-slate-800/50 backdrop-blur-lg p-8 rounded-2xl border border-white/5 hover:border-${f.color}-500/50 transition-all duration-300 group shadow-lg hover:shadow-2xl`}
                        >
                            <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md border ${colors[f.color].replace('text-', 'border-').split(' ')[1]} ${colors[f.color].split(' ')[2]} transition-transform group-hover:scale-110 duration-500`}>
                                <f.icon className={`w-8 h-8 ${colors[f.color].split(' ')[0]}`} />
                            </div>

                            <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-3 group-hover:text-emerald-400 transition-colors">
                                {f.title}
                            </h3>
                            <p className="text-gray-300 leading-relaxed">
                                {f.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
