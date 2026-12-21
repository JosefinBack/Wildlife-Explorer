"use strict";

import { useState, useEffect } from 'react';
import { getAnimalData } from './services/api.js';
import Header from './components/Header.jsx';
import MenySection from './components/Meny.jsx';
import AnimalCard from './components/AnimalCard.jsx';
import AnimalsGrid from './components/ContentGrid.jsx';
import animalNames from './data/animalNames.js';
import './App.css'

function App() {

  //skapa state
  const [animals, setAnimals] = useState([]);


  //Hämta information från api:erna
  // useEffect(function effectUse() {
  //   getMoreAnimals();
  // }, [])


  async function getMoreAnimals() {
    let animalList = [];

    for (let i = 0; i < animalNames.length; i++) {
      let animalName = animalNames[i];
      let data = await getAnimalData(animalName);
      animalList.push(data);
    }
    setAnimals(animalList);
  }

  console.log(animals)


  return (
    <div>
      <Header />
      <main>
        <h2>Välkommen till main</h2>

        <MenySection />

        <AnimalsGrid />


        {animals.map(function (animal) {
          return (
            <AnimalCard
              key={animal.id}
              name={animal.name}
              latinName={animal.latinName}
              image={animal.image}
              category={animal.category}
              conservationStatusName={animal.conservationStatusName}
              conservationStatus={animal.conservationStatus}
              description={animal.description}
            />
          );
        })}



      </main>
    </div>
  );
}
export default App;
