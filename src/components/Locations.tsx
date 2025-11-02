import React from 'react'
import { locations } from '../content/copy'

const Locations: React.FC = () => {
  return (
    <section className="section" id="locations" aria-labelledby="locations-heading">
      <div className="container">
        <h2 id="locations-heading">Where to find us</h2>
        <div className="grid grid-3 location-grid" role="list">
          {locations.map(location => (
            <article className="card location-card" key={location.name} role="listitem">
              <header className="location-card-header">
                <h3>{location.name}</h3>
                <span className="badge">{location.badge}</span>
              </header>
              <p>{location.description}</p>
              <dl className="location-meta">
                <div>
                  <dt>Address</dt>
                  <dd>{location.address}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{location.hours}</dd>
                </div>
              </dl>
              <ul className="location-notes">
                {location.notes.map(note => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p>
                <a className="btn btn-ghost" href={location.mapUrl}>
                  View map / details
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Locations
