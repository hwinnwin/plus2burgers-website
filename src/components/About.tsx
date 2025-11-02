import React from 'react'
import { aboutCopy } from '../content/copy'

const About: React.FC = () => {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container grid grid-2 about-grid">
        <div className="card about-story">
          <h2 id="about-heading">{aboutCopy.heading}</h2>
          <p>{aboutCopy.intro}</p>
          <p>{aboutCopy.evolution}</p>
          <p>{aboutCopy.now}</p>
        </div>
        <div className="card about-values">
          <h3>{aboutCopy.valuesHeading}</h3>
          <ul>
            {aboutCopy.values.map(value => (
              <li key={value}>{value}</li>
            ))}
          </ul>
          <div className="about-carly">
            <h4>{aboutCopy.carlyHeading}</h4>
            <p>{aboutCopy.carlyBio}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
