import { Link } from 'react-router-dom'
import {
  categories,
  featuredPosts,
  getCategoryIcon,
  latestPosts,
  posts,
  authors,
} from '../data/posts.js'
import Icon from '../components/Icon.jsx'
import Newsletter from '../components/Newsletter.jsx'
import PostCard from '../components/PostCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// أرقام كروت الهيرو. العدد اللي ليه مصدر في الداتا بنحسبه،
// وعدد القراء Marketing فمكتوب ثابت زي ما هو في الموقع الأصلي
const stats = [
  { icon: 'book', value: posts.length, label: 'مقالة' },
  { icon: 'users', value: '+10ألف', label: 'قارئ' },
  { icon: 'layers', value: categories.length, label: 'تصنيفات' },
  { icon: 'user', value: authors.length, label: 'كاتب' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="hero-badge">
            <Icon name="sparkles" size={14} /> مرحباً بك في عدسة
          </span>

          <h1 className="hero-title">
            اكتشف <span className="text-gradient">فن</span> التصوير الفوتوغرافي
          </h1>

          <p className="hero-subtitle">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="hero-actions">
            <Link to="/blog" className="btn btn-primary">
              استكشف المقالات <Icon name="arrowLeft" size={17} />
            </Link>
            <Link to="/about" className="btn btn-ghost">
              اعرف المزيد <Icon name="arrowLeft" size={17} />
            </Link>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div>
                  <strong>{stat.value}</strong>
                  <small>{stat.label}</small>
                </div>
                <span className="stat-icon">
                  <Icon name={stat.icon} size={18} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="مميز"
            title="مقالات مختارة"
            subtitle="محتوى منتقى لبدء رحلة تعلمك"
            action={{ to: '/blog', label: 'عرض الكل' }}
          />
          <div className="featured-list">
            {featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} variant="wide" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="التصنيفات"
            title="استكشف حسب الموضوع"
            subtitle="اعثر على محتوى مصمم حسب اهتماماتك"
          />
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/blog?category=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <span className="category-icon">
                  <Icon name={getCategoryIcon(category.name)} size={20} />
                </span>
                <strong>{category.name}</strong>
                <small>{category.count} مقالة</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="الأحدث"
            title="أحدث المقالات"
            subtitle="محتوى جديد طازج من المطبعة"
            action={{ to: '/blog', label: 'عرض جميع المقالات', variant: 'text' }}
          />
          <div className="posts-grid">
            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="newsletter-band">
            <span className="newsletter-band-icon">
              <Icon name="mail" size={22} />
            </span>
            <h2>
              اشترك في <span className="text-gradient">نشرتنا الإخبارية</span>
            </h2>
            <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
            <Newsletter buttonLabel="اشترك الآن" />
          </div>
        </div>
      </section>
    </>
  )
}
