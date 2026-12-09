import { useState } from 'react'
import Icon from './Icon.jsx'

// فورم الاشتراك. مفيش backend في المشروع، فبنسجل الحالة في الـ state بس
// وبنقول للمستخدم إن الاشتراك تجريبي بدل ما نوهمه إنه اتبعت
export default function Newsletter({
  variant = 'band',
  buttonLabel = 'اشترك الآن',
  placeholder = 'أدخل بريدك الإلكتروني',
}) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setEmail('')
  }

  return (
    <div className={`newsletter newsletter-${variant}`}>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setDone(false)
          }}
          placeholder={placeholder}
          aria-label="البريد الإلكتروني"
        />
        <button type="submit" className="btn btn-primary">
          {buttonLabel}
        </button>
      </form>
      <p className="newsletter-note">
        {done ? (
          <span className="newsletter-ok">
            <Icon name="check" size={14} /> تم التسجيل (تجريبي، مفيش إيميل بيتبعت فعلاً)
          </span>
        ) : (
          <>
            <span className="newsletter-avatars" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" alt="" />
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop" alt="" />
            </span>
            انضم لـ +10,000 مصور • بدون إزعاج • إلغاء الاشتراك في أي وقت
          </>
        )}
      </p>
    </div>
  )
}
