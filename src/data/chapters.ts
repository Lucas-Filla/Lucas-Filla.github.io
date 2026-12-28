type Chapter = {
  name: string
  path: string
  color: string
}

//The colored tabs (navbar)
export const chapters: Chapter[] = [
  { name: 'Home', path: '/', color: 'var(--tab-home)' },
  { name: 'About', path: '/about', color: 'var(--tab-about)' },
  { name: 'Projects', path: '/projects', color: 'var(--tab-projects)' },
  { name: 'Blog', path: '/blog', color: 'var(--tab-blog)' },
]
