import TechCard from '../components/TechCard'
import GithubIcon from '../components/icons/GithubIcon'

interface Technology {
  name: string
  version: string
  description: string
  website: string
  icon: string
}

const techStack: Technology[] = [
  {
    name: 'React',
    version: '19.3',
    description: 'A JavaScript library for building user interfaces',
    website: 'https://react.dev',
    icon: '⚛️'
  },
  {
    name: 'TypeScript',
    version: '6.0',
    description: 'Typed superset of JavaScript',
    website: 'https://www.typescriptlang.org',
    icon: '🔷'
  },
  {
    name: 'Vite',
    version: '8.4',
    description: 'Build tool and development server',
    website: 'https://vite.dev',
    icon: '⚡'
  },
  {
    name: 'React Router',
    version: '8.5',
    description: 'Routing for React applications',
    website: 'https://reactrouter.com',
    icon: '🛣️'
  },
  {
    name: 'Zustand',
    version: '5.1',
    description: 'Small state management library',
    website: 'https://github.com/pmndrs/zustand',
    icon: '🐻'
  },
  {
    name: 'Vitest',
    version: '5.1',
    description: 'Unit testing framework',
    website: 'https://vitest.dev',
    icon: '🧪'
  }
]

export default function AboutView() {
  return (
    <div className="about">
      <div className="container">
        <section className="about-hero">
          <h1 className="about-hero__title">About This Starter</h1>
          <p className="about-hero__subtitle">
            A minimal React and TypeScript starter from Developer Bootstrap
          </p>
        </section>

        <section className="section">
          <h2>Overview</h2>
          <p>
            This starter gives you a working React app to build on: a layout, routes, a typed state
            store, tests and the tooling to keep the code clean. It has no backend, authentication
            or database, so you can add only what your project needs.
          </p>

          <div className="info-grid">
            <div className="info-card">
              <h3>Purpose</h3>
              <p>A clean starting point for a React 19 application, without extra features.</p>
            </div>

            <div className="info-card">
              <h3>Quality checks</h3>
              <p>
                One command runs the type-check, lint, format check, tests and build, plus browser
                tests: <code>npm run check</code>.
              </p>
            </div>

            <div className="info-card">
              <h3>Current tools</h3>
              <p>React, Vite, TypeScript, Vitest and ESLint, kept on current versions.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            {techStack.map(tech => (
              <TechCard key={tech.name} {...tech} />
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Help and Source</h2>
          <p>
            Read the code on GitHub, report a problem, or visit Developer Bootstrap for other
            starters and support.
          </p>
          <div className="next-steps-actions">
            <a
              href="https://github.com/developerbootstrap/react-starter-minimal-typescript"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <GithubIcon className="btn__icon" />
              View Source
            </a>
            <a
              href="https://developerbootstrap.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Developer Bootstrap
            </a>
            <a
              href="https://developerbootstrap.com/support"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Support
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
