import { motion, useInView } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'

export default function Stats() {
    const stats = [
        { label: "Scans Completed", value: 10000, suffix: "+", color: "from-emerald-400 to-emerald-600", glow: "shadow-emerald-500/20" },
        { label: "Trusting Doctors", value: 50, suffix: "+", color: "from-blue-400 to-blue-600", glow: "shadow-blue-500/20" },
        { label: "User Rating", value: 4.9, suffix: "/5", color: "from-amber-400 to-amber-600", glow: "shadow-amber-500/20", isDecimal: true },
        { label: "Accuracy Rate", value: 99, suffix: "%", color: "from-purple-400 to-purple-600", glow: "shadow-purple-500/20" },
    ]

    return (
        <section className="py-24 bg-bg-void relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-48 bg-emerald-500/3 blur-[140px]" />

            <div className="container-padded relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, index) => (
                        <Counter key={index} stat={stat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function Counter({ stat, index }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (isInView) {
            let start = 0
            const end = stat.value
            const duration = 2200
            const increment = end / (duration / 16)
            const timer = setInterval(() => {
                start += increment
                if (start >= end) {
                    setCount(end)
                    clearInterval(timer)
                } else {
                    setCount(start)
                }
            }, 16)
            return () => clearInterval(timer)
        }
    }, [isInView, stat.value])

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="relative text-center p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm group hover:border-white/10 transition-all duration-500"
        >
            {/* Inner glow on hover */}
            <div className={`absolute inset-0 rounded-2xl ${stat.glow} shadow-[inset_0_0_40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

            <div className="relative z-10">
                <span className={`text-4xl sm:text-5xl lg:text-6xl font-black font-[family-name:var(--font-heading)] bg-gradient-to-b ${stat.color} bg-clip-text text-transparent tracking-tight leading-none`}>
                    {stat.isDecimal ? count.toFixed(1) : Math.floor(count).toLocaleString()}
                    {stat.suffix}
                </span>
                <p className="mt-3 text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-[0.15em]">{stat.label}</p>
            </div>
        </motion.div>
    )
}
