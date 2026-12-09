import Icon from './Icon.jsx'

// الترقيم: سهمين + أرقام الصفحات + سطر "صفحة 1 من 5"
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="pagination">
      <div className="pagination-controls">
        <button
          type="button"
          className="page-arrow"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          aria-label="الصفحة السابقة"
        >
          <Icon name="chevronRight" size={18} />
        </button>

        {pages.map((number) => (
          <button
            key={number}
            type="button"
            className={`page-number${number === page ? ' is-active' : ''}`}
            onClick={() => onChange(number)}
            aria-current={number === page ? 'page' : undefined}
          >
            {number}
          </button>
        ))}

        <button
          type="button"
          className="page-arrow"
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          aria-label="الصفحة التالية"
        >
          <Icon name="chevronLeft" size={18} />
        </button>
      </div>

      <p className="pagination-label">
        صفحة {page} من {totalPages}
      </p>
    </div>
  )
}
