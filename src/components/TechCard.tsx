interface Props {
  name: string
  version: string
  description: string
  website: string
  icon: string
}

export default function TechCard({ name, version, description, website, icon }: Props) {
  return (
    <div className="tech-card">
      <div className="tech-card__header">
        <div className="tech-card__icon">{icon}</div>
        <div className="tech-card__info">
          <h3 className="tech-card__name">{name}</h3>
          <span className="tech-card__version">{version}</span>
        </div>
      </div>

      <p className="tech-card__description">{description}</p>

      <div className="tech-card__footer">
        <a href={website} target="_blank" rel="noopener noreferrer" className="tech-card__link">
          Learn More →
        </a>
      </div>
    </div>
  )
}
