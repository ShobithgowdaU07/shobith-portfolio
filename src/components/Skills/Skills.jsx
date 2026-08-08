import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaJava, FaNodeJs, FaGitAlt, FaGithub,
} from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';
import {
  SiRedux, SiBootstrap, SiSpringboot, SiExpress, SiMysql, SiMongodb, SiPostman, SiFigma,
} from 'react-icons/si';
import './Skills.css';

const CATEGORIES = [
  {
    title: 'Frontend',
    tagline: 'skills/frontend.json',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
      { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
      { name: 'JavaScript', icon: <FaJsSquare />, level: 90 },
      { name: 'React', icon: <FaReact />, level: 94 },
      { name: 'TypeScript', icon: <FaJsSquare />, level: 88 },
      { name: 'Tailwind CSS', icon: <FaCss3Alt />, level: 86 },
    ],
  },
  {
    title: 'Backend',
    tagline: 'skills/backend.json',
    skills: [
      { name: 'Java', icon: <FaJava />, level: 90 },
      { name: 'Spring Boot', icon: <SiSpringboot />, level: 88 },
      { name: 'Node.js', icon: <FaNodeJs />, level: 82 },
      { name: 'Express', icon: <SiExpress />, level: 78 },
      { name: 'REST APIs', icon: <FiCode />, level: 84 },
    ],
  },
  {
    title: 'Database',
    tagline: 'skills/database.json',
    skills: [
      { name: 'MySQL', icon: <SiMysql />, level: 88 },
      { name: 'MongoDB', icon: <SiMongodb />, level: 80 },
    ],
  },
  {
    title: 'Tools',
    tagline: 'skills/tools.json',
    skills: [
      { name: 'Git', icon: <FaGitAlt />, level: 90 },
      { name: 'GitHub', icon: <FaGithub />, level: 90 },
      { name: 'VS Code', icon: <FiCode />, level: 95 },
      { name: 'Postman', icon: <SiPostman />, level: 85 },
      { name: 'Figma', icon: <SiFigma />, level: 72 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <h2 className="section-heading">My technical toolbox</h2>
        <p className="section-sub">
          A snapshot of the languages, frameworks, and tools I use to take a product from an
          idea to a deployed, working application.
        </p>

        <div className="skills-grid">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="skill-category card-surface"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: ci * 0.1, duration: 0.6 }}
            >
              <div className="skill-category-head">
                <h3>{cat.title}</h3>
                <span className="tag">{cat.tagline}</span>
              </div>

              <div className="skill-list">
                {cat.skills.map((skill, si) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-item-top">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: si * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
