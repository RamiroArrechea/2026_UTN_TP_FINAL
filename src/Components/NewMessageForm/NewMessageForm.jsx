import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import { ContactContext } from '../../Context/ContactContext'
import './NewMessageForm.css'

export default function NewMessageForm() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contactContextValues = useContext(ContactContext)
  const contact = contactDetailContextValues.contact_selected

  function manejarEnvioMensaje(event) {
    event.preventDefault()

    const form = event.target
    const contenido = form.mensaje.value

    if (contenido === '') {
      return
    }

    contactContextValues.addNewMessage(contact.id, contenido)

    form.mensaje.value = ''
  }

  return (
    <form className='chat-form' onSubmit={manejarEnvioMensaje}>
      <label htmlFor='mensaje' className='solo-lector'>Escribe un mensaje</label>
      <input
        type='text'
        id='mensaje'
        name='mensaje'
        placeholder='Escribí un mensaje'
        autoComplete='off'
        
      />
      <svg width="26" height="26" viewBox="0 0 16 16">
  <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/>
  <path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3"/>
</svg>
      {/*<button type='submit'>Enviar</button>*/}
    </form>
  )
}