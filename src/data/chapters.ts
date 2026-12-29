type Chapter = {
  name: string
  path: string
  color: string
  description: string
}

//The colored tabs (navbar)
export const chapters: Chapter[] = [
  {
    name: 'Home',
    path: '/',
    color: 'var(--tab-home)',
    description:
      'Lucas Filla is a Computer Science, AI and Business student at Ohio University who builds web, mobile and machine learning projects.',
  },
  {
    name: 'About',
    path: '/about',
    color: 'var(--tab-about)',
    description:
      'Lucas Filla\'s software engineering and research experience, and a map of the state high points he has reached.',
  },
  {
    name: 'Projects',
    path: '/projects',
    color: 'var(--tab-projects)',
    description: 'Lucas Filla\'s personal software projects.',
  },
  {
    name: 'Blog',
    path: '/blog',
    color: 'var(--tab-blog)',
    description: 'Lucas Filla\'s blog posts', 
  },
]
