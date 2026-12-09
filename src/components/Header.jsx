import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { siteInfo } from '../data/posts.js'
import Icon from './Icon.jsx'

// روابط النافبار. end: true معناها إن الرابط يتفعّل بس لو المسار مطابق بالظبط
const navLinks = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/blog', label: 'المدونة' },
  { to: '/about', label: 'من نحن' },
]

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [term, setTerm] = useState('')
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()
    const query = term.trim()
    setSearchOpen(false)
    // البحث بيتبعت في الـ URL، فالصفحة نفسها هي اللي بتقرأه
    navigate(query ? `/blog?q=${encodeURIComponent(query)}` : '/blog')
    setTerm('')
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={`${siteInfo.name} - الصفحة الرئيسية`}>
          <span className="brand-mark">
            <Icon name="camera" size={20} />
          </span>
          <span className="brand-text">
            <strong>{siteInfo.name}</strong>
            <small>{siteInfo.tagline}</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-pill${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label="بحث في المقالات"
            aria-expanded={searchOpen}
          >
            <Icon name={searchOpen ? 'close' : 'search'} size={18} />
          </button>
          <Link to="/blog" className="btn btn-primary btn-sm">
            ابدأ القراءة
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form className="header-search" onSubmit={handleSearch} role="search">
          <div className="container header-search-inner">
            <Icon name="search" size={18} />
            <input
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="كلمة البحث"
              autoFocus
            />
            <button type="submit" className="btn btn-primary btn-sm">
              بحث
            </button>
          </div>
        </form>
      )}
    </header>
  )
}
