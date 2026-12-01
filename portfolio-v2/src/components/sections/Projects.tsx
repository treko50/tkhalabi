import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
}

const featuredProjects: Project[] = [
  {
    title: 'AMF Fitness Platform',
    description: 'Fitness SaaS platform for trainers and clients: workout logging, a program and template builder, metrics, nutrition, and real-time chat, with role-based access for clients, trainers, and admins. A monorepo with a React web app and an Expo iOS/Android app sharing one TypeScript business-logic package, backed by a Spring Boot REST and WebSocket API.',
    tech: ['React 19', 'TypeScript', 'Expo / React Native', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'Stripe', 'Clerk', 'Cloudflare R2'],
  },
  {
    title: 'TKH Publishing',
    description: 'Professional website for TKH Publishing, a publisher of premium puzzle books. Built with the Next.js 14 App Router and Tailwind CSS.',
    tech: ['Next.js 14', 'React', 'Tailwind CSS'],
    github: 'https://github.com/treko50/tkhpublishing',
    demo: 'https://tkhpublishing.com',
  },
];

const earlierProjects: Project[] = [
  {
    title: 'Hoops',
    description: 'JavaScript-based application using Node.js that parses basketball websites, collects player statistics, and generates comprehensive player cards and ratings.',
    tech: ['Node.js', 'JavaScript', 'Firebase', 'Web Scraping'],
    image: 'assets/img/portfolio/Hoops.png',
    github: 'https://github.com/treko50/hoops1',
  },
  {
    title: 'Uber Clone',
    description: 'A React Native practice project replicating core Uber functionalities. Features real-time map integration, routing, and state management with Redux.',
    tech: ['React Native', 'Redux', 'Google Maps API', 'TypeScript'],
    image: 'assets/img/portfolio/Uber.png',
    github: 'https://github.com/treko50/reactApp',
  },
];

function ProjectCard({ project, delay, isInView }: { project: Project; delay: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      transition={{ duration: 0.6, delay }}
      className="group relative glass rounded-2xl overflow-hidden hover:neon-glow transition-all"
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-600 to-accent-600 transition-transform duration-500 group-hover:scale-110">
            <span className="text-3xl font-display font-bold text-white">{project.title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-60" />
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-2xl font-display font-bold mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="text-dark-600 dark:text-dark-300 mb-4">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-sm rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-dark-600 dark:text-dark-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <Github className="w-5 h-5" />
              <span>Code</span>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-dark-600 dark:text-dark-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        >
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-8" />
            <p className="text-xl text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              Recent work across full stack and AI engineering
            </p>
          </motion.div>

          {/* Featured */}
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} delay={0.3 + index * 0.1} isInView={isInView} />
            ))}
          </div>

          {/* Earlier work */}
          <h3 className="text-2xl font-display font-bold mt-20 mb-8 text-center">
            Earlier <span className="gradient-text">Work</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {earlierProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} delay={0.5 + index * 0.1} isInView={isInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
