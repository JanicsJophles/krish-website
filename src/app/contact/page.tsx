'use client';

import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to send message');
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="min-h-screen py-12 sm:py-16 md:py-20 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-center">
            Get in Touch
          </h2>

          <div className="border-2 border-white p-4 sm:p-5 md:p-6 bg-black">
            <h3 className="font-mono text-base sm:text-lg font-medium mb-4 sm:mb-6">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <label htmlFor="name" className="block font-mono text-xs text-gray-400 mb-1.5 sm:mb-2">
                  {'>'} name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full bg-black border-2 border-white p-2.5 sm:p-3 font-mono text-sm focus:bg-white focus:text-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-mono text-xs text-gray-400 mb-1.5 sm:mb-2">
                  {'>'} email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-black border-2 border-white p-2.5 sm:p-3 font-mono text-sm focus:bg-white focus:text-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs text-gray-400 mb-1.5 sm:mb-2">
                  {'>'} message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full bg-black border-2 border-white p-2.5 sm:p-3 font-mono text-sm focus:bg-white focus:text-black focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full border-2 border-white bg-black px-4 py-2.5 sm:py-3 font-mono text-sm font-medium transition-all hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 touch-manipulation"
              >
                <FaPaperPlane className={status === 'sending' ? 'animate-bounce' : ''} />
                {status === 'sending' ? 'sending...' : '> send message'}
              </button>

              {status === 'success' && (
                <p className="text-center font-mono text-xs sm:text-sm text-white border-2 border-white bg-black px-3 sm:px-4 py-2">
                  {'>'} message sent successfully
                </p>
              )}

              {status === 'error' && (
                <p className="text-center font-mono text-xs sm:text-sm text-white border-2 border-white bg-black px-3 sm:px-4 py-2">
                  {'>'} error: failed to send message
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
