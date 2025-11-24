import React from 'react'
import PersonajeDetails from './PersonajeDetails'
import { useState, useEffect } from 'react'
const PersonajesList = ({personajes}) => {

    const [personajes, setPersonajes] = useState([])
    
    const fetchPersonajes = async () => {
        const data = await fetch(personajes)
        const personajes = await data.json()
        setPersonajes(personajes.results)
    }
    
    useEffect(() => {
        fetchPersonajes()
    }, [])


    return ( 
        <div>
            {
                personajes.map((personaje) => (
                    <PersonajeDetails
                    key={personaje.id}
                    personaje={personaje}
                    onClick={() => (personaje)}
                    />  
                ))
            }
        </div>
    );
}
export default PersonajesList;