'use client'

import { useEffect } from 'react'
// import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Vision from '../components/Vision'
import Testimonials from '../components/Testimonials'
import Revolution from '../components/Revolution'
import Footer from '../components/Footer'

export default function Home() {
    useEffect(() => {
        // Intersection Observer for scroll animations
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible')
                }
            })
        }, observerOptions)

        // Observe all elements with scroll-trigger class
        const scrollElements = document.querySelectorAll('.scroll-trigger')
        scrollElements.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            {/* <CustomCursor /> */}
            <Navbar />
            <main>
                <Hero />
                <Services />
                <Vision />
                <Testimonials />
                <Revolution />
            </main>
            <Footer />
        </div>
    )
}