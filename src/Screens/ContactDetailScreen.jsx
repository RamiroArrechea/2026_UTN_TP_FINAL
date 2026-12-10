import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import MenuLateral from '../Components/MenuLateral/MenuLateral'
import ContactHeader from '../Components/ContactHeader/ContactHeader'
import MessagesList from '../Components/MessagesList/MessagesList'
import NewMessageForm from '../Components/NewMessageForm/NewMessageForm'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
  const contactContextValues = useContext(ContactContext)
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  if (contact === null) {
    return (
      <div className='pantalla-centrada'>
        <h1>Contacto no encontrado</h1>
        <Link to={'/'}>Volver a los chats</Link>
      </div>
    )
  }

  return (
    <div className='layout'>
      <MenuLateral 
      ocultarEnCelular={false}   
      usuario={contactContextValues.usuario} />

      {/* En celular la lista se esconde y se ve solo el chat */}
      <div className='layout-lista layout-lista-detalle'>
        <Sidebar />
      </div>

      <section className='chat'>
        <ContactHeader />
        <MessagesList />
        <NewMessageForm />
      </section>
    </div>
  )
}