import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__mosaic">
        <div className="hero__mosaic-col hero__mosaic-col--left">
          <motion.div
            className="hero__tile hero__tile--pink"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero__tag">Content with a clear purpose</span>
          </motion.div>
          <motion.div
            className="hero__tile hero__tile--image"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <img src="/images/hero.jpg" alt="The Social Flo" />
          </motion.div>
        </div>

        <div className="hero__mosaic-col hero__mosaic-col--center">
          <motion.div
            className="hero__tile hero__tile--main"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            <h1 className="hero__title">
              We build online presence
              <span className="hero__title-accent"> that drives </span>
              <em className="hero__title-script">growth</em>
            </h1>
            <p className="hero__subtitle">
              Your social media, managed with intention
            </p>
            <a href="#services" className="hero__cta">
              <span>Explore our packages</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </motion.div>
        </div>

        <div className="hero__mosaic-col hero__mosaic-col--right">
          <motion.div
            className="hero__tile hero__tile--image hero__tile--image-secondary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <img src="/images/about.jpg" alt="Flore at work" />
          </motion.div>
          <motion.div
            className="hero__tile hero__tile--dark"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="hero__quote">
              Strategy-led social media management & intentional execution
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="hero__scroll-line" />
      </motion.div>
    </section>
  )
}
