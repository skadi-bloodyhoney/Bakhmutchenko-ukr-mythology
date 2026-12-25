import { useEffect, useRef, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const EXAMPLES = ['Мавка', 'Перун', 'Велес']

// Розділи меню. field — поле об'єкта, яке показує картка.
const SECTIONS = {
  creatures: { title: 'Міфологічні істоти', type: 'Міфологічна істота', field: 'shortDescription' },
  gods: { title: 'Боги', type: 'Бог', field: 'shortDescription' },
  symbols: { title: 'Символи', field: 'symbols' },
  myths: { title: 'Міфи та легенди', field: 'myths' }
}

const CARDS = [
  { id: 'creatures', symbol: '☽', title: 'Міфологічні істоти', text: 'Духи, демони та фантастичні створіння української міфологічної традиції.' },
  { id: 'gods', symbol: '☼', title: 'Боги та божества', text: 'Боги, надприродні сили та образи давнього міфологічного світу.' },
  { id: 'symbols', symbol: '◉', title: 'Символи та знаки', text: 'Стихії, рослини й предмети, пов’язані з кожним міфологічним образом.' }
]

function errorText(status) {
  if (status === 400) return 'Запит некоректний. Перевірте його й спробуйте ще раз.'
  if (status === 429) return 'Забагато запитів. Спробуйте ще раз за хвилину.'
  return 'На сервері сталася помилка. Спробуйте пізніше.'
}

function App() {
  const [search, setSearch] = useState('')
  const [catalog, setCatalog] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState('')
  const [selectedObject, setSelectedObject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastRequest = useRef(0)

  const reset = () => {
    lastRequest.current += 1
    setCatalog(null)
    setSelectedObject(null)
    setError('')
    setNotFound('')
    setLoading(false)
    setMenuOpen(false)
  }

  const loadObjects = async (params, title, field, query = '') => {
    reset()
    const request = lastRequest.current
    setLoading(true)

    let message = ''
    let items = []
    try {
      const response = await fetch(`${API_URL}/api/mythological-objects?${new URLSearchParams(params)}`)
      if (response.ok) {
        const { data } = await response.json()
        items = (data || []).filter((object) => query || object[field])
      } else {
        message = errorText(response.status)
      }
    } catch {
      message = 'Не вдалося підключитися до сервера.'
    }

    // Поки чекали на відповідь, користувач міг обрати інший розділ.
    if (request !== lastRequest.current) return
    setLoading(false)
    if (message) setError(message)
    else if (items.length > 0) setCatalog({ title, field, items })
    else setNotFound(query || title)
  }

  const searchObjects = (text = search) => {
    const query = text.trim()
    if (loading) return
    if (!query) {
      reset()
      setError('Введіть назву об’єкта.')
      return
    }
    setSearch(query)
    loadObjects({ search: query }, 'Результати пошуку', 'shortDescription', query)
  }

  const openSection = (id) => {
    const { title, type, field } = SECTIONS[id]
    setSearch('')
    loadObjects(type ? { type } : {}, title, field)
  }

  const goHome = () => {
    reset()
    setSearch('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeDetails = () => {
    setSelectedObject(null)
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    if (catalog) {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [catalog])

  useEffect(() => {
    if (!selectedObject) return undefined

    document.getElementById('object-details')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDetails()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedObject])

  return (
    <div className="app">
      <div className="symbol symbol-1">☼</div>
      <div className="symbol symbol-2">ᛉ</div>
      <div className="symbol symbol-3">✦</div>
      <div className="symbol symbol-4">◇</div>
      <div className="symbol symbol-5">⚡</div>
      <div className="symbol symbol-6">◉</div>
      <div className="symbol symbol-7">❖</div>
      <div className="symbol symbol-8">☽</div>

      <header className="header">
        <div className="logo">ᛉ</div>
        <button
          className="menu-button"
          aria-label="Меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          <button onClick={goHome}>Головна</button>
          {Object.entries(SECTIONS).map(([id, section]) => (
            <button key={id} onClick={() => openSection(id)}>{section.title}</button>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="ornament-top">◇ ───── ❖ ───── ◇</div>

          <p className="subtitle">
            ЕНЦИКЛОПЕДІЯ УКРАЇНСЬКОЇ МІФОЛОГІЇ
          </p>

          <h1>
            Українська
            <br />
            <span>міфологія</span>
          </h1>

          <p className="description">
            Досліджуйте міфологічних істот, богів, символи,
            міфи та легенди українського народу.
          </p>

          <div className="search">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setError('')
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') searchObjects()
              }}
              placeholder="Знайти міфологічний об'єкт..."
              aria-label="Пошук міфологічного об'єкта"
              maxLength={100}
            />
            <button onClick={() => searchObjects()} disabled={loading || !search.trim()}>
              {loading ? 'Шукаємо…' : 'Пошук'}
            </button>
          </div>

          <div aria-live="polite">
            {loading && <p className="status">Завантаження…</p>}
            {error && <p className="error">{error}</p>}
            {notFound && (
              <p className="status">
                За запитом «{notFound}» нічого не знайдено. Спробуйте:{' '}
                {EXAMPLES.map((name) => (
                  <button className="example" key={name} onClick={() => searchObjects(name)}>
                    {name}
                  </button>
                ))}
              </p>
            )}
          </div>

          <div className="ornament-bottom">─────── ◇ ───────</div>
        </section>

        {catalog && (
          <section className="results" id="results">
            <div className="section-heading">
              <span className="heading-symbol">✦</span>
              <h2>{catalog.title}</h2>
              <span className="heading-symbol">✦</span>
            </div>

            <div className="result-list">
              {catalog.items.map((object) => (
                <div className="result-card" key={object.id}>
                  <div className="card-decoration">◇</div>
                  <span className="result-type">
                    {object.type || 'Міфологічний об’єкт'}
                  </span>
                  <h3>{object.name}</h3>
                  <p>
                    {object[catalog.field] ||
                      object.description ||
                      'Опис відсутній.'}
                  </p>
                  <button
                    className="details-button"
                    onClick={() => setSelectedObject(object)}
                  >
                    Дослідити →
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {selectedObject && (
          <section className="object-details" id="object-details">
            <div className="details-frame">
              <button
                className="close-details"
                onClick={closeDetails}
                aria-label="Закрити"
              >
                ×
              </button>

              <div className="details-heading">
                <span className="details-symbol">◇</span>
                <div>
                  <span className="details-type">
                    {selectedObject.type || 'Міфологічний об’єкт'}
                  </span>
                  <h2>{selectedObject.name}</h2>
                </div>
                <span className="details-symbol">◇</span>
              </div>

              <div className="details-content">
                <div className="details-main">
                  <h3>Про образ</h3>
                  <p>
                    {selectedObject.description ||
                      selectedObject.shortDescription ||
                      'Опис відсутній.'}
                  </p>
                </div>

                {selectedObject.symbols && (
                  <div className="details-block">
                    <span className="details-label">Символи</span>
                    <p>{selectedObject.symbols}</p>
                  </div>
                )}

                {selectedObject.myths && (
                  <div className="details-block">
                    <span className="details-label">Міфи та перекази</span>
                    <p>{selectedObject.myths}</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="categories">
          <div className="section-heading">
            <span className="heading-symbol">◇</span>
            <h2>Досліджуйте українську міфологію</h2>
            <span className="heading-symbol">◇</span>
          </div>

          <div className="cards">
            {CARDS.map((card) => (
              <div className="card" key={card.id}>
                <div className="card-symbol">{card.symbol}</div>
                <h3>
                  <button onClick={() => openSection(card.id)}>{card.title}</button>
                </h3>
                <p>{card.text}</p>
                <span className="card-line">─── ◇ ───</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-ornament">◇ ───── ❖ ───── ◇</div>
        <p>УКРАЇНСЬКА МІФОЛОГІЯ</p>
      </footer>
    </div>
  )
}

export default App
