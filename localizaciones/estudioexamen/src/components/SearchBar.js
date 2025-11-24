import React, { useState } from 'react';

function SearchBar({ onSearch }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        setInput(e.target.value);
        e.preventDefault(); // Evita que la página se recargue
        onSearch(input); // Envía el texto al componente padre
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px', textAlign: 'center' }}>
            <input
                type="text"
                placeholder="Buscar dimensión, planeta..."
                value={input}
                onChange={handleSubmit}
                style={{ padding: '10px', width: '200px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <button type="submit" style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer' }}>
            Buscar
            </button>
        </form>
    );
}

export default SearchBar;