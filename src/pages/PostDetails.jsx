import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getPostBySlug,
  getRelatedPosts,
  siteInfo,
} from '../data/posts.js'
import { formatDate, getTableOfContents, parseContent } from '../utils/format.js'
import Icon from '../components/Icon.jsx'
import PostCard from '../components/PostCard.jsx'
import NotFound from './NotFound.jsx'

export default function PostDetails() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const [copied, setCopied] = useState(false)

  // لو الـ slug مش موجود في الداتا، بنعرض صفحة 404
  if (!post) return <NotFound />

  const blocks = parseContent(post.content)
  const toc = getTableOfContents(blocks)
  const related = getRelatedPosts(post)
  const shareUrl = typeof window === 'undefined' ? '' : window.location.href
  const shareText = `${post.title} | ${siteInfo.name}`

  const shareLinks = [
    {
      key: 'x',
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
    },
  ]

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <section className="post-hero">
        <img className="post-hero-image" src={post.image} alt="" aria-hidden="true" />
        <div className="post-hero-overlay" />
        <div className="container post-hero-inner">
          <nav className="breadcrumb" aria-label="مسار التنقل">
            <Link to="/">الرئيسية</Link>
            <Icon name="chevronLeft" size={13} />
            <Link to="/blog">المدونة</Link>
            <Icon name="chevronLeft" size={13} />
            <span>{post.category}</span>
          </nav>

          <div className="post-hero-meta">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="badge badge-category badge-solid"
            >
              {post.category}
            </Link>
            <span>
              <Icon name="calendar" size={14} /> {formatDate(post.date)}
            </span>
            <span>
              <Icon name="clock" size={14} /> {post.readTime}
            </span>
          </div>

          <h1 className="post-hero-title">{post.title}</h1>

          <div className="post-hero-author">
            <img src={post.author.avatar} alt={post.author.name} />
            <div>
              <strong>{post.author.name}</strong>
              <small>{post.author.role}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container post-layout">
          <article className="post-body">
            <blockquote className="post-quote">
              <Icon name="quote" size={18} />
              <p>{post.excerpt}</p>
            </blockquote>

            {blocks.map((block) =>
              block.type === 'heading' ? (
                <h2 key={block.id} id={block.id} className="post-heading">
                  <span className="post-heading-icon">
                    <Icon name="list" size={15} />
                  </span>
                  {block.text}
                </h2>
              ) : (
                <p key={block.id}>{block.text}</p>
              ),
            )}

            <div className="post-tags">
              <span className="post-tags-label">
                <Icon name="tag" size={15} /> الوسوم
              </span>
              <div className="post-tags-list">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="post-share">
              <span className="post-tags-label">
                <Icon name="share" size={15} /> شارك المقال
              </span>
              <div className="post-share-list">
                {shareLinks.map((link) => (
                  <a
                    key={link.key}
                    className="social-btn"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`شارك على ${link.label}`}
                  >
                    <Icon name={link.key} size={16} />
                  </a>
                ))}
                <button
                  type="button"
                  className="social-btn"
                  onClick={copyLink}
                  aria-label="انسخ رابط المقال"
                >
                  <Icon name={copied ? 'check' : 'link'} size={16} />
                </button>
              </div>
            </div>

            <div className="author-box">
              <img src={post.author.avatar} alt={post.author.name} />
              <div>
                <span className="author-box-label">كاتب المقال</span>
                <h3>{post.author.name}</h3>
                <p>
                  {post.author.role} في {siteInfo.name}، بيكتب عن {post.category} ومشارك
                  خبرته العملية مع المجتمع.
                </p>
              </div>
            </div>
          </article>

          <aside className="post-sidebar">
            {toc.length > 0 && (
              <nav className="toc" aria-label="محتويات المقال">
                <h2 className="toc-title">
                  <Icon name="list" size={16} /> محتويات المقال
                </h2>
                <ol>
                  {toc.map((item, index) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>
                        <span className="toc-number">{index + 1}</span>
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="sidebar-meta">
              <div className="sidebar-meta-card">
                <span className="sidebar-meta-icon">
                  <Icon name="clock" size={16} />
                </span>
                <strong>{post.readTime}</strong>
                <small>وقت القراءة</small>
              </div>
              <div className="sidebar-meta-card">
                <span className="sidebar-meta-icon">
                  <Icon name="calendar" size={16} />
                </span>
                <strong>{formatDate(post.date)}</strong>
                <small>تاريخ النشر</small>
              </div>
            </div>

            <div className="sidebar-card">
              <span className="sidebar-card-icon">
                <Icon name="mail" size={18} />
              </span>
              <h3>لا تفوّت جديدنا</h3>
              <p>اشترك للحصول على أحدث المقالات</p>
              <Link to="/" className="btn btn-primary btn-sm">
                اشترك في النشرة
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--sm">
            <div className="section-heading-text">
              <h2>مقالات قد تعجبك</h2>
              <p>استكشف المزيد من المحتوى المميز</p>
            </div>
            <Link to="/blog" className="section-link section-link-text">
              عرض الكل <Icon name="arrowLeft" size={18} />
            </Link>
          </div>

          <div className="posts-grid">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
