import React, { useMemo, useState } from 'react'
import menu from '../data/menu.json'

type Item = {
  id: number
  name: string
  description: string
  price: number
  tags: string[]
  van: string
  image?: {
    url: string
    alt: string
  }
}

const TAGS = [
  { key: 'vegan', label: 'Vegan', iconClass: 'icon vegan', aria: 'Vegan option' },
  { key: 'gluten-free', label: 'Gluten-free', iconClass: 'icon gluten-free', aria: 'Gluten-free option' },
  { key: 'contains-dairy', label: 'Contains dairy', iconClass: 'icon dairy', aria: 'Contains dairy' },
  { key: 'contains-eggs', label: 'Contains eggs', iconClass: 'icon eggs', aria: 'Contains eggs' },
  { key: 'contains-gluten', label: 'Contains gluten', iconClass: 'icon gluten', aria: 'Contains gluten' },
]

type FilterMode = 'all' | 'vegan' | 'custom'

const currency = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  minimumFractionDigits: 2,
})

const MenuPreview: React.FC = () => {
  const [mode, setMode] = useState<FilterMode>('all')
  const [filters, setFilters] = useState<string[]>([])

  const items = menu as Item[]

  const handleModeChange = (next: FilterMode) => {
    setMode(next)
    if (next === 'vegan') {
      setFilters(['vegan'])
    }
    if (next === 'all') {
      setFilters([])
    }
  }

  const filtered = useMemo(() => {
    if (mode === 'vegan') {
      return items.filter(item => item.tags.includes('vegan'))
    }
    if (mode === 'custom') {
      if (filters.length === 0) return items
      return items.filter(item => filters.every(f => item.tags.includes(f)))
    }
    return items
  }, [items, mode, filters])

  const onToggle = (key: string) => {
    setFilters(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]))
  }

  return (
    <section className="section" id="menu" aria-labelledby="menu-heading">
      <div className="container">
        <h2 id="menu-heading">Menu Preview</h2>
        <p className="lead">
          Clear labels. Real ingredients. Ask us if you need something 100% vegan — we’re here for it.
        </p>

        <div className="menu-filter">
          <div className="menu-filter-modes" role="radiogroup" aria-label="Menu presets">
            <button
              type="button"
              className={`filter-toggle ${mode === 'all' ? 'is-active' : ''}`}
              onClick={() => handleModeChange('all')}
              aria-pressed={mode === 'all'}
            >
              Show all
            </button>
            <button
              type="button"
              className={`filter-toggle ${mode === 'vegan' ? 'is-active' : ''}`}
              onClick={() => handleModeChange('vegan')}
              aria-pressed={mode === 'vegan'}
            >
              Vegan only
            </button>
            <button
              type="button"
              className={`filter-toggle ${mode === 'custom' ? 'is-active' : ''}`}
              onClick={() => setMode('custom')}
              aria-pressed={mode === 'custom'}
            >
              Dietary preferences
            </button>
          </div>
          {mode === 'custom' && (
            <fieldset>
              <legend>Filter by dietary preference</legend>
              <div className="filters">
                {TAGS.map(tag => (
                  <label key={tag.key}>
                    <input
                      type="checkbox"
                      checked={filters.includes(tag.key)}
                      onChange={() => onToggle(tag.key)}
                      aria-label={tag.label}
                    />
                    <span className={tag.iconClass} aria-hidden="true"></span>
                    {tag.label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </div>

        <div className="grid grid-2" role="list">
          {filtered.map(item => (
            <article className="card menu-card" key={item.id} role="listitem">
              {item.image && (
                <figure className="menu-card-media">
                  <img src={item.image.url} alt={item.image.alt} loading="lazy" />
                </figure>
              )}
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3>{item.name}</h3>
                  <span className="badge badge-outline">{item.van}</span>
                </div>
                <p>{item.description}</p>
                <div className="tags" aria-label="Dietary tags">
                  {item.tags.map(tagKey => {
                    const meta = TAGS.find(metaTag => metaTag.key === tagKey)
                    return (
                      <span key={tagKey} className="tag">
                        {meta?.label ?? tagKey}
                      </span>
                    )
                  })}
                </div>
                <p className="menu-price">{currency.format(item.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuPreview
