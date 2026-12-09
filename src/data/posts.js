// الداتا كلها في ملف JSON واحد، بنستوردها كأنها response جاية من backend
import data from './data.json'

export const siteInfo = data.siteInfo
export const posts = data.posts

// عدد المقالات في كل تصنيف بنحسبه من الـ posts نفسها
// (الـ count اللي جاي في الملف مش مضبوط، فمنعتمدش عليه)
export const categories = data.categories.map((category) => ({
  ...category,
  count: posts.filter((post) => post.category === category.name).length,
}))

// أيقونة لكل تصنيف، عشان نعرضها في كروت التصنيفات
const categoryIcons = {
  إضاءة: 'sun',
  بورتريه: 'user',
  'مناظر طبيعية': 'mountain',
  تقنيات: 'camera',
  معدات: 'bag',
}

export function getCategoryIcon(name) {
  return categoryIcons[name] ?? 'tag'
}

// الكتاب: بنجيبهم من الـ posts نفسها (مش قايمة ثابتة)
// كل كاتب ممكن يكون ليه أكتر من مقال، فبنجمعهم بالاسم
export const authors = Object.values(
  posts.reduce((acc, post) => {
    const name = post.author.name
    if (!acc[name]) {
      acc[name] = { ...post.author, postsCount: 0 }
    }
    acc[name].postsCount += 1
    return acc
  }, {}),
)

// الأقدم/الأحدث: بنرتب بالتاريخ تنازلي
export const postsByDate = [...posts].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
)

export const featuredPosts = postsByDate.filter((post) => post.featured).slice(0, 3)
export const latestPosts = postsByDate.slice(0, 3)

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug)
}

export function getRelatedPosts(post, limit = 3) {
  const sameCategory = posts.filter(
    (item) => item.category === post.category && item.id !== post.id,
  )
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit)

  const others = posts.filter(
    (item) => item.category !== post.category && item.id !== post.id,
  )
  return [...sameCategory, ...others].slice(0, limit)
}
