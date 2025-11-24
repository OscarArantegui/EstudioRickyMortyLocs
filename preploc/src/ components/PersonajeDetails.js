import React from 'react'

const PersonajeDetails = ({personaje}) => {
    return ( 
        <div style={{border: '1px solid black', margin: '10px', padding: '10px'}}> 
            <h2>{personaje.name}</h2>
            <img src={personaje.image} alt={personaje.name} />
            <p><strong>Status:</strong> {personaje.status}</p>
            <p><strong>Species:</strong> {personaje.species}</p>
        </div>
    )
}

export default PersonajeDetails;