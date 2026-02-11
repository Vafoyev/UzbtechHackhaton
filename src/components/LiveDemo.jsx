import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function LiveDemo() {
    return (
        <section id="demo" className="py-32 bg-bg-deep relative overflow-hidden">
            <div className="container-padded relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold tracking-wide text-gray-300 mb-4">
                        Live Preview
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-heading)] leading-tight">See it in Action</h2>
                    <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">Watch how Eye Gem analyzes your vision metrics in real-time using nothing but your smartphone camera.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-5xl"
                >
                    {/* MacBook Frame */}
                    <div className="relative bg-gray-900 rounded-[2rem] border-4 border-gray-800 shadow-2xl overflow-hidden aspect-video group">
                        {/* Camera Dot */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-black z-20 border border-gray-700" />

                        {/* Screen Content */}
                        <div className="absolute inset-0 bg-gray-950 flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay" />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative w-28 h-28 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group/btn z-10"
                            >
                                <div className="absolute inset-0 rounded-full border border-emerald-500/50 animate-[ping_2s_linear_infinite]" />
                                <Play className="w-12 h-12 text-emerald-400 fill-emerald-400 ml-1 group-hover/btn:scale-110 transition-transform" />
                            </motion.button>
                        </div>

                        {/* Reflection */}
                        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
                    </div>

                    {/* Base */}
                    <div className="mx-auto w-[120%] h-5 bg-gray-800 rounded-b-xl opacity-60 blur-xl -mt-2 z-[-1]" />
                </motion.div>

            </div>
        </section>
    )
}
