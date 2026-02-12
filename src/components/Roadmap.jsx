import { motion } from 'framer-motion'
import { Rocket, Users, Apple, Globe, CheckCircle } from 'lucide-react'
import { useLang } from '../i18n'

export default function Roadmap() {
    const { t } = useLang()

    const phases = [
        {
            title: t('road_1_title'),
            date: t('road_1_date'),
            desc: t('road_1_desc'),
            icon: Rocket,
            color: 'emerald',
            isCurrent: true,
        },
        {
            title: t('road_2_title'),
            date: t('road_2_date'),
            desc: t('road_2_desc'),
            icon: Users,
            color: 'blue',
            isCurrent: false,
        },
        {
            title: t('road_3_title'),
            date: t('road_3_date'),
            desc: t('road_3_desc'),
            icon: Apple,
            color: 'purple',
            isCurrent: false,
        },
        {
            title: t('road_4_title'),
            date: t('road_4_date'),
            desc: t('road_4_desc'),
            icon: Globe,
            color: 'amber',
            isCurrent: false,
        },
    ]

    const colorMap = {
        emerald: {
            bg: 'bg-emerald-500/10', border: 'border-emerald-500/25', text: 'text-emerald-400',
            lineBg: 'bg-emerald-500', dotGlow: 'shadow-[0_0_16px_rgba(16,185,129,0.4)]',
        },
        blue: {
            bg: 'bg-blue-500/10', border: 'border-blue-500/25', text: 'text-blue-400',
            lineBg: 'bg-blue-500', dotGlow: 'shadow-[0_0_16px_rgba(59,130,246,0.4)]',
        },
        purple: {
            bg: 'bg-purple-500/10', border: 'border-purple-500/25', text: 'text-purple-400',
            lineBg: 'bg-purple-500', dotGlow: 'shadow-[0_0_16px_rgba(139,92,246,0.4)]',
        },
        amber: {
            bg: 'bg-amber-500/10', border: 'border-amber-500/25', text: 'text-amber-400',
            lineBg: 'bg-amber-500', dotGlow: 'shadow-[0_0_16px_rgba(245,158,11,0.4)]',
        },
    }

    return (
        <section className="py-28 bg-bg-void relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-purple-500/3 rounded-full blur-[160px]" />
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
                        {t('road_title')}{' '}
                        <span className="text-gradient">{t('road_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('road_subtitle')}</p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Connecting line - desktop */}
                    <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-emerald-500/20 via-blue-500/20 via-purple-500/20 to-amber-500/10" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {phases.map((p, i) => {
                            const c = colorMap[p.color]
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ delay: i * 0.12, duration: 0.6 }}
                                    className="relative text-center"
                                >
                                    {/* Timeline dot */}
                                    <div className="hidden md:flex mx-auto mb-8 relative justify-center">
                                        <div className={`w-6 h-6 rounded-full ${c.lineBg} ${c.dotGlow} border-4 border-bg-void z-10 relative`}>
                                            {p.isCurrent && (
                                                <div className={`absolute inset-0 rounded-full ${c.lineBg} animate-ping opacity-40`} />
                                            )}
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500 group">
                                        {/* Current badge */}
                                        {p.isCurrent && (
                                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                                                <CheckCircle className="w-3 h-3 text-emerald-400" />
                                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{t('road_current')}</span>
                                            </div>
                                        )}

                                        {/* Icon */}
                                        <div className={`w-14 h-14 mx-auto rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110`}>
                                            <p.icon className={`w-7 h-7 ${c.text}`} />
                                        </div>

                                        {/* Content */}
                                        <p className={`text-xs font-bold ${c.text} uppercase tracking-wider mb-2`}>{p.date}</p>
                                        <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
