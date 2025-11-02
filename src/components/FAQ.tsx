import React from 'react'
import { faqCopy } from '../content/copy'

const FAQ: React.FC = () => {
  return (
    <section className="section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <h2 id="faq-heading">{faqCopy.heading}</h2>
        <p className="lead">{faqCopy.intro}</p>
        <div className="grid grid-2 faq-grid">
          {faqCopy.items.map(item => (
            <article className="card faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
        <p className="note">{faqCopy.outro}</p>
      </div>
    </section>
  )
}

export default FAQ
