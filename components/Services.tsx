"use client";

import { useEffect, useRef } from "react";
import {
  ShieldCheck,
  TrendingUp,
  Wallet,
  Globe,
  ChevronRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: ShieldCheck,
      title: "Secure Transactions",
      description:
        "Bank-grade encryption ensuring your financial data remains protected 24/7.",
    },
    {
      icon: TrendingUp,
      title: "Smart Investment",
      description:
        "AI-powered investment strategies tailored to your risk appetite and goals.",
    },
    {
      icon: Wallet,
      title: "Digital Wallets",
      description:
        "Seamless digital payment solutions for businesses and consumers alike.",
    },
    {
      icon: Globe,
      title: "Global Transfers",
      description:
        "Instant cross-border transactions with minimal fees and real-time exchange rates.",
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-trigger");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 bg-gray-50 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 gradient-bg"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-trigger slide-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive fintech solutions designed to accelerate your
            financial growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="glass-card bg-white rounded-2xl p-8 hover-lift cursor-pointer group scroll-trigger slide-in-up"
                // style={{transitionDelay: `${index * 0.1}s`}}
              >
                {/* <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300"> */}

                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#25237b] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center text-[#8b0303] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
