import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Footer.css'

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <footer className="footer" id="contact" ref={ref}>
      <div className="footer__inner">
        <motion.div
          className="footer__top"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="footer__brand">
            <img src="/images/logo.jpg" alt="The Social Flo" className="footer__logo" />
            <p className="footer__tagline">Content with a clear purpose</p>
          </div>

          <div className="footer__contact">
            <h4 className="footer__heading">Get in touch</h4>
            <a href="mailto:flore@thesocialflo.be" className="footer__link">
              flore@thesocialflo.be
            </a>
            <p className="footer__location">Based in Bruges, Belgium</p>
          </div>

          <div className="footer__social">
            <h4 className="footer__heading">Follow along</h4>
            <div className="footer__social-links">
              <a
                href="https://www.instagram.com/thesocial.flo/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/thesocialflo/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="footer__cta-block">
            <p className="footer__cta-text">Ready to grow your brand?</p>
            <a
              href="mailto:flore@thesocialflo.be?subject=Inquiry:%20Working%20Together"
              className="footer__cta"
            >
              Let's talk
            </a>
          </div>
        </motion.div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} The Social Flo. All rights reserved.
          </p>
          <p className="footer__vat">BE1003.404.919</p>
        </div>
      </div>
    </footer>
  )
}
