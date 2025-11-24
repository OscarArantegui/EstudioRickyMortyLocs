import React from 'react';

function CharacterList({ characters, onCharacterClick, locationName }) {
    if (characters.length === 0) return <p>No hay residentes en este lugar.</p>;

    return (
        <div>
            <h2>Residentes de: {locationName}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                {characters.map((char) => (
                    <div 
                        key={char.id} 
                        onClick={() => onCharacterClick(char)}
                        style={{ cursor: 'pointer', width: '100px', textAlign: 'center' }}
                        >
                        <img 
                            src={char.image} 
                            alt={char.name} 
                            style={{ width: '100%', borderRadius: '50%' }}
                        />
                        <p style={{ fontSize: '12px', fontWeight: 'bold' }}>{char.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CharacterList;