import { motion } from 'framer-motion'
import { Download, Camera, Brain, Activity } from 'lucide-react'
import { useLang } from '../i18n'

export default function HowItWorks() {
    const { t } = useLang()

    const steps = [
        { num: "01", title: t('how_step1'), desc: t('how_step1_desc'), icon: Download, color: 'emerald' },
        { num: "02", title: t('how_step2'), desc: t('how_step2_desc'), icon: Camera, color: 'blue' },
        { num: "03", title: t('how_step3'), desc: t('how_step3_desc'), icon: Brain, color: 'purple' },
        { num: "04", title: t('how_step4'), desc: t('how_step4_desc'), icon: Activity, color: 'amber' },
    ]

    const colorMap = {
        emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/25', text: 'text-emerald-400', numBg: 'bg-emerald-500', dot: 'bg-emerald-400' },
        blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/25', text: 'text-blue-400', numBg: 'bg-blue-500', dot: 'bg-blue-400' },
        purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/25', text: 'text-purple-400', numBg: 'bg-purple-500', dot: 'bg-purple-400' },
        amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/25', text: 'text-amber-400', numBg: 'bg-amber-500', dot: 'bg-amber-400' },
    }

    return (
        <section id="how-it-works" className="py-28 bg-bg-deep relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-500/3 rounded-full blur-[160px]" />
                <div className="absolute inset-0 bg-grid-pattern opacity-50" />
            </div>

            <div className="container-padded relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 max-w-2xl mx-auto"
                >
                    <h2 className="section-title text-white mb-4">
                        {t('how_title')}{' '}
                        <span className="text-gradient">{t('how_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('how_subtitle')}</p>
                </motion.div>

                {/* Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((s, i) => {
                        const c = colorMap[s.color]
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.12, duration: 0.6 }}
                                className="relative group"
                            >
                                {/* Connection line (desktop only) */}
                                {i < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px bg-gradient-to-r from-white/8 to-transparent z-0" />
                                )}

                                {/* Card */}
                                <div className="relative p-7 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm text-center hover:border-white/10 transition-all duration-500 group-hover:bg-white/[0.04]">
                                    {/* Icon circle */}
                                    <div className="relative mx-auto mb-6">
                                        <div className={`w-20 h-20 mx-auto rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rounded-xl`}>
                                            <s.icon className={`w-9 h-9 ${c.text}`} />
                                        </div>
                                        {/* Step number */}
                                        <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-lg ${c.numBg} flex items-center justify-center text-xs font-black text-black shadow-lg`}>
                                            {s.num}
                                        </div>
                                    </div>

                                    {/* Text */}
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                                        {s.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {s.desc}
                                    </p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
