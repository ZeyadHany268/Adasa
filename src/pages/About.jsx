import { Link } from 'react-router-dom'
import { authors, categories, posts, siteInfo } from '../data/posts.js'
import AuthorsGrid from '../components/AuthorsGrid.jsx'
import Icon from '../components/Icon.jsx'
import Values from '../components/Values.jsx'

// كروت أرقام صفحة "من نحن": عدد المقالات والكتاب والتصنيفات محسوب من الداتا،
// وعدد القراء الشهري Marketing فمكتوب ثابت زي الموقع الأصلي
const stats = [
  { icon: 'users', value: '+2مليون', label: 'قارئ شهرياً' },
  { icon: 'book', value: posts.length, label: 'مقالة منشورة' },
  { icon: 'user', value: authors.length, label: 'كاتب خبير' },
  { icon: 'layers', value: categories.length, label: 'تصنيف' },
]

export default function About() {
  return (
    <>
      <section className="hero hero-compact">
        <div className="container hero-inner">
          <span className="hero-badge">
            <Icon name="sparkles" size={14} /> من نحن
          </span>

          <h1 className="hero-title">
            <span className="text-gradient">مهمتنا</span> هي الإعلام والإلهام
          </h1>

          <p className="hero-subtitle">
            {siteInfo.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية
            مهاراتهم من خلال محتوى عالي الجودة.
          </p>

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

      <section className="section section-alt">
        <div className="container">
          <div className="values-heading">
            <h2>
              <span className="values-bracket" aria-hidden="true">[</span>
              قيمنا
              <span className="values-bracket" aria-hidden="true">]</span>
            </h2>
            <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <Values />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <div className="section-heading-text">
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" /> فريقنا
              </span>
              <h2>تعرف على كتابنا</h2>
              <p>
                فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
              </p>
            </div>
          </div>
          <AuthorsGrid />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
          <p>
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط
            إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="cta-band-actions">
            <a href={`mailto:${siteInfo.email}`} className="btn btn-dark">
              <Icon name="mail" size={16} /> تواصل معنا
            </a>
            <Link to="/blog" className="btn btn-outline-light">
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
