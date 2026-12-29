import Markdown from 'react-markdown'
import { Link } from 'react-router-dom'
import { formatDate, posts, type Post } from '../lib/posts.ts'
import './Blog.css'

const [latest, ...older] = posts

export function LatestPost() {
  return (
    <section className="blog">
      <h1 className="title">Blog Posts</h1>
      {latest ? (
        <Link className="latest" to={`/blog/${latest.slug}`}>
          <h2>{latest.title}</h2>
          <p className="blog__date">{formatDate(latest.date)}</p>
          <p>{latest.summary}</p>
          <div className="latest__start" aria-hidden="true">
            <Markdown disallowedElements={['a', 'img']} unwrapDisallowed>
              {latest.body}
            </Markdown>
          </div>
          <span className="read-more">read more →</span>
        </Link>
      ) : (
        <p className="blog__empty">My first post is on its way.</p>
      )}
    </section>
  )
}

export function OlderPosts() {
  if (older.length === 0) {
    return (
      <section className="blog">
        <p className="blog__empty">More posts are on the way as I build.</p>
      </section>
    )
  }
  return (
    <section>
      <h2 className="subtitle">Older Posts</h2>
      <ul className="older">
        {older.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              <h3>{post.title}</h3>
              <span className="read-more">read more →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

type BlogPostProps = {
  post: Post
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="post">
      <Link className="post__back" to="/blog">
        ← All posts
      </Link>
      <h1 className="subtitle">{post.title}</h1>
      <p className="blog__date post__date">{formatDate(post.date)}</p>
      <Markdown>{post.body}</Markdown>
    </article>
  )
}
