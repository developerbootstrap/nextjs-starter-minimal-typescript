interface Props {
  name: string
  version: string
  description: string
}

export default function TechCard({ name, version, description }: Props) {
  return (
    <div className='tech-card'>
      <div className='tech-card__header'>
        <h3 className='tech-card__name'>{name}</h3>
        <span className='tech-card__version'>{version}</span>
      </div>
      <p className='tech-card__description'>{description}</p>
    </div>
  )
}
