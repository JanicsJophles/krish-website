'use client';

import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaStrava } from 'react-icons/fa';
import Link from 'next/link';

const socialLinks = [
  {
    name: 'github',
    label: 'GitHub',
    url: 'https://github.com/JanicsJophles',
    icon: FaGithub,
  },
  {
    name: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/krish-vijayvergia-33b54928b/',
    icon: FaLinkedin,
  },
  {
    name: 'strava',
    label: 'Strava',
    url: 'https://www.strava.com/athletes/86482587',
    icon: FaStrava,
  }
];

export function SocialHeader() {
  return (
    <div className="fixed top-0 left-0 z-50 p-3 sm:p-4 md:p-6 lg:p-8">
      {/* Name and Work/Education Info */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-3 sm:mb-4 md:mb-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 md:gap-6"
      >
        <div>
          <h1 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1">
            Krish Vijayvergia
          </h1>
          <div className="h-1 w-12 sm:w-14 md:w-16 bg-white"></div>
        </div>
        <div className="flex flex-col gap-0.5 sm:gap-1 pt-0.5 sm:pt-1 md:pt-1.5">
          <span className="font-mono text-[10px] sm:text-xs text-gray-400">
            Previously at AltHQ
          </span>
          <span className="font-mono text-[10px] sm:text-xs text-gray-400">
            CS Student at UT Austin
          </span>
        </div>
      </motion.div>

      {/* Social Links - Terminal/Console Style */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-1.5 sm:space-y-2"
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
          >
            <div className="border-2 border-white bg-black px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5 transition-all group-hover:bg-white group-hover:text-black">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-mono text-[10px] sm:text-xs text-white group-hover:text-black transition-colors">
                  [{String(index + 1).padStart(2, '0')}]
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-white group-hover:text-black transition-colors">
                  {'>'} {link.name}
                </span>
                <link.icon 
                  className="ml-auto text-white group-hover:text-black transition-colors" 
                  size={14}
                  style={{ minWidth: '14px', minHeight: '14px' }}
                />
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>

      {/* Contact Me Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-2 sm:mt-3 md:mt-4"
      >
        <Link href="/contact" className="group block">
          <motion.div
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="border-2 border-white bg-black px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5 transition-all group-hover:bg-white group-hover:text-black"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-[10px] sm:text-xs text-white group-hover:text-black transition-colors">
                [04]
              </span>
              <span className="font-mono text-xs sm:text-sm font-medium text-white group-hover:text-black transition-colors">
                {'>'} contact
              </span>
            </div>
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
}

