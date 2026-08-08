import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiLayers, FiAward } from 'react-icons/fi';
import AnimatedCounter from '../AnimatedCounter/AnimatedCounter.jsx';
import './About.css';

const STATS = [
  { icon: <FiLayers />, value: 15, suffix: '+', label: 'Projects Delivered' },
  { icon: <FiAward />, value: 3, suffix: '+', label: 'Years Experience' },
  { icon: <FiCode />, value: 12, suffix: '+', label: 'Core Technologies' },
  { icon: <FiUsers />, value: 6, suffix: '+', label: 'Clients Supported' },
];

const points = [
  'A genuine passion for building on the web — from pixel-level UI polish to solid backend architecture.',
  'Focused on building user-friendly applications that feel fast, intuitive, and reliable.',
  'A problem solver at heart, happiest when breaking down a hard bug or a messy requirement.',
  'A continuous learner, always exploring new tools, patterns, and best practices in the ecosystem.',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          Turning ideas into <span className="gradient-text">real, working software</span>
        </motion.h2>

        <div className="about-grid">
          <motion.div
            className="about-image-wrap"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-image-frame">
              <div className="about-image">SG</div>
            </div>
            <div className="about-image-badge">
              <FiCode />
              <div>
                <strong>3+ yrs</strong>
                <span>building products</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="about-lead">
              I&apos;m Shobith U Gowda, a Java Full Stack &amp; React developer who enjoys the entire
              lifecycle of building software — designing the interface, wiring up the API, and
              making sure it all performs well in production.
            </p>
            <ul className="about-points">
              {points.map((p, i) => (
                <li key={i}>
                  <span className="about-points-dot" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="about-stats">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-card card-surface"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              <div className="stat-icon">{s.icon}</div>
              <h3><AnimatedCounter value={s.value} suffix={s.suffix} /></h3>
              <p>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
