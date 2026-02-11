import { Eye, Gem, Github, Twitter, Linkedin, Mail, Download, ArrowRight } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="pt-24 pb-12 bg-black border-t border-white/10 relative" id="footer">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Col 1: Brand */}
                    <div className="col-span-1 md:col-span-1 space-y-6">
                        <a href="#" className="flex items-center gap-2 group">
                            <div className="relative flex items-center justify-center w-10 h-10 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                <Eye className="w-5 h-5 text-emerald-400" />
                                <Gem className="w-3 h-3 text-blue-400 absolute -bottom-1 -right-1" />
                            </div>
                            <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-white tracking-tight">Eye Gem</span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering global vision health with cutting-edge AI diagnostics. Secure, fast, and accessible to everyone.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={Github} href="#" />
                            <SocialLink icon={Twitter} href="#" />
                            <SocialLink icon={Linkedin} href="#" />
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div className="col-span-1">
                        <h4 className="font-bold text-white mb-6 font-[family-name:var(--font-heading)] uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-3">
                            {["Home", "Features", "Live Demo", "Team"].map(l => (
                                <li key={l}><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300"><span className="w-1 h-1 rounded-full bg-emerald-500"></span>{l}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Legal */}
                    <div className="col-span-1">
                        <h4 className="font-bold text-white mb-6 font-[family-name:var(--font-heading)] uppercase tracking-wider text-sm">Legal</h4>
                        <ul className="space-y-3">
                            {["Privacy Policy", "Terms of Service", "Medical Disclaimer", "Cookie Policy"].map(l => (
                                <li key={l}><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm hover:underline">{l}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4: Download CTA */}
                    <div className="col-span-1">
                        <h4 className="font-bold text-white mb-6 font-[family-name:var(--font-heading)] uppercase tracking-wider text-sm">Get the App</h4>
                        <p className="text-gray-400 text-sm mb-4">Start your eye health journey today.</p>
                        <button className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/20 mb-4">
                            <Download className="w-4 h-4" /> Download APK
                        </button>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <ArrowRight className="w-3 h-3 text-emerald-500" /> V1.0 - Android 10+
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                    <p>© 2026 Eye Gem Inc. All rights reserved.</p>
                    <p>Designed by Unusual Team</p>
                </div>
            </div>
        </footer>
    )
}

function SocialLink({ icon: Icon, href }) {
    return (
        <a href={href} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-black transition-all duration-300 group border border-white/5">
            <Icon className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
        </a>
    )
}
