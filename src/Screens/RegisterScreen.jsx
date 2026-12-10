import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { ContactContext } from '../Context/ContactContext'

export default function RegisterScreen() {
    const [formState, setFormState] = useState({ name: '', password: '' })
    const contactContextValues = useContext(ContactContext)
    const navigate = useNavigate()

    function manejarRegistro(event) {
        event.preventDefault()

        const form = event.target
        const form_values = {
            name: form.name.value,
            password: form.password.value
        }

        setFormState(form_values)

        // Validación de usuario Y contraseña
        if (form_values.name.length >= 3 && form_values.password.length >= 4) {
            contactContextValues.guardarUsuario(form_values.name)
            contactContextValues.addNewContact(form_values.name)
            form.reset() // Limpia los inputs tras registro exitoso
            navigate('/') // Redirige al chat automáticamente
        }
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Crear cuenta</h1>
                <form onSubmit={manejarRegistro}>
                    <label htmlFor='name'>Usuario</label>
                    <input type='text' id='name' name='name' />

                    <label htmlFor='password'>Contraseña</label>
                    <input type='password' id='password' name='password' />

                    <button type='submit'>Registrarme</button>
                </form>

                {/* Errores */}
                {formState.name.length > 0 && formState.name.length < 3 && (
                    <p className='aviso-error'>El usuario debe tener al menos 3 caracteres</p>
                )}
                {formState.password.length > 0 && formState.password.length < 4 && (
                    <p className='aviso-error'>La contraseña debe tener al menos 4 caracteres</p>
                )}

                {/* Éxito */}
                {formState.name.length >= 3 && formState.password.length >= 4 && (
                    <p className='aviso-ok'>¡Cuenta creada, {formState.name}! Redirigiendo...</p>
                )}

                <p>¿Ya tenés cuenta? <Link to={'/login'}>Iniciá sesión</Link></p>
            </main>
        </div>
    )
}