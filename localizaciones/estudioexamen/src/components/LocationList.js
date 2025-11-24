import React from 'react';

function LocationList({ locations, onLocationClick }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
            {locations.map((loc) => (
            <div 
                key={loc.id} 
                onClick={() => onLocationClick(loc)}
                style={{ 
                    border: '1px solid #ddd', 
                    padding: '20px', 
                    borderRadius: '10px', 
                    cursor: 'pointer', 
                    backgroundColor: 'white',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                }}
            >
                <h3>{loc.name}</h3>
                <p>Tipo: {loc.type}</p>
                <p>Dimension: {loc.dimension}</p>
                <small>Residentes: {loc.residents.length}</small>
            </div>
            ))}
        </div>
    );
}

export default LocationList;