import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import './Experience.css';

const EXPERIENCE = [
  {
    company: 'Nimbus Tech Solutions',
    role: 'Java Full Stack Developer',
    duration: 'Jan 2024 — Present',
    points: [
      'Built and maintained customer-facing React applications backed by Java Spring Boot microservices.',
      'Designed REST APIs and integrated them with MySQL and MongoDB data stores.',
      'Improved page load performance by 35% through code-splitting and lazy loading.',
      'Collaborated with product and design teams in an agile, sprint-based workflow.',
    ],
  },
  {
    company: 'Brightloop Software',
    role: 'Frontend Developer',
    duration: 'Jun 2022 — Dec 2023',
    points: [
      'Developed reusable React component libraries used across three internal products.',
      'Implemented responsive, accessible UI following WCAG guidelines.',
      'Partnered with backend engineers to define API contracts and reduce integration bugs.',
      'Mentored two junior developers on React best practices and Git workflows.',
    ],
  },
  {
    company: 'Freelance / Personal Projects',
    role: 'Web Developer',
    duration: '2021 — 2022',
    points: [
      'Delivered full-stack web applications for small businesses using the MERN stack.',
      'Handled everything end-to-end: requirements, design, development, and deployment.',
      'Built a strong foundation in JavaScript, React, and Node.js through hands-on projects.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="eyebrow">Experience</p>
        <h2 className="section-heading">Where I&apos;ve made an impact</h2>
        <p className="section-sub">
          A timeline of the teams I&apos;ve worked with and the problems I&apos;ve helped solve.
        </p>

        <div className="timeline">
          <div className="timeline-line" />
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.company}
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="timeline-dot">
                <FiBriefcase />
              </div>
              <div className="timeline-card card-surface">
                <span className="tag">{exp.duration}</span>
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <ul>
                  {exp.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
