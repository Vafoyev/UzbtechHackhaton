import { motion } from 'framer-motion'
import { Handshake } from 'lucide-react'
import { useLang } from '../i18n'

export default function Partners() {
    const { t } = useLang()

    const partners = [
        { name: "AIFU", accent: "emerald" },
        { name: "Alibaba Cloud", accent: "orange" },
        { name: "TopCEO", accent: "blue" },
        { name: "IT Park", accent: "emerald" },
        { name: "Oliy Ta'lim Vazirligi", accent: "purple" },
        { name: "Mentalaba.uz", accent: "cyan" },
        { name: "Oxus University", accent: "blue" },
        { name: "Karadeniz Teknik", accent: "red" },
        { name: "Harbin University", accent: "amber" },
        { name: "Balıkesir Üniversitesi", accent: "green" },
    ]

    const accentColors = {
        emerald: 'from-emerald-400/20 to-emerald-600/5 border-emerald-500/15 text-emerald-400',
        orange: 'from-orange-400/20 to-orange-600/5 border-orange-500/15 text-orange-400',
        blue: 'from-blue-400/20 to-blue-600/5 border-blue-500/15 text-blue-400',
        purple: 'from-purple-400/20 to-purple-600/5 border-purple-500/15 text-purple-400',
        cyan: 'from-cyan-400/20 to-cyan-600/5 border-cyan-500/15 text-cyan-400',
        red: 'from-red-400/20 to-red-600/5 border-red-500/15 text-red-400',
        amber: 'from-amber-400/20 to-amber-600/5 border-amber-500/15 text-amber-400',
        green: 'from-green-400/20 to-green-600/5 border-green-500/15 text-green-400',
    }

    // Duplicate for infinite scroll
    const allPartners = [...partners, ...partners]

    return (
        <section className="py-20 bg-bg-void border-y border-white/4 relative overflow-hidden">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-emerald-500/4 rounded-full blur-[120px]" />
            </div>

            <div className="container-padded relative z-10 mb-10">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/4 border border-white/6 mb-5">
                        <Handshake className="w-6 h-6 text-gray-500" />
                    </div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-[0.2em]">
                        Tashkilotchilar va Hamkorlar
                    </p>
                </motion.div>
            </div>

            {/* Marquee */}
            <div className="relative">
                {/* Left fade */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-void to-transparent z-10 pointer-events-none" />
                {/* Right fade */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-void to-transparent z-10 pointer-events-none" />

                <div className="overflow-hidden">
                    <div className="marquee-track">
                        {allPartners.map((p, i) => {
                            const colors = accentColors[p.accent] || accentColors.emerald
                            return (
                                <div
                                    key={`${p.name}-${i}`}
                                    className={`flex-shrink-0 mx-3 px-8 py-5 rounded-2xl bg-gradient-to-br ${colors} border backdrop-blur-sm cursor-default transition-all duration-300 hover:scale-105`}
                                >
                                    <span className="text-base font-bold whitespace-nowrap tracking-tight">{p.name}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
