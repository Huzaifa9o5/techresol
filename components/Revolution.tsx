"use client";

import { useEffect, useRef } from "react";
import { Zap, Lock, Smartphone, Cpu, Rocket } from "lucide-react";
import Image from "next/image";
import Currency from '../assets/images/Currency.jpg'

export default function Revolution() {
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

  const features = [
    { icon: Zap, title: "Lightning Fast", desc: "Real-time processing" },
    { icon: Lock, title: "Military Grade", desc: "Bank-level security" },
    { icon: Smartphone, title: "Mobile First", desc: "Access anywhere" },
    { icon: Cpu, title: "AI Powered", desc: "Smart automation" },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-gray-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-trigger slide-in-left">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Join the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25237b] to-[#8b0303]">
                Revolution
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Be part of the financial transformation that&apos;s reshaping
              industries. Our innovative platform combines cutting-edge
              technology with user-centric design to deliver unprecedented
              financial freedom.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="group hover-target">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg">{feature.title}</h4>
                    <p className="text-gray-500 text-sm">{feature.desc}</p>
                  </div>
                );
              })}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 btn-primary px-8 py-4 rounded-full font-bold text-lg hover-target"
            >
              Start Your Journey
              <Rocket className="w-5 h-5 hover:animate-jump" />
            </a>
          </div>

          <div className="relative scroll-trigger slide-in-right">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
              <div className="relative w-full h-[400px]">
                <Image
                  src={Currency}
                  alt="Fintech Dashboard"
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#25237b]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-semibold text-lg">
                  Experience the Future of Finance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
