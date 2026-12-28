import { experience } from '../data/experience.ts'
import HighPointMap from '../components/HighPointMap.tsx'
import './About.css'

export function AboutMe() {
  return (
    <section className="about">
      <h1 className="title">About Me</h1>
      <p>
        I'm currently a third year student at Ohio University double majoring in Computer Science
        and Artificial Intelligence while minoring in Business Administration. I am interested in
        learning more about mobile & web development, embedded systems, machine learning, and the
        business side of software and data.
      </p>
      <p>
        Outside of code, I read, run, and I'm trying to reach the high point of every state. Book
        recommendations are always welcome!
      </p>
      <div className="about__map">
        <h2>My State High Points</h2>
        <HighPointMap />
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section>
      <h2 className="subtitle">Professional Experience</h2>
      <ol className="jobs">
        {experience.map((job) => (
          <li className="job" key={job.place}>
            <div className="job__letters" style={{ background: job.color }} aria-hidden="true">
              {job.short}
            </div>
            <div>
              <h3>{job.place}</h3>
              <p className="job__role">{job.role}</p>
              <p className="job__dates">{job.dates}</p>
              <ul>
                {job.points.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
