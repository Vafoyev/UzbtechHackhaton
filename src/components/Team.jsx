import { motion } from 'framer-motion'
import { Code, Palette, Brain, Briefcase } from 'lucide-react'
import { useLang } from '../i18n'

export default function Team() {
    const { t } = useLang()

    const members = [
        {
            name: t('team_1_name'),
            role: t('team_1_role'),
            bio: t('team_1_bio'),
            icon: Code,
            color: 'emerald',
            initials: 'DV',
        },
        {
            name: t('team_2_name'),
            role: t('team_2_role'),
            bio: t('team_2_bio'),
            icon: Palette,
            color: 'blue',
            initials: 'AK',
        },
        {
            name: t('team_3_name'),
            role: t('team_3_role'),
            bio: t('team_3_bio'),
            icon: Brain,
            color: 'purple',
            initials: 'SR',
        },
        {
            name: t('team_4_name'),
            role: t('team_4_role'),
            bio: t('team_4_bio'),
            icon: Briefcase,
            color: 'amber',
            initials: 'NS',
        },
    ]

    const colorMap = {
        emerald: {
            gradient: 'from-emerald-500 to-teal-600',
            bg: 'bg-emerald-500/8',
            border: 'border-emerald-500/20',
            text: 'text-emerald-400',
            ring: 'ring-emerald-500/20',
        },
        blue: {
            gradient: 'from-blue-500 to-indigo-600',
            bg: 'bg-blue-500/8',
            border: 'border-blue-500/20',
            text: 'text-blue-400',
            ring: 'ring-blue-500/20',
        },
        purple: {
            gradient: 'from-purple-500 to-violet-600',
            bg: 'bg-purple-500/8',
            border: 'border-purple-500/20',
            text: 'text-purple-400',
            ring: 'ring-purple-500/20',
        },
        amber: {
            gradient: 'from-amber-500 to-orange-600',
            bg: 'bg-amber-500/8',
            border: 'border-amber-500/20',
            text: 'text-amber-400',
            ring: 'ring-amber-500/20',
        },
    }

    return (
        <section id="team" className="py-28 bg-bg-deep relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/4 rounded-full blur-[160px]" />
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
                    <h2 className="section-title text-white mb-4">
                        {t('team_title')}{' '}
                        <span className="text-gradient">{t('team_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('team_subtitle')}</p>
                </motion.div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {members.map((m, i) => {
                        const c = colorMap[m.color]
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="glass-card p-6 rounded-2xl text-center group"
                            >
                                {/* Avatar */}
                                <div className="relative mx-auto mb-5">
                                    <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white text-xl font-black shadow-lg transition-all duration-500 group-hover:rounded-xl group-hover:scale-105`}>
                                        {m.initials}
                                    </div>
                                    {/* Role icon */}
                                    <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-lg ${c.bg} border ${c.border} flex items-center justify-center shadow-md`}>
                                        <m.icon className={`w-4 h-4 ${c.text}`} />
                                    </div>
                                </div>

                                {/* Info */}
                                <h3 className="text-base font-bold text-white mb-1">{m.name}</h3>
                                <p className={`text-sm font-semibold ${c.text} mb-3`}>{m.role}</p>
                                <p className="text-gray-500 text-xs leading-relaxed">{m.bio}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
