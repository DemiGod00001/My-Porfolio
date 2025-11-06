import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Co-Link Dashboard',
    description: 'A comprehensive admin dashboard with real-time analytics, user management, and data visualization features.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript', 'React'],
    demo: '#',
    github: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with shopping cart, payment integration, and inventory management.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: '#',
    github: '#',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task tracker with drag-and-drop interface, team workspaces, and deadline reminders.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    demo: '#',
    github: '#',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Weather Dashboard',
    description: 'Real-time weather application with location search, 7-day forecast, and interactive maps.',
    tech: ['React', 'OpenWeather API', 'Tailwind CSS', 'Leaflet'],
    demo: '#',
    github: '#',
    color: 'from-sky-500 to-blue-500',
  },
  {
    title: 'Portfolio Generator',
    description: 'SaaS tool that helps developers create beautiful portfolio websites with customizable templates.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    demo: '#',
    github: '#',
    color: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Chat Application',
    description: 'Real-time messaging app with channels, direct messages, file sharing, and user presence.',
    tech: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    demo: '#',
    github: '#',
    color: 'from-violet-500 to-purple-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h2>
          <p className="text-lg text-gray-600">
            Showcase of my best work and personal projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <span className="text-white text-6xl font-bold opacity-20">
                  {project.title.charAt(0)}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* <div className="flex gap-4">
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
