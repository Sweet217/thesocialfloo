import { motion } from 'framer-motion'
import './ServiceDetail.css'

const details = {
  starter: {
    title: 'Social Media Starter',
    subtitle: 'For brands ready to build their foundation',
    description:
      "Not sure where to start with social media for your brand? We help you build a strong foundation. Through a strategic audit, clear social media strategy, content planning and content creation for your first month, you'll have everything you need to start with confidence.",
    extra: 'This package is ideal if you\'re just getting started and want to launch your social media with clarity and intention.',
    includes: [
      'Social media audit',
      'Social media strategy',
      'Content planning',
      'Content creation for 2 – 3 months',
      'Guidelines to continue independently',
    ],
    price: '€450 (one-time)',
    cta: "Let's start",
    email: 'mailto:flore@thesocialflo.be?subject=Inquiry:%20Social%20Media%20Starter',
    image: '/images/starter.jpeg',
    note: 'Ready for ongoing support? The Social Media Growth package is a natural next step.',
    accent: 'red',
  },
  growth: {
    title: 'Social Media Growth',
    subtitle: 'For brands ready to grow consistently',
    description:
      "You're already active on social media, but growth feels unclear or inconsistent. With this monthly package, we focus on strategy, content and optimisation to turn your social media into a real growth channel.",
    extra: "We take care of everything, from strategy to execution, so you don't have to worry about social media at all. You focus on your business, we focus on growing your online presence.",
    includes: [
      'Social media audit',
      'Strategy & optimisation',
      'Content planning',
      'Content creation & shooting',
      'Ongoing management & optimisation',
    ],
    price: '€350/month',
    cta: "Let's grow",
    email: 'mailto:flore@thesocialflo.be?subject=Inquiry:%20Social%20Media%20Growth',
    image: '/images/growth.jpeg',
    accent: 'red',
  },
  launch: {
    title: 'Social Media Launch',
    subtitle: 'For brands or products ready to launch',
    description:
      "Launching a brand or new product is already challenging — social media shouldn't add extra stress. This package is designed to support your launch from start to finish with a clear strategy and intentional execution.",
    extra: 'We handle everything from strategy to content creation and publishing, ensuring your launch gets the visibility and structure it deserves.',
    includes: [
      'Launch focused social media strategy',
      'Content shoot',
      'Content planning',
      'Full execution from A – Z',
    ],
    price: '€500/month',
    cta: "Let's launch",
    email: 'mailto:flore@thesocialflo.be?subject=Inquiry:%20Social%20Media%20Launch',
    image: '/images/launch.jpeg',
    accent: 'red',
  },
}

export default function ServiceDetail({ packageId, onClose }) {
  const pkg = details[packageId]
  if (!pkg) return null

  return (
    <motion.div
      className="detail-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={`detail detail--${pkg.accent}`}
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="detail__close" onClick={onClose} aria-label="Close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="detail__grid">
          <div className="detail__image">
            <img src={pkg.image} alt={pkg.title} />
          </div>

          <div className="detail__content">
            <span className="detail__label">{pkg.subtitle}</span>
            <h2 className="detail__title">{pkg.title}</h2>
            <p className="detail__desc">{pkg.description}</p>
            <p className="detail__desc detail__desc--extra">{pkg.extra}</p>

            <div className="detail__includes">
              <h4 className="detail__includes-title">Includes:</h4>
              <ul className="detail__list">
                {pkg.includes.map((item) => (
                  <li key={item} className="detail__list-item">
                    <span className="detail__check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail__footer">
              <div className="detail__price">
                <span className="detail__price-label">Starting from</span>
                <span className="detail__price-value">{pkg.price}</span>
              </div>
              <a href={pkg.email} className="detail__cta">
                {pkg.cta}
              </a>
            </div>

            {pkg.note && (
              <p className="detail__note">{pkg.note}</p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
