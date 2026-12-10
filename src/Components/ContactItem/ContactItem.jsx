import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import './ContactItem.css'

/*
*/
export default function ContactItem(props) {
    const contact = props.contact
    const ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
    const contactContextValues = useContext(ContactContext)

    function manejarClickContacto() {
        contactContextValues.markAsRead(contact.id)
    }

    return (
        <li>
            <Link to={'/contact/' + contact.id} className='contacto' onClick={manejarClickContacto}>
                <span className='avatar' aria-hidden='true'>
                    <svg className='menu-icono' viewBox='0 0 16 16' >
                        <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                    </svg>
                    
                </span>
                <span className='contacto-info'>
                    <span className='contacto-fila'>
                        <span className='contacto-nombre'>{contact.nombre}</span>
                        <span className='contacto-hora'>{contact.ultima_conexion}</span>
                    </span>
                    <span className='contacto-fila'>
                        <span className='contacto-ultimo'>{ultimo_mensaje}</span>
                        {/* Globito verde: solo si hay mensajes sin leer (como en la clase 22) */}
                        {
                            contact.mensajes_no_leidos > 0
                            &&
                            <span className='contacto-no-leidos' aria-label={contact.mensajes_no_leidos + ' sin leer'}>
                                {contact.mensajes_no_leidos}
                            </span>
                        }
                    </span>
                </span>
            </Link>
        </li>
    )
}