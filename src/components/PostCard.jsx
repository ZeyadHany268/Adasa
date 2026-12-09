import { Link } from 'react-router-dom'
import { formatDate } from '../utils/format.js'
import Icon from './Icon.jsx'

// كارت المقال. variant بيغيّر الشكل بس، المحتوى نفسه واحد:
// grid = كارت بالصورة فوق، list/wide = كارت أفقي بالصورة على جنب
export default function PostCard({ post, variant = 'grid' }) {
  const to = `/blog/${post.slug}`

  return (
    <article className={`post-card post-card-${variant}`}>
      <Link to={to} className="post-card-media" tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="badge badge-category">{post.category}</span>
        {post.featured && variant === 'wide' && (
          <span className="badge badge-featured">مميز</span>
        )}
      </Link>

      <div className="post-card-body">
        <div className="post-card-meta">
          <span>
            <Icon name="clock" size={14} /> {post.readTime}
          </span>
          <span>
            <Icon name="calendar" size={14} /> {formatDate(post.date)}
          </span>
        </div>

        <h3 className="post-card-title">
          <Link to={to}>{post.title}</Link>
        </h3>

        <p className="post-card-excerpt">{post.excerpt}</p>

        <div className="post-card-footer">
          <div className="author-inline">
            <img src={post.author.avatar} alt={post.author.name} loading="lazy" />
            <div>
              <strong>{post.author.name}</strong>
              <small>{post.author.role}</small>
            </div>
          </div>

          {variant === 'wide' ? (
            <Link to={to} className="post-card-link">
              اقرأ المقال <Icon name="arrowLeft" size={16} />
            </Link>
          ) : (
            <Link to={to} className="post-card-arrow" aria-label={`اقرأ ${post.title}`}>
              <Icon name="arrowLeft" size={16} />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
