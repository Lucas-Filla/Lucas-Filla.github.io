import type { ReactNode } from 'react'
import NotFound from './pages/NotFound.tsx'
import { chapters } from './data/chapters.ts'
import { HomePhoto, HomeIntro } from './pages/Home.tsx'
import { projects } from './data/projects.ts'
import { ProjectList, ProjectDetail } from './pages/Projects.tsx'
import { AboutMe, Experience } from './pages/About.tsx'
import { LatestPost, OlderPosts, BlogPost } from './pages/Blog.tsx'
import { posts } from './lib/posts.ts'

// Allows adding / reordering tabs easily
const chapterAt = (path: string) => chapters.findIndex((chapter) => chapter.path === path)

export type Spread = {
  path: string
  chapter: number
  title: string
  left?: ReactNode
  right?: ReactNode
  wide?: ReactNode //Only used w/ blog posts
  phone: ReactNode
}

export function getSpread(pathname: string): Spread {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [section, slug, extra] = path.split('/').slice(1)

  if (path === '/') {
    return {
      path,
      chapter: chapterAt('/'),
      title: 'Lucas Filla',
      left: <HomePhoto />,
      right: <HomeIntro />,
      phone: (
        <>
          <HomeIntro />
          <HomePhoto />
        </>
      ),
    }
  }

  if (path === '/about') {
    return {
      path,
      chapter: chapterAt('/about'),
      title: 'About | Lucas Filla',
      left: <AboutMe />,
      right: <Experience />,
      phone: (
        <>
          <Experience />
          <AboutMe />
        </>
      ),
    }
  }

  if (section === 'projects' && !extra) {
    // /projects opens to first project
    const project = slug ? projects.find((p) => p.slug === slug) : projects[0]
    if (project) {
      return {
        path,
        chapter: chapterAt('/projects'),
        title: `${slug ? project.name : 'Projects'} | Lucas Filla`,
        left: <ProjectList selected={project.slug} />,
        right: <ProjectDetail project={project} />,
        phone: slug ? <ProjectDetail project={project} showBack /> : <ProjectList />,
      }
    }
  }

  if (path === '/blog') {
    return {
      path,
      chapter: chapterAt('/blog'),
      title: 'Blog | Lucas Filla',
      left: <LatestPost />,
      right: <OlderPosts />,
      phone: (
        <>
          <LatestPost />
          <OlderPosts />
        </>
      ),
    }
  }

  if (section === 'blog' && !extra) {
    const post = posts.find((p) => p.slug === slug)
    if (post) {
      return {
        path,
        chapter: chapterAt('/blog'),
        title: `${post.title} | Lucas Filla`,
        wide: <BlogPost post={post} />,
        phone: <BlogPost post={post} />,
      }
    }
  }

  return {
    path,
    chapter: chapterAt('/'),
    title: 'Page not found | Lucas Filla',
    left: null,
    right: <NotFound />,
    phone: <NotFound />,
  }
}
