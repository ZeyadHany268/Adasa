import Icon from './Icon.jsx'

// قيم المدونة. محتوى ثابت (مش جاي من الـ JSON) لأنه كلام عن المدونة نفسها،
// ونفس عناوين ووصف القيم اللي في الموقع المرجعي
const values = [
  {
    icon: 'award',
    title: 'الجودة أولاً',
    text: 'محتوى مدروس ومكتوب بخبرة',
  },
  {
    icon: 'bolt',
    title: 'تركيز عملي',
    text: 'أمثلة واقعية يمكنك تطبيقها اليوم',
  },
  {
    icon: 'users',
    title: 'المجتمع',
    text: 'تعلم مع آلاف المصورين',
  },
  {
    icon: 'refresh',
    title: 'دائماً محدث',
    text: 'أحدث الاتجاهات وأفضل الممارسات',
  },
]

export default function Values() {
  return (
    <div className="values-grid">
      {values.map((value) => (
        <article className="value-card" key={value.title}>
          <span className="value-icon">
            <Icon name={value.icon} size={20} />
          </span>
          <h3>{value.title}</h3>
          <p>{value.text}</p>
        </article>
      ))}
    </div>
  )
}
