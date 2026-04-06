'use client'

import { ArrowRight } from 'lucide-react'

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background */}
            {/* <div className="hero-animated-bg">
                <div className="orb orb-1 animate-morph"></div>
                <div className="orb orb-2 animate-morph"></div>
                <div className="orb orb-3 animate-morph"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-white"></div>
            </div> */}

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="slide-in-up visible">
                    <div className="inline-block mb-6 px-6 py-2 rounded-full glass-card bg-white/50 text-[#25237b] font-semibold text-sm tracking-wide uppercase animate-float backdrop-blur-sm">
                        Welcome to the Future of Finance
                    </div>
                </div>
                
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
                    <span className="block text-reveal slide-in-up visible" style={{animationDelay: '0.2s'}}>
                        <span className="gradient-text">Revolutionizing</span>
                    </span>
                    <span className="block text-reveal slide-in-up visible mt-2" style={{animationDelay: '0.4s'}}>
                        <span className="text-gray-900">Technology,</span>
                    </span>
                    <span className="block text-reveal slide-in-up visible mt-2" style={{animationDelay: '0.6s'}}>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b0303] to-[#25237b]">Easier Finance</span>
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto slide-in-up visible" style={{animationDelay: '0.8s'}}>
                    Empowering businesses with cutting-edge fintech solutions that transform how you manage, invest, and grow your wealth.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center slide-in-up visible mb-10" style={{animationDelay: '1s'}}>
                    <a href="#services" className="btn-primary text-white px-10 py-4 rounded-full font-bold text-lg hover-target group flex items-center gap-3 transition-all">
                        Explore Solutions
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </a>
                    <a href="#about" className="border-2 border-[#25237b] text-[#25237b] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#25237b] hover:text-white transition-all hover-target">
                        Learn More
                    </a>
                </div>

                {/* Floating Elements */}
                {/* <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-br from-[#25237b] to-[#8b0303] rounded-2xl rotate-12 opacity-20 animate-spin-slow hidden lg:block"></div>
                <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-tr from-[#8b0303] to-[#25237b] rounded-full opacity-20 animate-float hidden lg:block"></div> */}
            </div>
        </section>
    )
}