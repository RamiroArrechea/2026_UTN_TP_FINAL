import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import './ContactHeader.css'

export default function ContactHeader() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  return (
    <header className='chat-header'>
      <Link to={'/'} className='chat-volver'>← Chats</Link>
      <Link to={'/contact/' + contact.id + '/profile'} className='chat-contacto'>
        <span className='avatar' aria-hidden='true'>
          <svg className='menu-icono' width="26" height="26" viewBox='0 0 16 16' >
              <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
          </svg>
        </span>

        <span>
          <span className='chat-nombre'>{contact.nombre}</span>
          <span className='chat-conexion'>Últ. conexión: {contact.ultima_conexion}</span>
        </span>
      </Link>
    </header>
  )
}