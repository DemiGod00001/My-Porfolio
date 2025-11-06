'use client'; // ⬅️ Add this at the very top

import { Download, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
              Hi, I am Joseph Brew.
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8">
              Full-Stack Developer who builds scalable and elegant 
              web applications using React, Next.js, Node.js, and TypeScript — crafting seamless experiences from frontend to backend.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Mail size={20} />
                Hire Me
              </a>

              <a
                href="/RESUME-Brew .pdf"
                download
                className="inline-flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
              <span className="text-8xl sm:text-9xl font-bold text-white">JB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
