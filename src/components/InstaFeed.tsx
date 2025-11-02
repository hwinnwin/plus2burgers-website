import React from 'react'
import { hoursAndContacts, instagramHandle } from '../content/copy'

const InstaFeed: React.FC = () => {
  const curatedPosts = [
    {
      id: 'market',
      image:
        'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=800&q=80',
      alt: 'Carly serving plant-based burgers from the van hatch',
      caption: 'Market mornings with our vegan fam at Queen Vic.',
    },
    {
      id: 'events',
      image:
        'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=800&q=80',
      alt: 'Event table with inclusive menu spread and signage',
      caption: 'Events van set-up—labels for every dietary need.',
    },
    {
      id: 'menu',
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      alt: 'Close up of vibrant plant-based tacos with fresh herbs',
      caption: 'Menu R&D night—taste testing future favourites.',
    },
  ]

  return (
    <section className="section" aria-labelledby="insta-heading">
      <div className="container">
        <h2 id="insta-heading">Follow & Connect</h2>
        <p className="lead">
          We love the convo. Tag us, tell us what you want to see on the menu. Real-time updates live on Instagram.
        </p>
        <div className="insta-grid" role="list">
          {curatedPosts.map(post => (
            <article className="card insta-card" key={post.id} role="listitem">
              <figure className="insta-media">
                <img src={post.image} alt={post.alt} loading="lazy" />
              </figure>
              <p>{post.caption}</p>
              <a className="btn btn-ghost" href={hoursAndContacts.instagramUrl} target="_blank" rel="noreferrer">
                View on Instagram
              </a>
            </article>
          ))}
        </div>
        <p>
          <a className="btn btn-secondary" href={hoursAndContacts.instagramUrl} target="_blank" rel="noreferrer">
            Follow @{instagramHandle}
          </a>
        </p>
      </div>
    </section>
  )
}

export default InstaFeed
