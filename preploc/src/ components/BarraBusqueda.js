import React, {useState} from 'react'

const BarraBusqueda = ({onSearch}) => {
    const [texto, setTexto] = useState('')

    const guardarEscritura = (event) => {
        setTexto(event.target.value)
        onSearch(event.target.value)
    }


    return (  
        <div>
            <input 
                type="text" 
                placeholder="Buscar location" 
                value={texto}
                onChange={guardarEscritura}
            />
            <button onClick={() => onSearch(texto)}>Buscar</button>
        </div>
    );
}

export default BarraBusqueda;