import React from 'react'
import { hoursAndContacts } from '../content/copy'

const ContactForm: React.FC = () => {
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading">Contact & Bookings</h2>
        <p className="lead">
          Tell us about your event or question. We reply within two business days from{' '}
          <a href={`mailto:${hoursAndContacts.email}`}>{hoursAndContacts.email}</a>.
        </p>
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          className="card contact-form"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              Don’t fill this out if you’re human:{' '}
              <input name="bot-field" autoComplete="off" />
            </label>
          </p>
          <fieldset>
            <legend>Your details</legend>
            <label>
              Name
              <input name="name" required placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Email
              <input
                name="email"
                required
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
            <label>
              Phone (optional)
              <input name="phone" type="tel" placeholder="+61…" autoComplete="tel" />
            </label>
          </fieldset>
          <fieldset>
            <legend>Event basics</legend>
            <label>
              Event type
              <select name="eventType" required>
                <option value="">Select an option</option>
                <option>Market pop-up</option>
                <option>Private celebration</option>
                <option>Corporate / workplace</option>
                <option>Festival / public event</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Date (or window)
              <input name="eventDate" type="text" placeholder="E.g. 24 March or late April weekend" />
            </label>
            <label>
              Location / venue
              <input name="eventLocation" type="text" placeholder="Venue, suburb, or market" />
            </label>
            <label>
              Estimated guests
              <input name="guestCount" type="number" min="1" placeholder="e.g. 80" />
            </label>
          </fieldset>
          <fieldset>
            <legend>Menu preferences</legend>
            <label>
              Dietary focus
              <select name="dietaryFocus">
                <option value="">Let us know your priorities</option>
                <option>100% vegan</option>
                <option>Mostly vegan, some flex options</option>
                <option>Inclusive mixed menu</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                required
                placeholder="Tell us about the vibe, menu ideas, or questions you want answered."
              ></textarea>
            </label>
            <label className="checkbox">
              <input name="optIn" type="checkbox" value="yes" />
              Keep me in the loop about new pop-ups and menus.
            </label>
          </fieldset>
          <button className="btn btn-primary" type="submit">
            Send enquiry
          </button>
          <p className="form-footnote">
            Prefer direct contact? Email <a href={`mailto:${hoursAndContacts.email}`}>{hoursAndContacts.email}</a> or
            call <a href={`tel:${hoursAndContacts.phone}`}>{hoursAndContacts.phone}</a>.
          </p>
        </form>
      </div>
    </section>
  )
}

export default ContactForm
