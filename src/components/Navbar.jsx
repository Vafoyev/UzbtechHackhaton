import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Gem, Menu, X, Download, AlertTriangle, Lightbulb, Tv, Users } from 'lucide-react'
import { useLang } from '../i18n'

export default function Navbar() {
    const { lang, setLang, t } = useLang()
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const links = [
        { label: t('nav_problem'), href: '#problem', icon: AlertTriangle },
        { label: t('nav_solution'), href: '#solution', icon: Lightbulb },
        { label: t('nav_demo'), href: '#demo', icon: Tv },
        { label: t('nav_team'), href: '#team', icon: Users },
    ]

    const langs = [
        { code: 'uz', label: "O'z" },
        { code: 'en', label: 'En' },
        { code: 'ru', label: 'Ru' },
    ]

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-4 md:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
        >
            <div className={`pointer-events-auto flex items-center justify-between px-2.5 md:px-3 py-2 md:py-2.5 rounded-2xl transition-all duration-500 backdrop-blur-2xl border
                ${scrolled
                    ? 'bg-black/85 border-white/6 shadow-[0_8px_40px_rgba(0,0,0,0.6)] scale-[0.97]'
                    : 'bg-black/50 border-white/8 shadow-2xl scale-100'
                }`}
            >

                {/* Logo */}
                <a href="#" className="flex items-center gap-2.5 group min-w-max px-3 md:px-4">
                    <div className="relative flex items-center justify-center w-9 h-9 bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/15 group-hover:border-emerald-500/30 transition-all duration-300">
                        <Eye className="w-5 h-5 text-emerald-400" />
                        <Gem className="w-2.5 h-2.5 text-blue-400 absolute -bottom-0.5 -right-0.5" />
                    </div>
                    <span className="text-lg font-bold font-[family-name:var(--font-heading)] text-white tracking-tight hidden sm:block">
                        Eye Gem
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center bg-white/4 rounded-xl px-1 py-1 mx-3 border border-white/4">
                    {links.map((l) => (
                        <a key={l.href} href={l.href}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium text-gray-400 hover:text-white hover:bg-white/8 transition-all duration-300 whitespace-nowrap"
                        >
                            <l.icon className="w-3.5 h-3.5 text-emerald-500/60 group-hover:text-emerald-400 transition-colors" />
                            {l.label}
                        </a>
                    ))}
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-2 md:gap-3 min-w-max px-2 md:px-3">
                    {/* Lang Switcher */}
                    <div className="hidden sm:flex items-center bg-white/4 rounded-lg p-0.5 border border-white/4">
                        {langs.map((l) => (
                            <button
                                key={l.code}
                                onClick={() => setLang(l.code)}
                                className={`text-[10px] uppercase font-bold px-2.5 py-1.5 rounded-md transition-all duration-300 ${lang === l.code
                                    ? 'bg-emerald-500 text-black shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                                    : 'text-gray-500 hover:text-white'
                                    }`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>

                    {/* Download Button */}
                    <a href="#download" className="bg-white text-black px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 shadow-[0_0_24px_rgba(255,255,255,0.15)] hover:shadow-[0_0_32px_rgba(16,185,129,0.3)] hover:bg-emerald-50 hover:scale-[1.03] transition-all duration-300 whitespace-nowrap">
                        <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">{t('nav_download')}</span>
                        <span className="sm:hidden">APK</span>
                    </a>

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center ml-1">
                        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white p-2 rounded-lg hover:bg-white/8 transition-colors">
                            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-2xl border border-white/8 rounded-2xl p-5 flex flex-col gap-2 pointer-events-auto shadow-2xl z-40 max-w-sm mx-auto"
                    >
                        {links.map((l) => (
                            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white/4 flex items-center justify-center group-hover:bg-emerald-500/15 transition-colors">
                                    <l.icon className="w-5 h-5 text-gray-500 group-hover:text-emerald-400 transition-colors" />
                                </div>
                                <span className="text-base font-semibold text-gray-300 group-hover:text-white transition-colors">{l.label}</span>
                            </a>
                        ))}

                        <div className="h-px bg-white/6 my-2" />

                        <div className="flex justify-between items-center px-2">
                            <span className="text-gray-500 text-sm font-medium">Til / Language</span>
                            <div className="flex items-center bg-white/4 rounded-lg p-0.5 border border-white/4">
                                {langs.map((l) => (
                                    <button key={l.code} onClick={() => setLang(l.code)}
                                        className={`text-xs uppercase font-bold px-3 py-1.5 rounded-md transition-all ${lang === l.code ? 'bg-emerald-500 text-black' : 'text-gray-500'}`}
                                    >
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <a href="#download" onClick={() => setMenuOpen(false)}
                            className="mt-2 bg-white text-black w-full py-3.5 rounded-xl text-center font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            {t('nav_download')}
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
