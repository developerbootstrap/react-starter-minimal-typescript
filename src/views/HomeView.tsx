import FeatureCard from '../components/FeatureCard'
import CodeBlock from '../components/CodeBlock'
import Counter from '../components/Counter'
import GithubIcon from '../components/icons/GithubIcon'

interface Feature {
  icon: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: '⚡',
    title: 'Vite',
    description: 'Fast dev server with hot module replacement and optimized production builds.'
  },
  {
    icon: '🔷',
    title: 'Strict TypeScript',
    description: 'Strict type checking across the app and the tests.'
  },
  {
    icon: '🛣️',
    title: 'Routing',
    description: 'React Router with a shared layout, an about page and a 404 page.'
  },
  {
    icon: '🐻',
    title: 'State with Zustand',
    description: 'A small typed store, shown in the counter example below.'
  },
  {
    icon: '🧪',
    title: 'Tests',
    description: 'Vitest and React Testing Library, with coverage thresholds enforced.'
  },
  {
    icon: '🔧',
    title: 'Code quality',
    description: 'ESLint, Prettier, Husky and lint-staged, plus one check command.'
  }
]

const quickStartCode = `git clone https://github.com/developerbootstrap/react-starter-minimal-typescript.git my-app
cd my-app
npm install
npm run dev`

export default function HomeView() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Minimal React + TypeScript Starter</h1>
            <p className="hero__subtitle">
              A small, current base for a React app: routing, state and tests already wired up.
            </p>
            <div className="hero__actions">
              <a
                href="https://github.com/developerbootstrap/react-starter-minimal-typescript"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <GithubIcon className="btn__icon" />
                View on GitHub
              </a>
              <a
                href="https://developerbootstrap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                Developer Bootstrap
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="features__title">What's Included</h2>
          <div className="features__grid">
            {features.map(feature => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="quickstart">
        <div className="container">
          <h2 className="quickstart__title">Quick Start</h2>
          <div className="quickstart__content">
            <div className="quickstart__text">
              <p>Clone the repository, install the dependencies and start the dev server.</p>
              <ol className="quickstart__steps">
                <li>Clone the repository</li>
                <li>Install dependencies</li>
                <li>Start developing at http://localhost:5173</li>
              </ol>
            </div>

            <div className="quickstart__code">
              <CodeBlock code={quickStartCode} language="bash" />
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="features__title">State Example</h2>
          <p>This counter is backed by a Zustand store in src/stores/counter.ts.</p>
          <Counter />
        </div>
      </section>
    </div>
  )
}
