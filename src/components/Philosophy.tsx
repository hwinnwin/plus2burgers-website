import React from 'react'
import { philosophyCopy } from '../content/copy'

const Philosophy: React.FC = () => {
  return (
    <section className="section" id="philosophy" aria-labelledby="philosophy-heading">
      <div className="container grid grid-2">
        <div className="card">
          <h2 id="philosophy-heading">{philosophyCopy.heading}</h2>
          <p>{philosophyCopy.intro}</p>
          <p>{philosophyCopy.closing}</p>
        </div>
        <div className="card philosophy-pillars">
          {philosophyCopy.pillars.map(pillar => (
            <div key={pillar.title} className="philosophy-pillar">
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Philosophy
