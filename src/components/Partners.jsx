import { motion } from 'framer-motion'
import { Handshake } from 'lucide-react'

export default function Partners() {
    const partners = [
        { name: "AIFU", src: "/assets/aifu-logo.svg" },
        { name: "Alibaba", src: "/assets/alibaba-logo.svg" },
        { name: "TopCEO", src: "/assets/topceo-logo.svg" },
        { name: "IT Park", src: "/assets/itpark-logo.svg" },
        { name: "Oliy Ta'lim Vazirligi", src: "/assets/minedu-logo.svg" },
        { name: "Mentalaba.uz", src: "/assets/mentalaba-logo.svg" },
        { name: "Oxus University", src: "/assets/oxus-logo.svg" },
        { name: "Karadeniz Teknik", src: "/assets/ktu-logo.svg" },
        { name: "Harbin University", src: "/assets/harbin-logo.svg" },
        { name: "Balıkesir Üniversitesi", src: "/assets/balikesir-logo.svg" },
    ]

    return (
        <section className="py-32 bg-bg-void border-b border-white/5 relative overflow-hidden">
            <div className="container-padded relative z-10">

                <div className="text-center mb-20">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/5 border border-white/10 mb-6">
                        <Handshake className="w-7 h-7 text-gray-400" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4 tracking-tight">
                        Tashkilotchilar va Hamkorlar
                    </h2>
                    <p className="text-gray-400 text-lg">Bizning loyihamizni qo'llab-quvvatlayotgan hamkorlar.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-12 gap-y-16 items-center justify-items-center opacity-80">
                    {partners.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ scale: 1.1 }}
                            className="w-full h-24 flex items-center justify-center group grayscale hover:grayscale-0 transition-all duration-300 relative"
                        >
                            {/* Fallback text if image missing, styled to look decent */}
                            <div className="hidden group-hover:block absolute -bottom-8 text-sm text-emerald-400 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                {p.name}
                            </div>

                            <img
                                src={p.src}
                                alt={p.name}
                                className="max-h-14 w-auto max-w-[160px] object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.style.display = 'none';
                                    // Fallback Text Logic
                                    const span = document.createElement('span');
                                    span.className = 'text-xl font-bold text-gray-500 group-hover:text-emerald-400 transition-colors text-center';
                                    span.innerText = p.name;
                                    e.target.parentNode.appendChild(span);
                                }}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
