import {
  business,
  PHONE,
  PHONE_HREF,
  services,
  pricing,
  gallery,
} from './data/content'
import './App.css'

function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17 8C8 10 5.9 16.17 3.82 19.34L5.71 21l1.23-1.65c.85 1.15 2.05 2.12 3.56 2.68 2.17.82 4.63.97 7.5.47 3.5-.6 6.14-2.2 7.88-4.5C22.5 14.5 22 10 17 8zm-2.5 9.5c-2.2.38-4.05.3-5.55-.2-1.1-.38-2-.95-2.7-1.65L12 12c3.5-1.5 6.5-1 8.5 1.5-1.2 2.2-3.2 3.5-6 4.5z" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}

export default function App() {
  return (
    <div className="site">
      <header className="header">
        <a href="#top" className="logo">
          <span className="logo-title">{business.logoTitle}</span>
          <span className="logo-sub">
            <LeafIcon /> {business.logoSub} <LeafIcon />
          </span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-bg" role="img" aria-label={business.heroImageAlt} />
          <div className="hero-overlay" />
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-heading">
                <span className="hero-name">{business.logoTitle}</span>
                <span className="hero-tagline">
                  <LeafIcon /> {business.logoSub} <LeafIcon />
                </span>
              </h1>
              <p className="hero-badge">{business.badge}</p>
              <p className="hero-lead">{business.heroLead}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={PHONE_HREF}>
                  Call {PHONE}
                </a>
                <a className="btn btn-secondary" href="#pricing">
                  View pricing
                </a>
              </div>
              <p className="hero-note">
                <strong>Full service</strong> · Locally owned · Satisfaction focused
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="section services">
          <h2>Our Services</h2>
          <ul className="service-grid">
            {services.map((s) => (
              <li key={s.name} className="service-card">
                <span className="service-icon" aria-hidden="true">
                  {s.icon}
                </span>
                <span className="service-name">
                  <StarIcon /> {s.name}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="pricing" className="section pricing">
          <h2>Pricing</h2>
          <p className="section-lead">
            Sample rates below — every yard is different. Call for a{' '}
            <strong>free estimate</strong> tailored to your property.
          </p>
          <ul className="price-grid">
            {pricing.map((item) => (
              <li
                key={item.name}
                className={`price-card${item.featured ? ' price-card--featured' : ''}`}
              >
                {item.featured && <span className="price-badge">Most popular</span>}
                <h3>{item.name}</h3>
                <p className="price-amount">
                  {item.price}
                  {item.unit && <span className="price-unit"> {item.unit}</span>}
                </p>
                <p className="price-desc">{item.description}</p>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary btn-center" href={PHONE_HREF}>
            Get your free estimate
          </a>
        </section>

        <section id="gallery" className="section gallery">
          <h2>Our Work</h2>
          <p className="section-lead">
            Recent projects and yard transformations. Photos are placeholders — swap
            in real job photos anytime.
          </p>
          <ul className="gallery-grid">
            {gallery.map((img) => (
              <li key={img.src}>
                <img src={img.src} alt={img.alt} loading="lazy" width={400} height={300} />
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section contact">
          <h2>Contact</h2>
          <p className="section-lead">
            Ready to spruce up your yard? Tap to call — we&apos;ll set up a free
            estimate at a time that works for you.
          </p>
          <a className="contact-phone" href={PHONE_HREF}>
            <span className="contact-label">Call or text</span>
            <span className="contact-number">{PHONE}</span>
          </a>
          <p className="contact-area">Serving {business.serviceArea}</p>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {business.name}</p>
        <a href={PHONE_HREF}>{PHONE}</a>
      </footer>

      <a className="call-fab" href={PHONE_HREF} aria-label={`Call ${PHONE}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
        </svg>
      </a>
    </div>
  )
}
