import { authors, siteInfo } from '../data/posts.js'
import Icon from './Icon.jsx'

const socialKeys = [
  { key: 'twitter', icon: 'x', label: 'X' },
  { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn' },
  { key: 'github', icon: 'github', label: 'GitHub' },
  { key: 'youtube', icon: 'youtube', label: 'YouTube' },
]

// كروت الكتاب. القايمة نفسها متجمّعة من المقالات في data/posts.js
export default function AuthorsGrid({ limit }) {
  const list = limit ? authors.slice(0, limit) : authors

  return (
    <div className="authors-grid">
      {list.map((author) => (
        <article className="author-card" key={author.name}>
          <div className="author-card-photo">
            <img src={author.avatar} alt={author.name} loading="lazy" />
            <span className="author-card-dot" aria-hidden="true" />
          </div>
          <h3>{author.name}</h3>
          <p>{author.role}</p>
          <div className="author-card-social">
            {socialKeys.map((social) => (
              <a
                key={social.key}
                className="social-btn social-btn-sm"
                href={siteInfo.social[social.key]}
                target="_blank"
                rel="noreferrer"
                aria-label={`${author.name} على ${social.label}`}
              >
                <Icon name={social.icon} size={13} />
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
