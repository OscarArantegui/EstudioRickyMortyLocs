import React,{useEffect, useState} from 'react';
import BarraBusqueda from './ components/BarraBusqueda';
import LocationsList from './ components/LocationsList';
import './App.css';
//Aplicación principal
function App() {
  const [locations, setLocations] = useState([])
  const [buscarLocation, setBuscarLocation] = useState('')

  const fetchLocations = async () => {
    const url = `https://rickandmortyapi.com/api/location/?name=${buscarLocation}`
    const data = await fetch(url)
    const locations = await data.json()
    setLocations(locations.results || [])
  }

  useEffect(() => {
    fetchLocations()
  }, [buscarLocation])

  const guardarEscritura = (texto) => {
    setBuscarLocation(texto)
  }

  return (
    <div className="App">
      <BarraBusqueda onSearch={guardarEscritura}/>
      <LocationsList locations={locations}/>
    </div>
  );
}

export default App;
