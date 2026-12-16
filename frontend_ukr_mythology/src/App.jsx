import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedObject, setSelectedObject] = useState(null)

  const searchObjects = async () => {
    if (!search.trim()) {
      setResults([])
      setSelectedObject(null)
      setError('')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `${API_URL}/api/mythological-objects?search=${encodeURIComponent(search)}`
      )

      if (!response.ok) {
        throw new Error('Не вдалося отримати дані')
      }

      const data = await response.json()
      setResults(data.data || [])
    } catch {
      setError('Не вдалося підключитися до сервера.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (selectedObject) {
      document.getElementById('object-details')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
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
        <nav>
          <a href="#">Головна</a>
          <a href="#">Міфологічні істоти</a>
          <a href="#">Боги</a>
          <a href="#">Символи</a>
          <a href="#">Міфи та легенди</a>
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
            <br />
            міфи та легенди українського народу.
          </p>

          <div className="search">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') searchObjects()
              }}
              placeholder="Знайти міфологічний об'єкт..."
            />
            <button onClick={searchObjects}>Пошук</button>
          </div>

          {loading && <p className="status">Завантаження...</p>}
          {error && <p className="error">{error}</p>}

          <div className="ornament-bottom">─────── ◇ ───────</div>
        </section>

        {results.length > 0 && (
          <section className="results">
            <div className="section-heading">
              <span className="heading-symbol">✦</span>
              <h2>Результати пошуку</h2>
              <span className="heading-symbol">✦</span>
            </div>

            <div className="result-list">
              {results.map((object) => (
                <div className="result-card" key={object.id}>
                  <div className="card-decoration">◇</div>
                  <span className="result-type">
                    {object.type || 'Міфологічний об’єкт'}
                  </span>
                  <h3>{object.name}</h3>
                  <p>
                    {object.shortDescription ||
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
                onClick={() => setSelectedObject(null)}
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
            <div className="card">
              <div className="card-symbol">𓆩</div>
              <h3>Міфологічні істоти</h3>
              <p>
                Духи, демони та фантастичні створіння
                української міфологічної традиції.
              </p>
              <span className="card-line">─── ◇ ───</span>
            </div>

            <div className="card">
              <div className="card-symbol">☼</div>
              <h3>Боги та божества</h3>
              <p>
                Боги, надприродні сили та образи
                давнього міфологічного світу.
              </p>
              <span className="card-line">─── ◇ ───</span>
            </div>

            <div className="card">
              <div className="card-symbol">◉</div>
              <h3>Символи та обереги</h3>
              <p>
                Символіка, орнаменти, амулети
                та традиційні оберегові мотиви.
              </p>
              <span className="card-line">─── ◇ ───</span>
            </div>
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