import { LangProvider } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Stats from './components/Stats'
import Features from './components/Features'
import Solution from './components/Solution'
import HowItWorks from './components/HowItWorks'
import LiveDemo from './components/LiveDemo'
import Team from './components/Team'
import Roadmap from './components/Roadmap'
import Footer from './components/Footer'

export default function App() {
    return (
        <LangProvider>
            <div className="min-h-screen bg-bg-void text-white">
                <Navbar />
                <main>
                    <Hero />
                    <Partners />
                    <Stats />
                    <Features />
                    <Solution />
                    <HowItWorks />
                    <LiveDemo />
                    <Team />
                    <Roadmap />
                </main>
                <Footer />
            </div>
        </LangProvider>
    )
}
