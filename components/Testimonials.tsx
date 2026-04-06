'use client'

import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'

export default function Testimonials() {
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

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "CEO, FinStart Inc",
            content: "TechreSol transformed how we handle our company finances. The platform is intuitive, secure, and incredibly powerful.",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "Investment Director",
            content: "The AI-driven insights provided by TechreSol have increased our portfolio performance by 40%. Absolutely game-changing.",
            rating: 5
        },
        {
            name: "Emily Rodriguez",
            role: "CFO, TechCorp",
            content: "Finally, a fintech solution that understands enterprise needs. The integration was seamless and support is exceptional.",
            rating: 5
        }
    ]

    return (
        <section ref={sectionRef} className="py-24 gradient-bg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full animate-spin-slow"></div>
                <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full animate-spin-slow" style={{animationDirection: 'reverse'}}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 scroll-trigger slide-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Client Testimonials</h2>
                    <p className="text-xl text-white/80">Trusted by industry leaders worldwide</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index}
                            className="testimonial-card bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 scroll-trigger slide-in-up"
                            style={{transitionDelay: `${index * 0.15}s`}}
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star 
                                        key={i} 
                                        className="w-5 h-5 text-yellow-400 fill-yellow-400 animate-jump" 
                                        style={{animationDelay: `${i * 0.1}s`}}
                                    />
                                ))}
                            </div>
                            <p className="text-white/90 text-lg mb-6 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white to-gray-300 flex items-center justify-center text-[#25237b] font-bold text-lg">
                                    {testimonial.name[0]}
                                </div>
                                <div>
                                    <p className="text-white font-semibold">{testimonial.name}</p>
                                    <p className="text-white/60 text-sm">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}