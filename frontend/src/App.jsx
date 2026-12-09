
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [juegos, setJuegos] = useState([])
  const [plataformas, setPlataformas] = useState([])
  const [buscar, setBuscar] = useState('')
  const [filtroPlataformas, setFiltroPlataformas] = useState([])
  const [filtroGeneros, setFiltroGeneros] = useState([])
  const [orden, setOrden] = useState('nuevo')
  const [seleccionado, setSeleccionado] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/videojuegos/')
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Error al cargar videojuegos')
        return respuesta.json()
      })
      .then(datos => setJuegos(datos))
      .catch(error => setError(error.message))

    fetch('/api/plataformas/')
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Error al cargar plataformas')
        return respuesta.json()
      })
      .then(datos => setPlataformas(datos))
      .catch(error => setError(error.message))
  }, [])

  function cambiarPlataforma(id) {
    if (filtroPlataformas.includes(id)) {
      setFiltroPlataformas(filtroPlataformas.filter(p => p !== id))
    } else {
      setFiltroPlataformas([...filtroPlataformas, id])
    }
  }

  function cambiarGenero(genero) {
    if (filtroGeneros.includes(genero)) {
      setFiltroGeneros(filtroGeneros.filter(g => g !== genero))
    } else {
      setFiltroGeneros([...filtroGeneros, genero])
    }
  }

  function limpiarFiltros() {
    setBuscar('')
    setFiltroPlataformas([])
    setFiltroGeneros([])
  }

  function nombresPlataformas(juego) {
    return plataformas.filter(p => juego.plataformas.includes(p.id))
  }

  const generos = [...new Set(juegos.map(juego => juego.genero))].sort()

  const juegosFiltrados = juegos.filter(juego => {
    const titulo = juego.titulo.toLowerCase().includes(buscar.toLowerCase())
    const plataforma = filtroPlataformas.length === 0 ||
      filtroPlataformas.some(id => juego.plataformas.includes(id))
    const genero = filtroGeneros.length === 0 ||
      filtroGeneros.includes(juego.genero)

    return titulo && plataforma && genero
  }).sort((a, b) => {
    if (orden === 'nuevo') return b.anio - a.anio
    if (orden === 'antiguo') return a.anio - b.anio
    return a.titulo.localeCompare(b.titulo)
  })

  return (
    <div>
      <header className="barra">
        <div className="marca">
          <strong>VGDB</strong>
          <span>Video Game Database</span>
        </div>

        <input
          className="buscador"
          type="text"
          placeholder="Buscar juegos..."
          value={buscar}
          onChange={e => setBuscar(e.target.value)}
        />

        <nav>
          <button className="activo">Catálogo</button>
          <a href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer">
            Admin
          </a>
        </nav>
      </header>

      <main className="layout">
        <aside className="filtros">
          <div className="filtros-titulo">
            <strong>Filtrar juegos</strong>
            <button onClick={limpiarFiltros}>Limpiar</button>
          </div>

          <h3>Plataforma</h3>

          {plataformas.map(p => (
            <label className="opcion" key={p.id}>
              <input
                type="checkbox"
                checked={filtroPlataformas.includes(p.id)}
                onChange={() => cambiarPlataforma(p.id)}
              />
              <span>{p.nombre}</span>
              <small>
                {juegos.filter(j => j.plataformas.includes(p.id)).length}
              </small>
            </label>
          ))}

          <h3>Género</h3>

          {generos.map(g => (
            <label className="opcion" key={g}>
              <input
                type="checkbox"
                checked={filtroGeneros.includes(g)}
                onChange={() => cambiarGenero(g)}
              />
              <span>{g}</span>
              <small>
                {juegos.filter(j => j.genero === g).length}
              </small>
            </label>
          ))}
        </aside>

        <section className="contenido">
          <h1>Catálogo de videojuegos</h1>
        

          <div className="herramientas">
            <span>
              Mostrando {juegosFiltrados.length} de {juegos.length} juegos
            </span>

            <select value={orden} onChange={e => setOrden(e.target.value)}>
              <option value="nuevo">Año (más reciente)</option>
              <option value="antiguo">Año (más antiguo)</option>
              <option value="titulo">Título (A-Z)</option>
            </select>
          </div>

          {error && <p>{error}</p>}

          <div className="catalogo">
            {juegosFiltrados.map(juego => (
              <div
                className="card"
                key={juego.id}
                onClick={() => setSeleccionado(juego)}
              >
                {juego.portada ? (
                  <img src={juego.portada} alt={juego.titulo} />
                ) : (
                  <div className="sin-portada">Sin portada</div>
                )}

                <div className="card-info">
                  <h3>{juego.titulo}</h3>

                  <p className="metadata">
                    {juego.anio} · {juego.genero}
                  </p>

                  <p className="descripcion">
                    {juego.descripcion}
                  </p>

                  <div className="etiquetas">
                    {nombresPlataformas(juego).map(p => (
                      <span key={p.id}>{p.nombre}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!error && juegosFiltrados.length === 0 && (
            <p>No se encontraron videojuegos.</p>
          )}
        </section>
      </main>

      {seleccionado && (
        <div className="fondo-modal" onClick={() => setSeleccionado(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button
              className="cerrar"
              onClick={() => setSeleccionado(null)}
            >
              ×
            </button>

            {seleccionado.portada && (
              <img src={seleccionado.portada} alt={seleccionado.titulo} />
            )}

            <div className="modal-info">
              <h2>{seleccionado.titulo}</h2>
              <p><strong>Año:</strong> {seleccionado.anio}</p>
              <p><strong>Género:</strong> {seleccionado.genero}</p>
              <p><strong>Desarrolladora:</strong> {seleccionado.desarrolladora}</p>
              <p><strong>Disponibilidad:</strong> {seleccionado.disponibilidad === 'multiplataforma' ? 'Multiplataforma' : 'Exclusivo'}</p>
              <p>
                <strong>Plataformas:</strong>{' '}
                {nombresPlataformas(seleccionado).map(p => p.nombre).join(', ')}
              </p>
              <p>{seleccionado.descripcion}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
