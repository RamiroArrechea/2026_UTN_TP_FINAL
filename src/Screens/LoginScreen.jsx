import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { ContactContext } from '../Context/ContactContext'


export function LoginScreen() {
    
    const [formState, setFormState] = useState({ name: '', password: '' })
    const contactContextValues = useContext(ContactContext)
    const navigate = useNavigate()

    function manejarInicioSesion(event) {
        event.preventDefault()

        const form = event.target
        const form_values = {
            name: form.name.value,
            password: form.password.value
        }

        setFormState(form_values)

        // Es una minima Validación de usuario Y contraseña 
        if (form_values.name.length >= 3 && form_values.password.length >= 4) {
            contactContextValues.guardarUsuario(form_values.name)
            form.reset() // Limpia los inputs tras login exitoso
            navigate('/') // Redirige al chat automáticamente
        }
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Iniciar sesión</h1>
                <form onSubmit={manejarInicioSesion}>
                    <label htmlFor='name'>Usuario</label>
                    <input type='text' id='name' name='name' />

                    <label htmlFor='password'>Contraseña</label>
                    <input type='password' id='password' name='password' />

                    <button type='submit'>Entrar</button>
                </form>

                {/* Errores */}
                {formState.name.length > 0 && formState.name.length < 3 && (
                    <p className='aviso-error'>El usuario debe tener al menos 3 caracteres</p>
                )}
                {formState.password.length > 0 && formState.password.length < 4 && (
                    <p className='aviso-error'>La contraseña debe tener al menos 4 caracteres</p>
                )}

                {/* Éxito (ya no necesita link, el navigate lo hace solo) */}
                {formState.name.length >= 3 && formState.password.length >= 4 && (
                    <p className='aviso-ok'>¡Bienvenido, {formState.name}! Redirigiendo...</p>
                )}

                <p>¿No tenés cuenta? <Link to={'/register'}>Registrate</Link></p>
            </main>
        </div>
    )
}