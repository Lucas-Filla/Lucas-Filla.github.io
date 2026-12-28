import { Link } from 'react-router-dom'
import Icon from '../components/Icon.tsx'
import { links } from '../data/links.ts'
import './Home.css'

export function HomePhoto() {
  return (
    <section className="portrait">
      <div className="portrait__frame">
        <img src="/images/lucas.jpg" alt="Lucas on a rocky ridge, with a green valley behind him" />
      </div>
      <p className="portrait__plate">
        Lucas Filla
        <br />
        Software Engineering
      </p>
    </section>
  )
}

export function HomeIntro() {
  return (
    <section className="intro">
      <h1 className="title">Lucas Filla</h1>
      <p className="intro__bio">
        I'm a Computer Science, Artificial Intelligence, and Business student at Ohio University. I
        build web, mobile, and machine learning projects.
      </p>

      <a className="intro__resume" href={links.resume} target="_blank" rel="noreferrer">
        View resume
      </a>

      <div className="working-on">
        <h2>Currently Working On:</h2>
        <p>
          <strong>OffBeat</strong>: a running app that distorts your music when you fall off pace.
          Building in C++ and Swift.
        </p>
        <Link to="/projects/offbeat">View more →</Link>
      </div>

      <div className="intro__links">
        <a href={links.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" />
          LinkedIn
        </a>
        <a href={links.github} target="_blank" rel="noreferrer">
          <Icon name="github" />
          GitHub
        </a>
        <a href={links.email}>
          <Icon name="mail" />
          Email
        </a>
      </div>
    </section>
  )
}
