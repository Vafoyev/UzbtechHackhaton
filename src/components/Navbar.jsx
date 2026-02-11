import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Gem, Menu, X, Download, MessageCircle, Laptop, Users, Layers } from 'lucide-react'
import { useLang } from '../i18n'

export default function Navbar() {
    const { lang, setLang, t } = useLang()
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const links = [
        { label: t('nav_problem'), href: '#features', icon: Layers },
        { label: t('nav_solution'), href: '#how-it-works', icon: Laptop },
        { label: t('nav_demo'), href: '#demo', icon: MessageCircle },
        { label: t('nav_team'), href: '#footer', icon: Users },
    ]

    const langs = [
        { code: 'en', label: 'En' },
        { code: 'uz', label: "Uz" },
        { code: 'ru', label: 'Ru' },
    ]

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300 pointer-events-none`}
        >
            <div
                className={`pointer-events-auto flex items-center justify-between px-2 md:px-3 py-2 md:py-2.5 rounded-full transition-all duration-500 backdrop-blur-xl border border-white/10
        ${scrolled ? 'bg-black/80 shadow-[0_8px_32px_rgba(0,0,0,0.5)] scale-[0.98]' : 'bg-black/50 shadow-2xl scale-100'}`}
            >

                {/* Logo - Compact */}
                <a href="#" className="flex items-center gap-2 group min-w-max px-3 md:px-4">
                    <div className="relative flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-emerald-500/10 rounded-full border border-emerald-500/30 group-hover:bg-emerald-500/20 transition-all">
                        <Eye className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
                        <Gem className="w-2.5 h-2.5 md:w-3 md:h-3 text-blue-400 absolute -bottom-1 -right-1 animate-pulse" />
                    </div>
                    <span className="text-lg md:text-xl font-bold font-[family-name:var(--font-heading)] text-white tracking-tight hidden sm:block">
                        Eye Gem
                    </span>
                </a>

                {/* Desktop Links - Icons + Text */}
                <div className="hidden lg:flex items-center bg-white/5 rounded-full px-1 py-1 mx-2 md:mx-4 border border-white/5">
                    {links.map((l) => (
                        <a key={l.href} href={l.href} className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all relative group whitespace-nowrap">
                            <l.icon className="w-4 h-4 text-emerald-500/70 group-hover:text-emerald-400 transition-colors" />
                            {l.label}
                        </a>
                    ))}
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-2 md:gap-3 min-w-max px-2 md:px-3">
                    {/* Lang Switcher */}
                    <div className="hidden sm:flex items-center bg-white/5 rounded-full p-1 border border-white/5">
                        {langs.map((l) => (
                            <button
                                key={l.code}
                                onClick={() => setLang(l.code)}
                                className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full transition-all ${lang === l.code ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>

                    <a href="#download" className="bg-white text-black px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:bg-emerald-50 hover:scale-105 transition-all whitespace-nowrap">
                        <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">Download</span>
                        <span className="sm:hidden">App</span>
                    </a>

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center ml-2">
                        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white p-2 rounded-full hover:bg-white/10 transition-colors">
                            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-24 left-4 right-4 bg-gray-950/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col gap-4 pointer-events-auto shadow-2xl z-40 max-w-md mx-auto"
                    >
                        {links.map((l) => (
                            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                                    <l.icon className="w-5 h-5 text-gray-400 group-hover:text-emerald-400" />
                                </div>
                                <span className="text-lg font-bold text-gray-200 group-hover:text-white">{l.label}</span>
                            </a>
                        ))}

                        <div className="h-px bg-white/10 my-1" />

                        <div className="flex justify-between items-center p-2">
                            <span className="text-gray-400 text-sm font-medium">Tilni tanlang</span>
                            <div className="flex items-center bg-black/30 rounded-full p-1 border border-white/5">
                                {langs.map((l) => (
                                    <button key={l.code} onClick={() => setLang(l.code)} className={`text-xs uppercase font-bold px-3 py-1.5 rounded-full ${lang === l.code ? 'bg-emerald-500 text-black' : 'text-gray-400'}`}>{l.label}</button>
                                ))}
                            </div>
                        </div>
                        <a href="#download" className="bg-white text-black w-full py-3.5 rounded-xl text-center font-bold shadow-lg mt-2 text-base flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
                            <Download className="w-4 h-4" /> Download App
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
