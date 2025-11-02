import React from 'react'
import { bannerCopy } from '../content/copy'

const HeaderBanner: React.FC = () => {
  return (
    <div className="container" role="region" aria-label="Vegan Community Update">
      <div className="note" style={{ marginTop: '1rem' }}>
        <p>
          <strong>{bannerCopy.leadIn}</strong>
        </p>
        <p>{bannerCopy.body}</p>
        <p>{bannerCopy.closing}</p>
        <p>
          <a className="btn btn-tertiary" href={bannerCopy.ctaHref}>
            {bannerCopy.ctaLabel}
          </a>
        </p>
      </div>
    </div>
  )
}

export default HeaderBanner
