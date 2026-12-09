import { Link } from 'react-router-dom'
import { categories, siteInfo } from '../data/posts.js'
import Icon from './Icon.jsx'
import Newsletter from './Newsletter.jsx'

const socialLinks = [
  { key: 'twitter', icon: 'x', label: 'X' },
  { key: 'github', icon: 'github', label: 'GitHub' },
  { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn' },
  { key: 'youtube', icon: 'youtube', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Icon name="camera" size={20} />
            </span>
            <span className="brand-text">
              <strong>{siteInfo.name}</strong>
              <small>{siteInfo.tagline}</small>
            </span>
          </Link>
          <p>{siteInfo.description}</p>
          <div className="social-row">
            {socialLinks.map((social) => (
              <a
                key={social.key}
                className="social-btn"
                href={siteInfo.social[social.key]}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <Icon name={social.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h3>استكشف</h3>
          <ul>
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/blog">المدونة</Link></li>
            <li><Link to="/about">من نحن</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>التصنيفات</h3>
          <ul>
            {categories.map((category) => (
              <li key={category.name}>
                <Link to={`/blog?category=${encodeURIComponent(category.name)}`}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-newsletter">
          <h3>ابقى على اطلاع</h3>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <Newsletter variant="compact" buttonLabel="اشترك" />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © 2026 {siteInfo.name}. صنع بكل{' '}
            <span className="footer-heart" aria-label="حب">♥</span> جميع الحقوق محفوظة.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy">سياسة الخصوصية</Link>
            <Link to="/terms">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
