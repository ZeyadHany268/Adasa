import { Link, useLocation } from 'react-router-dom'
import { privacy, terms } from '../data/legal.js'
import Icon from '../components/Icon.jsx'

// صفحة واحدة بتعرض الخصوصية أو الشروط حسب المسار
export default function Legal() {
  const { pathname } = useLocation()
  const doc = pathname === '/terms' ? terms : privacy

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="hero-badge">
            <Icon name="book" size={14} /> {doc.title}
          </span>
          <h1 className="page-hero-title">{doc.title}</h1>
          <p className="page-hero-subtitle">{doc.updated}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="legal">
            <div className="legal-callout">
              <strong>{doc.callout.title}</strong>
              <p>{doc.callout.text}</p>
            </div>

            {doc.sections.map((section) => (
              <div className="legal-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="legal-outro">
              <p>{doc.outro}</p>
              <p>
                انظر أيضاً <Link to={doc.other.to}>{doc.other.label}</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
