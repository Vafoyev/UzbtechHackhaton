import { motion } from 'framer-motion'
import { Download, ScanEye, FileText } from 'lucide-react'

export default function HowItWorks() {
    const steps = [
        { num: "01", title: "Download App", desc: "Get Eye Gem from our website or the Google Play Store.", icon: Download },
        { num: "02", title: "Scan Your Eye", desc: "Position your camera 5cm from your eye. Our AI guides you.", icon: ScanEye },
        { num: "03", title: "Instant Report", desc: "Receive a comprehensive analysis in under 3 seconds.", icon: FileText }
    ]

    return (
        <section id="how-it-works" className="py-32 relative overflow-hidden">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent -translate-y-1/2 hidden md:block" />

            <div className="container-padded relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-6">How it Works</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">Three simple steps to better vision. No medical equipment required.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {steps.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative text-center group bg-bg-void/50 backdrop-blur-sm p-8 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
                        >
                            <div className="w-24 h-24 mx-auto bg-bg-void border-2 border-emerald-500/20 rounded-full flex items-center justify-center mb-10 relative z-10 shadow-[0_0_30px_rgba(16,185,129,0.1)] group-hover:scale-110 group-hover:border-emerald-500/50 transition-all duration-500">
                                <s.icon className="w-10 h-10 text-emerald-400" />
                                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold border-4 border-bg-void shadow-lg">{s.num}</div>
                            </div>

                            <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-heading)]">{s.title}</h3>
                            <p className="text-gray-400 text-lg leading-relaxed">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
