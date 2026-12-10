import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactItem from '../ContactItem/ContactItem'
import './ContactList.css'

export default function ContactList(props) {

    const result = useContext(ContactContext)
    const contacts = result.contacts

    if (contacts.length === 0) {
        return <span>No hay contactos agregados</span>
    }

    /* 
    Ya no necesitamos filtrar por nombre aquí, 
    porque eso lo hacemos en el componente padre (Sidebar) 
    y le pasamos los contactos filtrados como props.

    const busqueda = props.filtroNombre.toLowerCase()
    const contactosFiltrados = []
    for (const contact of contacts) {
        if (contact.nombre.toLowerCase().includes(busqueda)) {
            contactosFiltrados.push(contact)
        }
    }*/

    /* ← REEMPAZADO POR: Usamos la función aplicarFiltros que viene del Sidebar
    ej: si el filtro activo es "no leídos", solo mostramos los contactos con mensajes sin leer.    
    */
    const contactosFiltrados = contacts.filter(props.aplicarFiltros)

    if (contactosFiltrados.length === 0) {
        return <p className='contactos-vacio'>No se encontraron chats</p>
    }

    const contactListJSX = []
    for (const contact of contactosFiltrados) {
        contactListJSX.push(
            <ContactItem key={contact.id} contact={contact} />
        )
    }

    return (
        <ul className='contactos'>
            {contactListJSX}
        </ul>
    )
}