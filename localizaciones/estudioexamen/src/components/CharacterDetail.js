import React from 'react';

function CharacterDetail({ character, onClose }) {
    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', maxWidth: '400px', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', right: '10px', top: '10px' }}>X</button>
                <img src={character.image} alt={character.name} style={{ width: '100%', borderRadius: '10px' }} />
                <h2>{character.name}</h2>
                <p>Estado: {character.status}</p>
                <p>Especie: {character.species}</p>
                <p>Origen: {character.origin.name}</p>
            </div>
        </div>
    );
}

export default CharacterDetail;