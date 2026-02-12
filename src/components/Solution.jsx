import { motion } from 'framer-motion'
import { Zap, Shield, Smartphone } from 'lucide-react'
import { useLang } from '../i18n'

export default function Solution() {
    const { t } = useLang()

    const features = [
        {
            icon: Zap,
            title: t('solution_f1_title'),
            desc: t('solution_f1_desc'),
            color: 'emerald',
            gradient: 'from-emerald-500 to-teal-600',
        },
        {
            icon: Shield,
            title: t('solution_f2_title'),
            desc: t('solution_f2_desc'),
            color: 'blue',
            gradient: 'from-blue-500 to-indigo-600',
        },
        {
            icon: Smartphone,
            title: t('solution_f3_title'),
            desc: t('solution_f3_desc'),
            color: 'purple',
            gradient: 'from-purple-500 to-violet-600',
        },
    ]

    const colorMap = {
        emerald: {
            bg: 'bg-emerald-500/8',
            border: 'border-emerald-500/15',
            text: 'text-emerald-400',
            glow: 'group-hover:shadow-emerald-500/10',
        },
        blue: {
            bg: 'bg-blue-500/8',
            border: 'border-blue-500/15',
            text: 'text-blue-400',
            glow: 'group-hover:shadow-blue-500/10',
        },
        purple: {
            bg: 'bg-purple-500/8',
            border: 'border-purple-500/15',
            text: 'text-purple-400',
            glow: 'group-hover:shadow-purple-500/10',
        },
    }

    return (
        <section id="solution" className="py-28 bg-bg-void relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-[-5%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[160px]" />
                <div className="absolute top-0 right-[-5%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px]" />
            </div>

            <div className="container-padded relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 max-w-2xl mx-auto"
                >
                    <p className="text-sm font-bold text-emerald-400/80 uppercase tracking-[0.2em] mb-4">💡 {t('nav_solution')}</p>
                    <h2 className="section-title text-white mb-4">
                        {t('solution_title')}{' '}
                        <span className="text-gradient">{t('solution_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('solution_subtitle')}</p>
                </motion.div>

                {/* Solution Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((f, i) => {
                        const c = colorMap[f.color]
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.12, duration: 0.6 }}
                                className={`glass-card p-8 rounded-2xl group cursor-default ${c.glow} hover:shadow-2xl`}
                            >
                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${c.bg} border ${c.border} transition-all duration-500 group-hover:scale-110`}>
                                    <f.icon className={`w-8 h-8 ${c.text}`} />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors duration-300">
                                    {f.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {f.desc}
                                </p>

                                {/* Bottom accent line */}
                                <div className={`mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${f.gradient} opacity-40 group-hover:opacity-100 group-hover:w-20 transition-all duration-500`} />
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
