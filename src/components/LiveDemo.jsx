import { motion } from 'framer-motion'
import { Play, ExternalLink, ScanEye, Activity, FileText } from 'lucide-react'
import { useLang } from '../i18n'

export default function LiveDemo() {
    const { t } = useLang()

    const screens = [
        { label: t('showcase_screen1'), icon: ScanEye, color: 'text-emerald-400' },
        { label: t('showcase_screen2'), icon: Activity, color: 'text-blue-400' },
        { label: t('showcase_screen3'), icon: FileText, color: 'text-purple-400' },
    ]

    return (
        <section id="demo" className="py-28 bg-bg-void relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/4 rounded-full blur-[160px]" />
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
                        {t('demo_title')}{' '}
                        <span className="text-gradient">{t('demo_title_accent')}</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">{t('demo_subtitle')}</p>
                </motion.div>

                {/* Demo Video Frame */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-4xl mb-12"
                >
                    <div className="relative rounded-2xl border border-white/6 bg-white/[0.015] backdrop-blur-sm overflow-hidden shadow-2xl">
                        {/* Browser bar */}
                        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                            </div>
                            <div className="flex-1 mx-4 px-4 py-1.5 rounded-lg bg-white/4 border border-white/5 text-xs text-gray-500 font-mono">
                                eye-gem.app/demo
                            </div>
                        </div>

                        {/* Video area */}
                        <div className="relative aspect-video bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
                            {/* Grid overlay */}
                            <div className="absolute inset-0 bg-grid-pattern opacity-30" />

                            {/* Light beams */}
                            <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />
                            <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />

                            {/* Center play button */}
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative z-10 w-24 h-24 rounded-full bg-white/8 backdrop-blur-md border border-white/15 flex items-center justify-center group cursor-pointer"
                            >
                                <div className="absolute inset-0 rounded-full border border-emerald-500/30 animate-[ping_2.5s_ease-out_infinite]" />
                                <Play className="w-10 h-10 text-emerald-400 fill-emerald-400 ml-1 group-hover:scale-110 transition-transform" />
                            </motion.button>

                            {/* Bottom gradient */}
                            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950 to-transparent" />

                            {/* Caption */}
                            <div className="absolute bottom-6 left-0 right-0 text-center">
                                <p className="text-gray-500 text-sm">{t('demo_caption')}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Showcase screens */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mb-10"
                >
                    <p className="text-center text-sm font-bold text-gray-500 uppercase tracking-[0.15em] mb-6">
                        {t('showcase_title')} {t('showcase_title_accent')}
                    </p>
                    <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
                        {screens.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 cursor-default"
                            >
                                <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
                                <p className="text-xs font-semibold text-gray-400">{s.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Figma Link */}
                <div className="text-center">
                    <motion.a
                        href="#"
                        whileHover={{ scale: 1.03 }}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/4 border border-white/8 text-sm font-semibold text-gray-300 hover:text-white hover:border-white/15 transition-all duration-300"
                    >
                        <ExternalLink className="w-4 h-4" />
                        {t('demo_figma')}
                    </motion.a>
                </div>
            </div>
        </section>
    )
}
