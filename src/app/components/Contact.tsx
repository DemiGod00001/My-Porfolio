'use client';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    { icon: Mail, href: 'mailto:brewjoseph11@gmail.coom', label: 'Email' },
    { icon: Github, href: 'https://github.com/DemiGod00001', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/notifications/?filter=all', label: 'LinkedIn' },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-600">
           Lets discuss your next project or opportunity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send me a message
            </h3>
            <form
            action="https://formspree.io/f/xyzbrnop"
            method="POST"
            className="space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full text-black px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full text-black px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full text-black px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Connect with me
            </h3>
            <p className="text-gray-600 mb-8">
              Feel free to reach out through any of these platforms. I am always
              open to discussing new projects, creative ideas, or opportunities
              to be part of your vision.
            </p>

            <div className="space-y-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="bg-gray-900 text-white p-2 rounded-lg">
                      <Icon size={24} />
                    </div>
                    <span className="font-medium text-gray-900">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="text-center pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            © 2024 Joseph Brew. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
