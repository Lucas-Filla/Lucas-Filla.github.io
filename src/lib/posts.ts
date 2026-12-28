import fm from 'front-matter'

export type Post = {
  slug: string // file name and the end of link
  title: string
  date: Date
  summary: string
  draft?: boolean
  body: string
}

const files = import.meta.glob<string>('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const posts: Post[] = Object.entries(files)
  .map(([file, text]) => {
    const { attributes, body } = fm<Omit<Post, 'slug' | 'body'>>(text)
    return {
      ...attributes,
      slug: file.replace('../posts/', '').replace('.md', ''),
      body,
    }
  })
  .filter((blog) => blog.draft == false)
  .sort((blog1, blog2) => blog2.date.getTime() - blog1.date.getTime())

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
