'use client'

import { useEffect, useRef } from 'react'
import { Users } from 'lucide-react'
import Image from 'next/image'
import technology from '../assets/images/technology.jpeg'

export default function Vision() {
    const sectionRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.1 }
        )

        const elements = sectionRef.current?.querySelectorAll('.scroll-trigger')
        elements?.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    const stats = [
        { number: "10M+", label: "Transactions Daily" },
        { number: "99.9%", label: "Uptime Guaranteed" },
        { number: "150+", label: "Countries Served" },
        { number: "$2B+", label: "Assets Protected" }
    ]

    return (
        <section ref={sectionRef} id="about" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="scroll-trigger slide-in-left">
                        <div className="relative">
                            <div className="absolute inset-0 gradient-bg rounded-3xl transform rotate-3 opacity-20 animate-morph"></div>
                            <div className="relative rounded-3xl shadow-2xl w-full h-[500px] overflow-hidden">
                                <Image 
                                    src={technology} 
                                    alt="TechreSol Vision" 
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 animate-float hidden md:block">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center">
                                        <Users className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold gradient-text">500K+</p>
                                        <p className="text-sm text-gray-600">Active Users</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="scroll-trigger slide-in-right">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Our <span className="gradient-text">Vision</span>
                        </h2>
                        <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                            At TechreSol, we envision a world where financial technology breaks down barriers, creating inclusive opportunities for everyone. We believe in democratizing access to sophisticated financial tools that were once reserved for only the largest institutions.
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Our mission is to bridge the gap between traditional banking and modern technology, delivering seamless, secure, and intelligent financial solutions that empower businesses and individuals to achieve their dreams.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="border-l-4 border-[#25237b] pl-4 hover-target">
                                    <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.number}</p>
                                    <p className="text-gray-600">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}