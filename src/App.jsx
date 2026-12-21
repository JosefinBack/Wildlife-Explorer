"use strict";

import { useState, useEffect } from 'react';
import { getAnimalData } from './services/api.js';
import Header from './components/Header.jsx';
import AnimalCard from './components/AnimalCard.jsx';
import './App.css'

function App() {

  //skapa state
  const [animal, setAnimal] = useState(null);

  //Hämta information från api:erna
  useEffect(function effectUse() {

    async function loadAnimal() {
      let data = await getAnimalData("Diceros bicornis");
      setAnimal(data);
    }

    loadAnimal();

  }, []);

  console.log(animal);


  return (
    <div>
      <Header />
      <main>
        <h2>Välkommen till main</h2>


        {animal && <AnimalCard name={animal.name} />}


      </main>
    </div>
  );
}
export default App
