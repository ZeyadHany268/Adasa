import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// عنوان القسم: بادج صغير + عنوان + وصف + رابط اختياري على الشمال
export default function SectionHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="section-heading">
      <div className="section-heading-text">
        {eyebrow && (
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> {eyebrow}
          </span>
        )}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>

      {action && (
        <Link
          to={action.to}
          className={action.variant === 'text' ? 'section-link section-link-text' : 'section-link'}
        >
          {action.label} <Icon name="arrowLeft" size={action.variant === 'text' ? 18 : 16} />
        </Link>
      )}
    </div>
  )
}
