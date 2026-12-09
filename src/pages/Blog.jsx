import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, posts } from '../data/posts.js'
import Icon from '../components/Icon.jsx'
import Pagination from '../components/Pagination.jsx'
import PostCard from '../components/PostCard.jsx'

const PER_PAGE = 6

export default function Blog() {
  // كل حالة الصفحة (بحث، تصنيف، شكل العرض، رقم الصفحة) عايشة في الـ URL
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''
  const view = searchParams.get('view') === 'list' ? 'list' : 'grid'
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1)

  // الإدخال في مربع البحث محلي، وبعدها بيتكتب في الـ URL بعد شوية
  const [searchInput, setSearchInput] = useState(query)

  useEffect(() => {
    setSearchInput(query)
  }, [query])

  function updateParams(changes) {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (!value) next.delete(key)
      else next.set(key, value)
    })
    setSearchParams(next)
  }

  // أي تغيير في البحث أو التصنيف أو شكل العرض بيرجّعنا لأول صفحة
  function updateFilter(changes) {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (!value) next.delete(key)
      else next.set(key, value)
    })
    next.delete('page')
    setSearchParams(next)
  }

  // البحث بيتكتب في الـ URL بعد ما المستخدم يبطّل كتابة 350 مللي ثانية
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput.trim() !== query) updateFilter({ q: searchInput.trim() })
    }, 350)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchCategory = category ? post.category === category : true
      const matchTerm = term
        ? [post.title, post.excerpt, post.author.name, post.category, ...post.tags]
            .join(' ')
            .toLowerCase()
            .includes(term)
        : true
      return matchCategory && matchTerm
    })
  }, [query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const visiblePosts = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="hero-badge">
            <Icon name="book" size={14} /> مدونتنا
          </span>
          <h1 className="page-hero-title">
            <span className="text-gradient">استكشف</span> مقالاتنا
          </h1>
          <p className="page-hero-subtitle">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="toolbar">
            <div className="search-box">
              <Icon name="search" size={16} />
              <input
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="ابحث في المقالات..."
                aria-label="ابحث في المقالات"
              />
            </div>

            <div className="chips" role="group" aria-label="فلترة حسب التصنيف">
              <button
                type="button"
                className={`chip${category === '' ? ' is-active' : ''}`}
                onClick={() => updateFilter({ category: '' })}
              >
                جميع المقالات
              </button>
              {categories.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`chip${category === item.name ? ' is-active' : ''}`}
                  onClick={() => updateFilter({ category: item.name })}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="toolbar toolbar-secondary">
            <p className="result-count">
              عرض <strong>{filtered.length}</strong> مقالات
            </p>

            <div className="view-toggle" role="group" aria-label="شكل العرض">
              <button
                type="button"
                className={`view-btn${view === 'grid' ? ' is-active' : ''}`}
                onClick={() => updateFilter({ view: 'grid' })}
                title="عرض شبكي"
                aria-label="عرض شبكي"
                aria-pressed={view === 'grid'}
              >
                <Icon name="grid" size={16} />
              </button>
              <button
                type="button"
                className={`view-btn${view === 'list' ? ' is-active' : ''}`}
                onClick={() => updateFilter({ view: 'list' })}
                title="عرض قائمة"
                aria-label="عرض قائمة"
                aria-pressed={view === 'list'}
              >
                <Icon name="list" size={16} />
              </button>
            </div>
          </div>

          {visiblePosts.length === 0 ? (
            <div className="empty-state">
              <Icon name="search" size={26} />
              <h2>مفيش نتائج مطابقة</h2>
              <p>جرّب كلمة بحث تانية أو اختار تصنيف مختلف.</p>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => updateFilter({ q: '', category: '' })}
              >
                امسح الفلاتر
              </button>
            </div>
          ) : (
            <div className={view === 'list' ? 'posts-list' : 'posts-grid'}>
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} variant={view} />
              ))}
            </div>
          )}

          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={(nextPage) => {
              updateParams({ page: String(nextPage) })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </div>
      </section>
    </>
  )
}
