import { motion } from 'framer-motion'
import { Download, Play, ShieldCheck, Zap, Activity } from 'lucide-react'
import { useLang } from '../i18n'

export default function Hero() {
    const { t } = useLang()

    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden">

            {/* Background Blobs - Massive & Glowing */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[120px] mix-blend-screen animate-blob opacity-60" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen animate-blob opacity-60" style={{ animationDelay: '2s' }} />

            <div className="container-padded relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                {/* Left: Text Content */}
                <div className="text-center lg:text-left space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold tracking-wider uppercase"
                    >
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#10b981]" />
                        Medical AI V1.0
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-5xl sm:text-6xl lg:text-8xl font-bold font-[family-name:var(--font-heading)] leading-[1.1] tracking-tight"
                    >
                        Save Your Vision <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 animate-shimmer bg-[length:200%_auto] pb-2">
                            with AI Power.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                        className="text-lg sm:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 leading-loose"
                    >
                        Eye Gem uses advanced computer vision to detect early signs of eye diseases instantly.
                        Trusted by doctors, powered by deep learning.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4"
                    >
                        <button className="btn-primary px-10 py-5 rounded-full text-lg font-bold flex items-center gap-3 w-full sm:w-auto justify-center group hover:scale-105 transition-all">
                            <Download className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                            Download APK
                        </button>
                        <button className="px-10 py-5 rounded-full text-lg font-semibold text-white border border-white/10 hover:bg-white/5 transition-all flex items-center gap-3 w-full sm:w-auto justify-center backdrop-blur-md hover:border-white/20">
                            <Play className="w-5 h-5 fill-white" />
                            Watch Demo
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                        className="pt-6 flex items-center gap-4 justify-center lg:justify-start text-sm font-medium text-gray-400"
                    >
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => <div key={i} className="w-10 h-10 rounded-full bg-gray-800 border-[3px] border-bg-void" />)}
                        </div>
                        <p className="tracking-wide">Joined by <span className="text-white font-bold">10k+ users</span></p>
                    </motion.div>
                </div>

                {/* Right: 3D Phone Mockup */}
                <motion.div
                    initial={{ opacity: 0, x: 50, rotateY: -20 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="relative perspective-1000 flex justify-center lg:justify-end"
                >
                    {/* Floating Badges with better positioning and blur */}
                    <FloatingBadge icon={ShieldCheck} text="99% Accuracy" color="emerald" position="top-10 -left-8" delay={0.5} />
                    <FloatingBadge icon={Zap} text="Instant Analysis" color="blue" position="bottom-32 -left-4" delay={1.5} />
                    <FloatingBadge icon={Activity} text="Real-time Stats" color="purple" position="top-40 -right-8" delay={2.5} />

                    {/* Phone Body with stronger shadow and glow */}
                    <div className="relative w-[320px] h-[640px] bg-black rounded-[3.5rem] border-[8px] border-gray-900 shadow-[0_0_80px_rgba(16,185,129,0.15)] overflow-hidden animate-float z-10">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-7 bg-black rounded-b-2xl z-20" />

                        {/* Screen Content - Simulated App UI */}
                        <div className="h-full w-full bg-gray-900 relative">
                            {/* App Header */}
                            <div className="h-28 bg-gradient-to-b from-gray-900 to-transparent p-6 pt-12 flex justify-between items-center">
                                <span className="text-white font-bold text-lg">Eye Gem</span>
                                <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
                            </div>

                            {/* Simulated Content with more breathing room */}
                            <div className="p-6 space-y-6">
                                <div className="w-full aspect-square rounded-3xl bg-gray-800 relative overflow-hidden group shadow-lg">
                                    <div className="absolute inset-0 bg-emerald-500/10 animate-pulse" />
                                    <div className="absolute top-1/2 left-0 w-full h-1 bg-emerald-500 blur-sm animate-[scan-line_3s_ease-in-out_infinite]" />
                                    <ScanGrid />
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-1 h-24 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/5" />
                                    <div className="flex-1 h-24 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/5" />
                                </div>
                                <div className="h-14 rounded-2xl bg-emerald-600/20 w-full animate-pulse border border-emerald-500/20" />
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}

function FloatingBadge({ icon: Icon, text, color, position, delay }) {
    const colors = {
        emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-emerald-500/20",
        blue: "bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-blue-500/20",
        purple: "bg-purple-500/10 border-purple-500/20 text-purple-400 shadow-purple-500/20",
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, type: "spring" }}
            className={`absolute ${position} z-20 backdrop-blur-xl border px-5 py-3 rounded-2xl flex items-center gap-3 shadow-xl ${colors[color]}`}
        >
            <div className={`p-1.5 rounded-full ${colors[color].split(' ')[0]} bg-opacity-30`}>
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold whitespace-nowrap tracking-wide">{text}</span>
        </motion.div>
    )
}

function ScanGrid() {
    return (
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
            {[...Array(36)].map((_, i) => (
                <div key={i} className="border border-emerald-500/30" />
            ))}
        </div>
    )
}
