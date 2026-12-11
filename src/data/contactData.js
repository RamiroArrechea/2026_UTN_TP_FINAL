export const initialContactState = [
    {
        nombre: 'Papa',
        mensajes_no_leidos: 1,
        id: 1,
        ultima_conexion: 'Hoy 17:30',
        estado: 'Baila y se feliz que la vida es una.',
        mensajes: [
            {
                id: 1,
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                id: 2,
                autor: 'Papa',
                contenido: "Hola, como andas!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                id: 3,
                autor: 'YO',
                contenido: "bien, y vos? estas en tu casa, tomamos unos mates?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
    },
    {
        nombre: 'Ma',
        mensajes_no_leidos: 0,
        id: 2,
        ultima_conexion: 'Hoy 14:30',
        estado: 'Siempre de dia',
        mensajes: [
            {
                id: 1,
                autor: 'YO',
                contenido: "Hola ma!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                id: 2,
                autor: 'Ma',
                contenido: "Hola! como estas?",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                id: 3,
                autor: 'YO',
                contenido: "Bien, sabes que estaba hablando con papa y me dejo en visto ¿todo bien?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            },
            {
                id: 4,
                autor: 'Ma',
                contenido: "dale, ahora veo qeu paso",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
    },
    {
        nombre: 'Amor',
        mensajes_no_leidos: 1,
        id: 3,
        ultima_conexion: 'Hoy 12:10',
        estado: 'Disponible',
        mensajes: [
            {
                id: 1,
                autor: 'YO',
                contenido: "hola amor, como estas? sigue en pie lo de mañana?",
                estado: "VISTO",
                fecha: "Hoy a las 11:45"
            },
            {
                id: 2,
                autor: 'Amor',
                contenido: "no, quiero quedarme en casa!",
                estado: "VISTO",
                fecha: "Hoy a las 11:50"
            },
            {
                id: 3,
                autor: 'YO',
                contenido: "Dale, nos quedamos viendo una peli",
                estado: "VISTO",
                fecha: "Hoy a las 12:05"
            }
        ]
    },
    {
        nombre: 'Martin',
        mensajes_no_leidos: 1,
        id: 4,
        ultima_conexion: 'Ayer 22:15',
        estado: 'En el gimnasio',
        mensajes: [
            {
                id: 1,
                autor: 'Martin',
                contenido: "Vamos al partido el sabado?",
                estado: "VISTO",
                fecha: "Ayer a las 21:00"
            },
            {
                id: 2,
                autor: 'YO',
                contenido: "Si, contá conmigo",
                estado: "VISTO",
                fecha: "Ayer a las 22:10"
            },
            {
                id: 3,
                autor: 'Martin',
                contenido: "Genial! Te paso a buscar a las 15",
                estado: "VISTO",
                fecha: "Hoy a las 10:20"
            }
        ]
    },
    {
        nombre: 'Sofia',
        mensajes_no_leidos: 1,
        id: 5,
        ultima_conexion: 'Hoy 09:05',
        estado: 'Cafe y codigo',
        mensajes: [
            {
                id: 1,
                autor: 'Sofia',
                contenido: "Buen dia! Viste la clase 28?",
                estado: "VISTO",
                fecha: "Hoy a las 08:50"
            },
            {
                id: 2,
                autor: 'YO',
                contenido: "Si, la del deploy en Vercel",
                estado: "VISTO",
                fecha: "Hoy a las 08:55"
            },
            {
                id: 3,
                autor: 'Sofia',
                contenido: "Genial, despues me pasas el link",
                estado: "VISTO",
                fecha: "Hoy a las 09:00"
            }
        ]
    },
    {
        nombre: 'Familia',
        mensajes_no_leidos: 2,
        id: 6,
        ultima_conexion: 'Hoy 13:40',
        estado: 'Grupo familiar',
        mensajes: [
            {
                id: 1,
                autor: 'Familia',
                contenido: "El domingo almorzamos en casa",
                estado: "VISTO",
                fecha: "Hoy a las 13:30"
            },
            {
                id: 2,
                autor: 'YO',
                contenido: "Llevo el postre",
                estado: "VISTO",
                fecha: "Hoy a las 13:40"
            },
            {
                id: 3,
                autor: 'Familia',
                contenido: "Buenisimo! Traé helado",
                estado: "VISTO",
                fecha: "Hoy a las 14:00"
            },
            {
                id: 4,
                autor: 'Familia',
                contenido: "Y no llegues tarde",
                estado: "VISTO",
                fecha: "Hoy a las 14:05"
            }
        ]
    }
    
]

export const DATA_VERSION = '1.0';