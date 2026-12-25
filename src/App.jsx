"use strict";

import { useState } from 'react';
import Header from './components/Header.jsx';
import MenySection from './components/Meny.jsx';
import { getAnimalData } from './services/api.js';
import AnimalCard from './components/AnimalCard.jsx';
import AnimalsGrid from './components/ContentGrid.jsx';
import animalNames from './data/animalNames.js';
import './App.css'
import Footer from './components/Footer.jsx';

function App() {

  // STATES
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [animalDetails, setAnimalDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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


  async function selectAnimal(animal) {
    setSelectedAnimal(animal);
    setAnimalDetails(null);
    setError(null);
    setLoading(true);

    try {
      let data = await getAnimalData(animal.latinName);
      setAnimalDetails(data);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);

    }
  }


  let visibleAnimals = filterAnimals(selectedCategory);
  visibleAnimals = searchAnimals(visibleAnimals, searchText);


  let content;

  if (selectedAnimal === null) {
    content = (
      <div>
        <MenySection
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
          animalCount={visibleAnimals.length}
          searchText={searchText}
          setSearchText={setSearchText}
        />

        <AnimalsGrid
          animals={visibleAnimals}
          selectAnimal={selectAnimal}
        />
      </div>
    );

  } else {

    // Show info about choosen animal
    let animalContent;

    if (loading) {
      animalContent = <p>Loading animal information...</p>;

    } else if (error !== null) {
      animalContent = <p>{error}</p>;

    } else if (animalDetails !== null) {

      let imageName = selectedAnimal.name.toLowerCase().replaceAll(" ", "-");
      let imagePath = `${import.meta.env.BASE_URL}images/${imageName}.jpg`;

      animalContent = (
        <AnimalCard
          name={animalDetails.name}
          latinName={animalDetails.latinName}
          category={animalDetails.category}
          image={imagePath}
          conservationStatusName={animalDetails.conservationStatusName}
          conservationStatus={animalDetails.conservationStatus}
          description={animalDetails.description}
          wikipediaURL={animalDetails.wikipediaURL}
          extraPhotos={animalDetails.extraPhotos}
        />
      );
    }

    content = (
      <div>
        <div className="buttonDIV">
          <button
            className="backButton"
            onClick={function () {
              setSelectedAnimal(null);
            }}
            disabled={loading}>
            Back to animals
          </button>
        </div>

        {animalContent}
      </div>
    );
  }


  return (
    <div>
      <Header />
      <main>
        {content}
        <Footer />
      </main>
    </div>
  );
}

export default App;
