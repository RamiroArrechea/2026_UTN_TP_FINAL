import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { ContactContext } from '../Context/ContactContext'

import Sidebar from "../Components/Sidebar/Sidebar"
import MenuLateral from "../Components/MenuLateral/MenuLateral"
import NotContactSelected from "../Components/NotContactSelected/NotContactSelected"

export default function HomeScreen() {
    const contactContextValues = useContext(ContactContext)
    const navigate = useNavigate()

    
    // Protección de ruta
    useEffect(() => {
        // Si no hay usuario logueado, redirige a la página de login
        if (!contactContextValues.usuario) {
            navigate('/login')
        }
    }, [contactContextValues.usuario, navigate])

    // Evita que se vea el contenido por un instante antes de redirigir
    if (!contactContextValues.usuario) {
        return null
    }

    return (
        <div className='layout'>
            <MenuLateral usuario={contactContextValues.usuario} />

            <div className='layout-lista'>
                <Sidebar />
            </div>

            <NotContactSelected />
        </div>
    )
}