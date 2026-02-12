import { motion } from 'framer-motion'
import { Monitor, Clock, UserX } from 'lucide-react'
import { useLang } from '../i18n'

export default function Problem() {
    const { t } = useLang()

    const problems = [
        {
            icon: Monitor,
            title: t('problem_1_title'),
            desc: t('problem_1_desc'),
            stat: t('problem_1_stat'),
            color: 'emerald',
            gradient: 'from-emerald-500/10 to-emerald-900/5',
            iconBg: 'bg-emerald-500/10 border-emerald-500/20',
            iconColor: 'text-emerald-400',
            statColor: 'text-emerald-400',
        },
        {
            icon: Clock,
            title: t('problem_2_title'),
            desc: t('problem_2_desc'),
            stat: t('problem_2_stat'),
            color: 'amber',
            gradient: 'from-amber-500/10 to-amber-900/5',
            iconBg: 'bg-amber-500/10 border-amber-500/20',
            iconColor: 'text-amber-400',
            statColor: 'text-amber-400',
        },
        {
            icon: UserX,
            title: t('problem_3_title'),
            desc: t('problem_3_desc'),
            stat: t('problem_3_stat'),
            color: 'red',
            gradient: 'from-red-500/10 to-red-900/5',
            iconBg: 'bg-red-500/10 border-red-500/20',
            iconColor: 'text-red-400',
            statColor: 'text-red-400',
        },
    ]

    return (
        <section id="problem" className="py-28 bg-bg-deep relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/4 rounded-full blur-[160px]" />
                <div className="absolute inset-0 bg-dots-pattern" />
            </div>

            <div className="container-padded relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 max-w-2xl mx-auto"
                >
                    <p className="text-sm font-bold text-red-400/80 uppercase tracking-[0.2em] mb-4">⚠️ {t('problem_title')}</p>
                    <h2 className="section-title text-white mb-4">
                        {t('problem_title')}{' '}
                        <span className="text-gradient-warm">{t('problem_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('problem_subtitle')}</p>
                </motion.div>

                {/* Problem Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {problems.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.12, duration: 0.6 }}
                            className={`relative p-7 rounded-2xl bg-gradient-to-br ${p.gradient} border border-white/5 backdrop-blur-sm group hover:border-white/10 transition-all duration-500`}
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 border ${p.iconBg} transition-transform duration-500 group-hover:scale-110`}>
                                <p.icon className={`w-7 h-7 ${p.iconColor}`} />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90 transition-colors">
                                {p.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-5">
                                {p.desc}
                            </p>

                            {/* Stat Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/40 border border-white/5">
                                <div className={`w-2 h-2 rounded-full ${p.statColor.replace('text-', 'bg-')} animate-pulse`} />
                                <span className={`text-sm font-bold ${p.statColor}`}>{p.stat}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
