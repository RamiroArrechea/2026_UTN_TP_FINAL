import React, { useContext, useState } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactList from '../ContactList/ContactList'
import './Sidebar.css'

export default function Sidebar() {
  const [busqueda, setBusqueda] = useState('')
  const [filtroActivo, setFiltroActivo] = useState('todos') // ← NUEVO: estado del filtro

  const result = useContext(ContactContext)
  
  // Tu lógica de conteo (INTACTA)
  let total_no_leidos = 0
  for (const contact of result.contacts) {
    total_no_leidos = total_no_leidos + contact.mensajes_no_leidos
  }

  function manejarCambioBusqueda(event) {
    setBusqueda(event.target.value)
  }

  // ← NUEVO: Función que combina búsqueda por nombre + filtro de estado
  function aplicarFiltros(contact) {
    // Filtro por nombre (búsqueda)
    const coincideNombre = contact.nombre.toLowerCase().includes(busqueda.toLowerCase())
    
    // Filtro por estado (todos / no leídos / favoritos)
    let coincideFiltro = true
    if (filtroActivo === 'no_leidos') {
      coincideFiltro = contact.mensajes_no_leidos > 0
    } else if (filtroActivo === 'favoritos') {
      coincideFiltro = contact.favorito === true // ← Si tenés esta propiedad en tus contactos
    }
    
    return coincideNombre && coincideFiltro
  }

  return (
    <aside className='sidebar'>
      {/*Header del sideBar */}
      <header className='sidebar-header'>
        <h1 className='sidebar-titulo'>WhatsApp</h1>
        
        <div className='sidebar-header-botones'>
            {/* Botón de los 3 puntitos */}
          <button 
            type='button' 
            className='btn-header btn-header-transparente' 
            title='Menú' 
            aria-label='Menú'
          >
            <svg className='btn-header-icono' viewBox='0 0 24 24'>
              <circle cx="12" cy="5" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="12" cy="19" r="2" />
            </svg>  
          </button>

          {/* Botón verde del "+" */}
          <button 
            type='button' 
            className='btn-header' 
            title='Nuevo chat - Crtl+Alt+N' 
            aria-label='Nuevo chat'
          >
            <svg className='btn-header-icono' viewBox='0 0 24 24'>
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </header>
     
      {/*BUSCADOR */}
      <div className='sidebar-buscador'>
        <label htmlFor='busqueda' className='solo-lector'>Buscar contactos por nombre</label>
        <input
          type='search'
          id='busqueda'
          name='busqueda'
          placeholder='Buscar un chat o iniciar uno nuevo'
          value={busqueda}
          onChange={manejarCambioBusqueda}
        />
      </div>

      {/* ← NUEVO: Fila de botones filtros */}
      <div className='sidebar-filtros'>
        <button 
          type='button'
          className={`filtro-btn ${filtroActivo === 'todos' ? 'activo' : ''}`}
          onClick={() => setFiltroActivo('todos')}
        >
          <span>Todos</span>
        </button>
        
        <button 
          type='button'
          className={`filtro-btn ${filtroActivo === 'no_leidos' ? 'activo' : ''}`}
          onClick={() => setFiltroActivo('no_leidos')}
        >
          <span>No leídos</span> {total_no_leidos > 0 && <span className='filtro-contador'>{total_no_leidos}</span>}
        </button>
        
        <button 
          type='button'
          className={`filtro-btn ${filtroActivo === 'favoritos' ? 'activo' : ''}`}
          onClick={() => setFiltroActivo('favoritos')}
        >
          <span>Favoritos</span>
        </button>
      </div>

      {/* ← MODIFICADO: Pasamos la función de filtrado combinado */}
      <ContactList filtroNombre={busqueda} filtroActivo={filtroActivo} aplicarFiltros={aplicarFiltros} />
    </aside>
  )
}