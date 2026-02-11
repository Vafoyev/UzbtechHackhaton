import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Stats() {
    const stats = [
        { label: "Scans Completed", value: 10000, suffix: "+", color: "text-emerald-400" },
        { label: "Trusting Doctors", value: 50, suffix: "+", color: "text-blue-400" },
        { label: "User Rating", value: 4.9, suffix: "/5", color: "text-yellow-400", isDecimal: true },
        { label: "Accuracy Rate", value: 99, suffix: "%", color: "text-purple-400" },
    ]

    return (
        <section className="py-32 bg-bg-void relative overflow-hidden border-b border-white/5">
            <div className="container-padded relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20">
                    {stats.map((stat, index) => (
                        <Counter key={index} stat={stat} />
                    ))}
                </div>
            </div>

            {/* Background glow for Stats */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-40 bg-emerald-500/5 blur-[120px] -z-10" />
        </section>
    )
}

function Counter({ stat }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (isInView) {
            let start = 0
            const end = stat.value
            const duration = 2000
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
        <div ref={ref} className="text-center group cursor-default">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-6"
            >
                <span className={`text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-heading)] ${stat.color} drop-shadow-2xl tracking-tight`}>
                    {stat.isDecimal ? count.toFixed(1) : Math.floor(count)}
                    {stat.suffix}
                </span>
            </motion.div>
            <p className="text-gray-400 text-sm md:text-base font-bold uppercase tracking-[0.2em]">{stat.label}</p>
        </div>
    )
}
