import { createContext, useState } from "react"
// CAMBIO 1: Importamos también la versión
import { initialContactState, DATA_VERSION } from "../data/contactData"

export const ContactContext = createContext()

// CAMBIO 2: Función modificada para comparar versiones
function obtenerContactosIniciales() {
    const versionGuardada = localStorage.getItem('contacts_version')
    const contactosGuardados = localStorage.getItem('contacts')

    // Si la versión guardada es diferente a la del archivo, limpiamos y usamos el archivo
    if (versionGuardada !== DATA_VERSION) {
        localStorage.setItem('contacts_version', DATA_VERSION)
        localStorage.setItem('contacts', JSON.stringify(initialContactState))
        return initialContactState
    }

    // Si las versiones coinciden, usamos lo guardado en localStorage
    if (contactosGuardados !== null) {
        return JSON.parse(contactosGuardados)
    }

    return initialContactState
}

// NUEVO: Función para recuperar el usuario guardado
function obtenerUsuarioGuardado() {
    return localStorage.getItem('usuarioLogueado') || ''
}

export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(obtenerContactosIniciales())
    
    // MODIFICADO: Ahora arranca con el usuario guardado en localStorage (si existe)
    const [usuario, setUsuario] = useState(obtenerUsuarioGuardado)

    function actualizarContactos(nuevosContactos) {
        setContacts(nuevosContactos)
        localStorage.setItem('contacts', JSON.stringify(nuevosContactos))
    }

    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                return contact
            }
        }
        return null
    }

    function addNewMessage(contact_id, contenido) {
        const clonedContacts = []

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                const clonedContact = { ...contact }
                const clonedMensajes = [...contact.mensajes]

                clonedMensajes.push({
                    id: contact.mensajes.length + 1,
                    autor: 'YO',
                    contenido: contenido,
                    estado: 'ENVIADO',
                    fecha: 'Ahora'
                })
                clonedContact.mensajes = clonedMensajes
                clonedContacts.push(clonedContact)
            }
            else {
                clonedContacts.push(contact)
            }
        }

        actualizarContactos(clonedContacts)
    }

    function markAsRead(contact_id) {
        const clonedContacts = []

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                const clonedContact = { ...contact }
                clonedContact.mensajes_no_leidos = 0
                clonedContacts.push(clonedContact)
            }
            else {
                clonedContacts.push(contact)
            }
        }

        actualizarContactos(clonedContacts)
    }

    function addNewContact(nombre) {
        for (const contact of contacts) {
            if (contact.nombre.toLowerCase() === nombre.toLowerCase()) {
                return
            }
        }

        const nuevoContacto = {
            nombre: nombre,
            mensajes_no_leidos: 1,
            id: contacts.length + 1,
            ultima_conexion: 'Ahora',
            estado: 'Hola! Estoy usando WhatsApp',
            mensajes: [
                {
                    id: 1,
                    autor: nombre,
                    contenido: 'Hola! Me acabo de registrar',
                    estado: 'VISTO',
                    fecha: 'Ahora'
                }
            ]
        }

        const clonedContacts = [...contacts]
        clonedContacts.push(nuevoContacto)
        actualizarContactos(clonedContacts)
    }

    // Guardo el usuario en localStorage para que persista entre recargas de página
    function guardarUsuario(nombre) {
        setUsuario(nombre)
        localStorage.setItem('usuarioLogueado', nombre) 
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addNewMessage: addNewMessage,
        markAsRead: markAsRead,
        addNewContact: addNewContact,
        usuario: usuario,
        guardarUsuario: guardarUsuario
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}