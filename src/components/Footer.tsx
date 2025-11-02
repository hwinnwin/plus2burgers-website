import React from 'react'
import { hoursAndContacts, instagramHandle } from '../content/copy'
import AdminLogin from './AdminLogin'

const Footer: React.FC = () => {
  return (
    <footer role="contentinfo">
      <div className="container footer-grid">
        <div>
          <h2 className="visually-hidden">Footer</h2>
          <p>
            Plus 2 Burgers • Burgers Made with Heart. Fresh ingredients, bold flavors, and positive energy from Amir and Ali.
          </p>
          <AdminLogin />
        </div>
        <div>
          <h3>Service hours</h3>
          <ul className="footer-list">
            {hoursAndContacts.hours.map(item => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.value}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Stay connected</h3>
          <ul className="footer-list">
            <li>
              <a href={hoursAndContacts.instagramUrl} target="_blank" rel="noreferrer">
                Instagram @{instagramHandle}
              </a>
            </li>
            <li>
              <a href={`mailto:${hoursAndContacts.email}`}>{hoursAndContacts.email}</a>
            </li>
            <li>
              <a href={`tel:${hoursAndContacts.phone}`}>{hoursAndContacts.phone}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-credit">
        <small>
          © {new Date().getFullYear()} Plus 2 Burgers. Made with heart by Amir and Ali.
        </small>
      </div>
    </footer>
  )
}

export default Footer
