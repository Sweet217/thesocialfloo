import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './WhyUs.css'

const reasons = [
  {
    title: 'Personal & hands-on',
    text: "We're a young, dynamic agency led by Flore, offering a highly personal approach. Every brand receives full attention, care and intentional execution.",
  },
  {
    title: 'Always learning',
    text: 'Driven by ambition and continuous growth, we actively invest in developing our skills through ongoing courses and education.',
  },
  {
    title: 'We fully show up',
    text: 'By understanding your vision, mission and branding, we translate your story into a strong and consistent social media presence.',
  },
  {
    title: 'Online growth believers',
    text: "Social media is a major opportunity for every business, and we're here to help you use it intentionally to support long-term success.",
  },
]

export default function WhyUs() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className="whyus" ref={ref}>
      <div className="whyus__inner">
        <div className="whyus__mosaic">
          <motion.div
            className="whyus__image"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <img src="/images/why.png" alt="Flore" />
          </motion.div>

          <motion.div
            className="whyus__header"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="whyus__label">Why choose us</span>
            <h2 className="whyus__heading">
              Why Work <em>With Us?</em>
            </h2>
          </motion.div>

          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              className={`whyus__reason whyus__reason--${i}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
            >
              <div className="whyus__reason-dot" />
              <h3 className="whyus__reason-title">{reason.title}</h3>
              <p className="whyus__reason-text">{reason.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="whyus__cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <a
            href="mailto:flore@thesocialflo.be?subject=Inquiry:%20Working%20Together"
            className="whyus__cta"
          >
            <span>Work with us</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
