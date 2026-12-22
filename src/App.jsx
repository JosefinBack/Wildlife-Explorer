"use strict";

import { useState, useEffect } from 'react';
import { getAnimalData } from './services/api.js';
import Header from './components/Header.jsx';
import MenySection from './components/Meny.jsx';
import AnimalCard from './components/AnimalCard.jsx';
import AnimalsGrid from './components/ContentGrid.jsx';
import animalNames from './data/animalNames.js';
import './App.css'
import Footer from './components/Footer.jsx';

function App() {

  // STATES
  const [animals, setAnimals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");

  // FUNCTIONS
  function filterAnimals(category) {
    let filteredAnimals = [];

    if (category === "all") {
      filteredAnimals = [...animalNames];

    } else {

      for (let i = 0; i < animalNames.length; i++) {
        if (animalNames[i].category === category) {
          filteredAnimals.push(animalNames[i]);
        }
      }
    }

    return filteredAnimals;
  }




  function searchAnimals(animals, searchText) {
    let searchedAnimals = [];
    searchText = searchText.toLowerCase().trim();

    for (let i = 0; i < animals.length; i++) {
      if (animals[i].name.toLowerCase().includes(searchText) || animals[i].latinName.toLowerCase().includes(searchText)) {
        searchedAnimals.push(animals[i]);
      }
    }
    return searchedAnimals;
  }


  //Hämta information från api:erna
  // useEffect(function effectUse() {
  //   getMoreAnimals();
  // }, [])


  // FUNCTION CALLS
  let visibleAnimals = filterAnimals(selectedCategory);
  visibleAnimals = searchAnimals(visibleAnimals, searchText);

  return (
    <div>
      <Header />
      <main>

        <MenySection
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
          animalCount={visibleAnimals.length}
          searchText={searchText}
          setSearchText={setSearchText}
        />

        <AnimalsGrid animals={visibleAnimals} />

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

        <Footer />
      </main>
    </div>
  );
}

export default App;
