import React from 'react'
import { heroCopy } from '../content/copy'

const Hero: React.FC = () => {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="kicker">{heroCopy.kicker}</div>
          <h1 id="hero-heading">{heroCopy.tagline}</h1>
          <p className="lead">{heroCopy.subline}</p>
          <p className="hero-description">{heroCopy.description}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={heroCopy.primaryCta.href}>
              {heroCopy.primaryCta.label}
            </a>
            <a className="btn btn-secondary" href={heroCopy.secondaryCta.href}>
              {heroCopy.secondaryCta.label}
            </a>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label={heroCopy.backgroundAlt}></div>
      </div>
    </section>
  )
}

export default Hero
