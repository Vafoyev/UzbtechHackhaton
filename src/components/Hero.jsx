import { motion } from 'framer-motion'
import { Download, Play, Sparkles } from 'lucide-react'
import { useLang } from '../i18n'

export default function Hero() {
    const { t } = useLang()

    return (
        <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">

            {/* Background Orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-15%] left-[-8%] w-[600px] h-[600px] bg-emerald-500/12 rounded-full blur-[160px] animate-blob" />
                <div className="absolute bottom-[-15%] right-[-8%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] animate-blob" style={{ animationDelay: '3s' }} />
                <div className="absolute top-[40%] left-[45%] w-[350px] h-[350px] bg-purple-500/6 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '5s' }} />
                <div className="absolute inset-0 bg-grid-pattern" />
            </div>

            <div className="container-padded relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                {/* Left: Content */}
                <div className="text-center lg:text-left space-y-7">

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.6 }}
                        className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-emerald-500/8 border border-emerald-500/15 backdrop-blur-sm"
                    >
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 text-sm font-semibold tracking-wide">{t('hero_badge')}</span>
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[2.8rem] sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.08] tracking-tight"
                    >
                        {t('hero_title_1')}{' '}
                        <br className="hidden sm:block" />
                        <span className="text-gradient">{t('hero_title_2')}</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        className="text-lg sm:text-xl text-gray-400 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                    >
                        {t('hero_sub')}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2"
                    >
                        <button className="btn-primary px-8 py-4 rounded-2xl text-base flex items-center gap-3 w-full sm:w-auto justify-center group">
                            <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                            {t('hero_btn_download')}
                        </button>
                        <button className="btn-secondary px-8 py-4 rounded-2xl text-base flex items-center gap-3 w-full sm:w-auto justify-center">
                            <Play className="w-5 h-5 fill-white" />
                            {t('hero_btn_demo')}
                        </button>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="pt-4 flex items-center gap-5 justify-center lg:justify-start"
                    >
                        <div className="flex -space-x-3">
                            {['bg-emerald-600', 'bg-blue-600', 'bg-purple-600', 'bg-amber-600'].map((bg, i) => (
                                <div key={i} className={`w-10 h-10 rounded-full ${bg} border-[3px] border-bg-void flex items-center justify-center text-xs font-bold text-white/80`}>
                                    {['DV', 'AK', 'SR', 'NS'][i]}
                                </div>
                            ))}
                        </div>
                        <div className="text-sm text-gray-400">
                            <span className="text-white font-bold">Unusual Team</span>
                            <br />
                            <span className="text-xs text-gray-500">4 specialists</span>
                        </div>
                    </motion.div>
                </div>

                {/* Right: Animated Eye Iris */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    className="relative flex justify-center lg:justify-end"
                >
                    <AnimatedEyeIris t={t} />
                </motion.div>
            </div>
        </section>
    )
}

/* ═══════════ ANIMATED EYE IRIS ═══════════ */
function AnimatedEyeIris({ t }) {
    return (
        <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]">

            {/* Background glow */}
            <div className="absolute inset-[-30%] bg-emerald-500/8 rounded-full blur-[100px]" />
            <div className="absolute inset-[-15%] bg-blue-500/5 rounded-full blur-[80px]" />

            {/* Outer ring 1 — slow spin */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-emerald-500/15"
            >
                {/* Dot markers */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_16px_#10b981]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_#3b82f6]" />
            </motion.div>

            {/* Outer ring 2 — counter spin */}
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-5 sm:inset-6 rounded-full border border-white/5"
            >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_#8b5cf6]" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
            </motion.div>

            {/* Inner dashed ring */}
            <div className="absolute inset-10 sm:inset-12 rounded-full border border-dashed border-white/5" />

            {/* Iris container */}
            <div className="absolute inset-14 sm:inset-16 lg:inset-20 rounded-full overflow-hidden shadow-[0_0_80px_rgba(16,185,129,0.12)]"
                style={{ animation: 'iris-pulse 5s ease-in-out infinite' }}
            >
                {/* Iris base gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(circle,_#064e3b_0%,_#022c22_35%,_#0a0a0a_70%)]" />

                {/* Iris fiber texture */}
                <div className="absolute inset-0 opacity-30"
                    style={{
                        background: `repeating-conic-gradient(from 0deg, rgba(16,185,129,0.15) 0deg 1.5deg, transparent 1.5deg 8deg)`
                    }}
                />

                {/* Iris color ring */}
                <div className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle,_transparent_40%,_rgba(16,185,129,0.2)_50%,_transparent_65%)]" />

                {/* Blue accent */}
                <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_30%_40%,_rgba(59,130,246,0.15)_0%,_transparent_50%)]" />

                {/* Pupil */}
                <div className="absolute inset-[30%] rounded-full bg-black shadow-[inset_0_0_40px_rgba(16,185,129,0.12)]">
                    {/* Primary light reflection */}
                    <div className="absolute top-[15%] right-[18%] w-[24%] h-[24%] rounded-full bg-white/50 blur-[2px]" />
                    {/* Secondary reflection */}
                    <div className="absolute bottom-[25%] left-[22%] w-[12%] h-[12%] rounded-full bg-white/20 blur-[1px]" />
                </div>

                {/* Scan line */}
                <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                    style={{ animation: 'scan-line 3.5s ease-in-out infinite' }}
                />
            </div>

            {/* Floating Data Badges */}
            <FloatingBadge
                text={t('phone_vision')}
                value="9.5/10"
                position="top-4 -left-4 sm:top-2 sm:-left-8"
                delay={1}
                color="emerald"
            />
            <FloatingBadge
                text={t('phone_risk')}
                value={t('phone_risk_val')}
                position="bottom-16 -left-2 sm:bottom-12 sm:-left-6"
                delay={2}
                color="blue"
            />
            <FloatingBadge
                text={t('phone_overall')}
                value="✓"
                position="top-16 -right-2 sm:top-12 sm:-right-6"
                delay={1.5}
                color="purple"
            />
        </div>
    )
}

function FloatingBadge({ text, value, position, delay, color }) {
    const colorMap = {
        emerald: 'bg-emerald-500/8 border-emerald-500/20 shadow-emerald-500/10',
        blue: 'bg-blue-500/8 border-blue-500/20 shadow-blue-500/10',
        purple: 'bg-purple-500/8 border-purple-500/20 shadow-purple-500/10',
    }

    const textColor = {
        emerald: 'text-emerald-400',
        blue: 'text-blue-400',
        purple: 'text-purple-400',
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, type: "spring", stiffness: 150, damping: 15 }}
            className={`absolute ${position} z-20 backdrop-blur-xl border rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-xl ${colorMap[color]}`}
        >
            <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium leading-none mb-1">{text}</p>
                <p className={`text-sm font-bold ${textColor[color]} leading-none`}>{value}</p>
            </div>
        </motion.div>
    )
}
