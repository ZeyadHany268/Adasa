import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>

        <span className="not-found-icon">
          <Icon name="search" size={26} />
        </span>

        <h1>عفواً! الصفحة غير موجودة</h1>
        <p>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>

        <div className="hero-actions">
          <Link to="/" className="btn btn-primary">
            <Icon name="arrowRight" size={16} /> الذهاب للرئيسية
          </Link>
          <Link to="/blog" className="btn btn-ghost">
            <Icon name="book" size={16} /> تصفح المقالات
          </Link>
        </div>

        <div className="not-found-hints">
          <span>قد تجد هذه مفيدة:</span>
          <div>
            <Link to="/blog">المدونة</Link>
            <span aria-hidden="true">·</span>
            <Link to="/about">من نحن</Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacy">الخصوصية</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
