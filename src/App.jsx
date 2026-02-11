import { LangProvider } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Stats from './components/Stats'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import LiveDemo from './components/LiveDemo'
import Footer from './components/Footer'

export default function App() {
    return (
        <LangProvider>
            <div className="min-h-screen bg-bg-void text-white selection:bg-emerald-500/30 selection:text-emerald-200">
                <Navbar />
                <main>
                    <Hero />
                    <Partners />
                    <Stats />
                    <Features />
                    <HowItWorks />
                    <LiveDemo />
                </main>
                <Footer />

                {/* Global Ambient Glow */}
                <div className="fixed top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-50 mix-blend-overlay" />
            </div>
        </LangProvider>
    )
}
