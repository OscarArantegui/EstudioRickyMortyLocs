import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import LocationList from './components/LocationList';
import CharacterList from './components/CharacterList';
import CharacterDetail from './components/CharacterDetail';

function App() {
    // Estados para almacenar datos
    const [locations, setLocations] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null); // Lugar clickeado
    const [locationCharacters, setLocationCharacters] = useState([]); // Personajes de ese lugar
    const [selectedCharacter, setSelectedCharacter] = useState(null); // Personaje clickeado (para detalle)
    const [loading, setLoading] = useState(false);

    // Cargar localizaciones al iniciar
    useEffect(() => {
        fetchLocations();
    }, []);

    // Función para buscar localizaciones
    const fetchLocations = async (name = '') => {
        setLoading(true);
        setSelectedLocation(null); // Reseteamos selección al buscar de nuevo
        try {
            const url = name 
                ? `https://rickandmortyapi.com/api/location/?name=${name}`
                : 'https://rickandmortyapi.com/api/location';
            
            const res = await fetch(url);
            const data = await res.json();
            setLocations(data.results || []);
        } catch (error) {
            console.error("Error cargando lugares:", error);
            setLocations([]);
        }
        setLoading(false);
    };

    // Cuando haces click en un lugar (Tierra, etc.)
    const handleLocationClick = async (location) => {
        setSelectedLocation(location);
        setLoading(true);
        
        // TRUCO: La API nos da urls como "https://.../character/1". 
        // Necesitamos sacar los IDs (1, 2, 5) para pedirlos todos juntos.
        const residentIds = location.residents.map(url => url.split('/').pop()).join(',');

        if (residentIds) {
            try {
                // Pedimos múltiples personajes a la vez: /api/character/1,2,3
                const res = await fetch(`https://rickandmortyapi.com/api/character/${residentIds}`);
                const data = await res.json();
                // Si solo hay un residente, la API devuelve un objeto, si hay varios, un array.
                // Nos aseguramos de que siempre sea un array.
                setLocationCharacters(Array.isArray(data) ? data : [data]);
            } catch (error) {
                console.error("Error cargando residentes");
                setLocationCharacters([]);
            }
        } else {
            setLocationCharacters([]); // Lugar sin gente
        }
        setLoading(false);
    };

    return (
        <div className="App">
            <h1>Explorador de Universos Rick y Morty 🌍</h1>
            
            <SearchBar onSearch={fetchLocations} />

            {loading && <p>Cargando datos del multiverso...</p>}

            {/* Si NO hemos seleccionado un lugar, mostramos la lista de lugares */}
            {!selectedLocation && !loading && (
                <LocationList locations={locations} onLocationClick={handleLocationClick} />
            )}

            {/* Si SÍ hemos seleccionado un lugar, mostramos sus personajes y un botón para volver */}
            {selectedLocation && !loading && (
                <div>
                    <button 
                        onClick={() => setSelectedLocation(null)} 
                        style={{ marginBottom: '20px', padding: '10px', background: '#eee' }}
                    >
                        ⬅ Volver a la lista de lugares
                    </button>
                    
                    <CharacterList 
                        characters={locationCharacters} 
                        locationName={selectedLocation.name}
                        onCharacterClick={setSelectedCharacter}
                    />
                </div>
            )}

            {/* Si hemos clickeado un personaje, mostramos el modal */}
            {selectedCharacter && (
                <CharacterDetail 
                character={selectedCharacter} 
                onClose={() => setSelectedCharacter(null)} 
                />
            )}
        </div>
    );
}

export default App;