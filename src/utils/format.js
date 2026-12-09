// تحويل التاريخ من 2026-01-15 لشكل مقروء بالعربي: ١٥ يناير ٢٠٢٦
const dateFormatter = new Intl.DateTimeFormat('ar-EG', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate))
}

// بنقسّم محتوى المقال لسطور، وكل سطر يبدأ بـ "## " يبقى عنوان فرعي
// وبنطلع منه قايمة المحتويات (table of contents)
export function parseContent(content) {
  const blocks = content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return blocks.map((line, index) => {
    if (line.startsWith('## ')) {
      return { type: 'heading', id: `section-${index}`, text: line.slice(3) }
    }
    return { type: 'paragraph', id: `paragraph-${index}`, text: line }
  })
}

export function getTableOfContents(blocks) {
  return blocks
    .filter((block) => block.type === 'heading')
    .map((block) => ({ id: block.id, text: block.text }))
}
