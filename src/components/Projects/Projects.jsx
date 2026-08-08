import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const FILTERS = ['All', 'React', 'Java', 'JavaScript'];

const PROJECTS = [
  {
    title: 'Evolve Commerce Studio',
    description:
      'A polished e-commerce storefront with product discovery, cart management, and an admin dashboard for inventory and order workflows.',
    tags: ['React', 'Redux', 'Node.js', 'MongoDB'],
    category: 'React',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #2563EB, #06B6D4)',
  },
  {
    title: 'FlowPilot Task Hub',
    description:
      'A Java Spring Boot + React task management suite with kanban boards, role-based access, and analytics for delivery teams.',
    tags: ['Java', 'Spring Boot', 'React', 'MySQL'],
    category: 'Java',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #7C3AED, #2563EB)',
  },
  {
    title: 'PulseCast Weather Console',
    description:
      'A responsive weather dashboard that pulls live forecasts, offers saved locations, and highlights weather trends in a clean UI.',
    tags: ['JavaScript', 'CSS3', 'REST API'],
    category: 'JavaScript',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #06B6D4, #7C3AED)',
  },
  {
    title: 'CodeCircle Community',
    description:
      'A developer social platform with profiles, project sharing, and secure authentication for collaboration and networking.',
    tags: ['React', 'Java', 'Spring Boot', 'MySQL'],
    category: 'Java',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #2563EB, #7C3AED)',
  },
  {
    title: 'BudgetWise Finance Tracker',
    description:
      'A personal finance tool with budgets, charts, and CSV import for tracking spending and planning goals in one view.',
    tags: ['React', 'JavaScript', 'Chart.js'],
    category: 'React',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #06B6D4, #2563EB)',
  },
  {
    title: 'QuizSphere Challenge App',
    description:
      'A timed quiz experience with score tracking, leaderboards, and persistent results built with vanilla JavaScript.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    category: 'JavaScript',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Selected Work</p>
        <h2 className="section-heading">Things I&apos;ve built</h2>
        <p className="section-sub">
          A selection of projects that show how I approach product thinking, UI craft, and
          backend architecture.
        </p>

        <div className="project-filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.title}
                className="project-card card-surface"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-image" style={{ background: project.gradient }}>
                  <div className="project-overlay">
                    <a href={project.demo} className="project-overlay-btn" aria-label="Live demo">
                      <FiExternalLink /> Live Demo
                    </a>
                    <a href={project.code} className="project-overlay-btn" aria-label="Source code">
                      <FiGithub /> GitHub
                    </a>
                  </div>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
