"use client";

import { Send } from "lucide-react";

export default function Footer() {
  const quickLinks = ["About Us", "Services", "Careers", "Blog", "Press"];

  const socialLinks = [
    { icon: "𝕏", href: "#" }, // Twitter/X
    { icon: "in", href: "#" }, // LinkedIn
    // { icon: '🐙', href: '#' },      // GitHub
    { icon: "📷", href: "#" }, // Instagram
  ];

  return (
    <footer
      id="contact"
      className="bg-gray-50 pt-24 pb-12 border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <span className="text-3xl font-bold gradient-text mb-4 block">
              TechreSol
            </span>
            <p className="text-gray-600 mb-6">
              Revolutionizing the financial landscape with cutting-edge
              technology solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#25237b] hover:bg-[#25237b] hover:text-white transition-all hover-target hover:scale-110 font-bold text-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-gray-900">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#25237b] transition-colors hover:translate-x-2 inline-block hover-target"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-gray-900">Contact</h4>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-3">
                <span className="text-[#8b0303] text-xl">📍</span>
                15- Sheikh Zayed Bin Sultan Road (GT Road), Sector-H, DHA,
                Phase-II, Islamabad, Pakistan
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#8b0303] text-xl">📞</span>
                +92 51 8430644
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#8b0303] text-xl">✉️</span>
                info@techresol.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-gray-900">Newsletter</h4>
            <p className="text-gray-600 mb-4">
              Subscribe to get the latest updates and insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#25237b] focus:ring-2 focus:ring-[#25237b]/20"
              />
              <button className="px-4 py-3 rounded-lg hover-target flex items-center justify-center bg-gradient-to-r from-[#25237b] to-[#8b0303] hover:shadow-lg transition-all">
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600">
            © 2026 TechreSol. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-[#25237b] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#25237b] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#25237b] transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
