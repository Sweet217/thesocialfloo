import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

const approaches = [
  {
    title: 'Tailored to your brand',
    text: "No two brands are the same — and neither is our approach. We adapt to what your business truly needs, whether that's strategy, execution or full management.",
  },
  {
    title: 'Making your life easier',
    text: "Social media shouldn't be another source of stress. We take the work off your plate, create clarity and handle the execution, so you have more time and headspace.",
  },
  {
    title: 'Consistent branding everywhere',
    text: "Your brand's personality should shine through every touchpoint. From captions and posts to stories and reels, everything we create aligns with your branding.",
  },
  {
    title: 'Strategy with intention',
    text: 'Nothing is posted without a reason. Every piece of content is backed by strategy, aligned with your goals and created with intention.',
  },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  const [gridRef, gridInView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="about" id="about">
      <div className="about__mosaic" ref={ref}>
        <motion.div
          className="about__image-tile"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/images/about.jpg" alt="Flore" />
        </motion.div>

        <motion.div
          className="about__text-tile"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="about__label">About Us</span>
          <h2 className="about__heading">
            We help brands build an online presence
            <em> that actually works</em>
          </h2>
          <p className="about__desc">
            We started this studio with one clear belief: social media should
            support your business, not drain your time or energy.
          </p>
          <p className="about__desc">
            Too often, brands show up online without a clear strategy. We focus
            on clarity, consistency and intention — building online presence
            that drives real results.
          </p>
        </motion.div>

        <motion.div
          className="about__accent-tile"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="about__accent-text">Our Approach</span>
        </motion.div>
      </div>

      <div className="about__approach" ref={gridRef}>
        {approaches.map((item, i) => (
          <motion.div
            key={item.title}
            className="approach-card"
            initial={{ opacity: 0, y: 40 }}
            animate={gridInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="approach-card__num">0{i + 1}</span>
            <h3 className="approach-card__title">{item.title}</h3>
            <p className="approach-card__text">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
