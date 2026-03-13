import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Services.css'

const packages = [
  {
    id: 'starter',
    title: 'Social Media Starter',
    tagline: 'For brands ready to build their foundation',
    description:
      'Not sure where to start with social media for your brand? We help you build a strong foundation through a strategic audit, clear social media strategy, content planning and content creation.',
    image: '/images/starter.jpeg',
    price: '€450',
    cta: "Let's start",
    accent: 'pink',
  },
  {
    id: 'growth',
    title: 'Social Media Growth',
    tagline: 'For brands ready to grow consistently',
    description:
      "You're already active on social media, but growth feels unclear or inconsistent. We focus on strategy, content and optimisation to turn your social media into a real growth channel.",
    image: '/images/growth.jpeg',
    price: '€350/mo',
    cta: "Let's grow",
    accent: 'red',
  },
  {
    id: 'launch',
    title: 'Social Media Launch',
    tagline: 'For brands or products ready to launch',
    description:
      "Launching a brand or new product is already challenging — social media shouldn't add extra stress. This package supports your launch from start to finish with clear strategy and intentional execution.",
    image: '/images/launch.jpeg',
    price: '€500/mo',
    cta: "Let's launch",
    accent: 'dark',
  },
]

function ServiceCard({ pkg, index, onSelect }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      className={`service-card service-card--${pkg.accent}`}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="service-card__image">
        <img src={pkg.image} alt={pkg.title} loading="lazy" />
        <div className="service-card__overlay" />
      </div>
      <div className="service-card__content">
        <span className="service-card__number">0{index + 1}</span>
        <h3 className="service-card__title">{pkg.title}</h3>
        <p className="service-card__tagline">{pkg.tagline}</p>
        <p className="service-card__desc">{pkg.description}</p>
        <div className="service-card__footer">
          <button
            className="service-card__cta"
            onClick={() => onSelect(pkg.id)}
          >
            <span>{pkg.cta}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <div className="service-card__price">
            <span className="service-card__price-label">starting from</span>
            <span className="service-card__price-value">{pkg.price}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services({ onSelect }) {
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="services" id="services">
      <motion.div
        ref={headerRef}
        className="services__header"
        initial={{ opacity: 0, y: 40 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="services__label">Our Packages</span>
        <h2 className="services__heading">
          Explore what we <em>offer</em>
        </h2>
        <p className="services__subheading">
          All packages can be tailored to your brand's needs. We believe in flexible solutions, built with intention.
        </p>
      </motion.div>

      <div className="services__mosaic">
        {packages.map((pkg, i) => (
          <ServiceCard key={pkg.id} pkg={pkg} index={i} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}
