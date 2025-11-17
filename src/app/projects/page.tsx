'use client';

import { FaDiscord, FaMusic } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface Project {
  title: string;
  description: string;
  points: string[];
  icon: IconType;
  technologies: string[];
}

const projects: Project[] = [
  {
    title: "Zewo",
    description: "A multipurpose Discord chatbot built with JavaScript",
    points: [
      "Created a versatile Discord bot capable of handling various commands",
      "Implemented entertainment features like 8ball and poll commands",
      "Integrated gaming APIs to fetch player statistics for games like Fortnite and Apex Legends",
      "Designed an intuitive command structure for easy user interaction"
    ],
    icon: FaDiscord,
    technologies: ["JavaScript", "Discord.js", "REST APIs", "Node.js"]
  },
  {
    title: "Musica",
    description: "A Discord bot for music recommendations and tracking",
    points: [
      "Developed using Discord.js, Express.js, and Axios",
      "Integrated Last.fm API for personalized music recommendations",
      "Implemented music scrobbling and data retrieval features",
      "Created real-time music insights with user-specific data",
      "Enabled seamless interaction with personalized playlists and music stats"
    ],
    icon: FaMusic,
    technologies: ["Discord.js", "Express.js", "Axios", "Last.fm API", "Node.js"]
  }
];

export default function Projects() {
  return (
    <section className="min-h-screen py-12 sm:py-16 md:py-20 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-10 md:mb-12 text-center">
          Projects
        </h2>

        <div className="max-w-4xl mx-auto grid gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div key={index} className="border-2 border-white p-4 sm:p-5 md:p-6 bg-black">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="bg-white p-2 sm:p-3 text-black flex-shrink-0">
                  <project.icon size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">{project.title}</h3>
              </div>
              
              <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base">
                {project.description}
              </p>

              <ul className="list-disc list-inside space-y-1.5 sm:space-y-2 text-gray-400 mb-4 sm:mb-6">
                {project.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="text-xs sm:text-sm">
                    <span className="break-words">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="border-2 border-white px-2 py-1 text-[10px] sm:text-xs uppercase font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
