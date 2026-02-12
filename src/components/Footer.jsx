import { Eye, Gem, Github, Linkedin, Mail, Download, Heart, ArrowRight } from 'lucide-react'
import { useLang } from '../i18n'

export default function Footer() {
    const { t } = useLang()

    return (
        <footer className="pt-20 pb-8 bg-bg-deep border-t border-white/5 relative overflow-hidden" id="download">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/3 rounded-full blur-[140px]" />
            </div>

            <div className="container-padded relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">

                    {/* Brand — 4 cols */}
                    <div className="md:col-span-4 space-y-5">
                        <a href="#" className="flex items-center gap-2.5 group">
                            <div className="relative flex items-center justify-center w-10 h-10 bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/15 transition-all">
                                <Eye className="w-5 h-5 text-emerald-400" />
                                <Gem className="w-3 h-3 text-blue-400 absolute -bottom-0.5 -right-0.5" />
                            </div>
                            <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-white tracking-tight">Eye Gem</span>
                        </a>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            AI-powered eye health diagnostics. Secure, fast, and accessible to everyone.
                        </p>
                        <div className="flex gap-3">
                            <SocialLink icon={Github} href="#" />
                            <SocialLink icon={Linkedin} href="#" />
                            <SocialLink icon={Mail} href="#" />
                        </div>
                    </div>

                    {/* Links — 2 cols */}
                    <div className="md:col-span-2">
                        <h4 className="font-bold text-white mb-5 text-xs uppercase tracking-[0.15em]">Navigation</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: t('nav_problem'), href: '#problem' },
                                { label: t('nav_solution'), href: '#solution' },
                                { label: t('nav_demo'), href: '#demo' },
                                { label: t('nav_team'), href: '#team' },
                            ].map((l) => (
                                <li key={l.href}>
                                    <a href={l.href} className="text-gray-500 hover:text-emerald-400 text-sm transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-white/10" />
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal — 2 cols */}
                    <div className="md:col-span-2">
                        <h4 className="font-bold text-white mb-5 text-xs uppercase tracking-[0.15em]">Legal</h4>
                        <ul className="space-y-2.5">
                            {["Privacy Policy", "Terms of Service", "Medical Disclaimer"].map(l => (
                                <li key={l}>
                                    <a href="#" className="text-gray-500 hover:text-emerald-400 text-sm transition-colors duration-300">
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Download CTA — 4 cols */}
                    <div className="md:col-span-4">
                        <h4 className="font-bold text-white mb-5 text-xs uppercase tracking-[0.15em]">Get the App</h4>
                        <p className="text-gray-500 text-sm mb-4">Start your eye health journey today.</p>
                        <button className="w-full bg-white text-black font-bold py-3.5 rounded-xl flex items-center justify-center gap-2.5 hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] mb-3 text-sm">
                            <Download className="w-4 h-4" />
                            {t('hero_btn_download')}
                        </button>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                            <ArrowRight className="w-3 h-3 text-emerald-500" />
                            V1.0 — Android 10+
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-gray-600">{t('footer_copy')}</p>
                    <p className="text-xs text-gray-600 flex items-center gap-1.5">
                        <Heart className="w-3 h-3 text-red-400 fill-red-400" />
                        {t('footer_made')}
                    </p>
                </div>
            </div>
        </footer>
    )
}

function SocialLink({ icon: Icon, href }) {
    return (
        <a href={href} className="w-10 h-10 rounded-xl bg-white/4 flex items-center justify-center hover:bg-emerald-500 transition-all duration-300 group border border-white/5 hover:border-emerald-500">
            <Icon className="w-4 h-4 text-gray-500 group-hover:text-black transition-colors" />
        </a>
    )
}
