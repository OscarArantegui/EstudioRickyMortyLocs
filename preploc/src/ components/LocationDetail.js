import React from 'react'

const LocationDetails = ({location, onClick}) => {
    return (  
        <div onClick={onClick} style={{border: '1px solid black', margin: '10px', padding: '10px', cursor: 'pointer'}}> 
            <h2>{location.name}</h2>
            <p><strong>Type:</strong> {location.type}</p>
            <p><strong>Dimension:</strong> {location.dimension}</p>
            <p><strong>Residents:</strong> {location.residents.length}</p>
        </div>
    );
}

export default LocationDetails;