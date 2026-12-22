"use strict";

import { useState, useEffect } from 'react';
import { getAnimalData, getAnimalPhotos } from './services/api.js';
import Header from './components/Header.jsx';
import MenySection from './components/Meny.jsx';
import AnimalCard from './components/AnimalCard.jsx';
import AnimalsGrid from './components/ContentGrid.jsx';
import animalNames from './data/animalNames.js';
import './App.css'

function App() {

  //skapa state
  const [animals, setAnimals] = useState([]);
  const [testImages, setTestImages] = useState([]);
  const [selectedAnimal, setSelectedAnimal] = useState(
    animalNames[0].latinName
  );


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


  async function testPhotos() {
    try {
      let observations = await getAnimalPhotos(selectedAnimal);

      let photos = [];

      for (let i = 0; i < observations.length; i++) {
        for (let j = 0; j < observations[i].photos.length; j++) {
          photos.push(observations[i].photos[j]);
        }
      }

      console.table(photos);
      setTestImages(photos);

    } catch (error) {
      console.error(error);
    }
  }


  return (
    <div>
      <Header />
      <main>
        <h2>Välkommen till main</h2>

        <MenySection />


        <select
          value={selectedAnimal}
          onChange={function (event) {
            setSelectedAnimal(event.target.value);
            setTestImages([]);
          }}
        >
          {animalNames.map(function (animal) {
            return (
              <option
                key={animal.latinName}
                value={animal.latinName}
              >
                {animal.name}
              </option>
            );
          })}
        </select>

        <button onClick={testPhotos}>Test photos</button>


        <div className="testImageGrid">
          {testImages.map(function (photo) {
            return (
              <div key={photo.id}>
                <img
                  src={photo.url.replace("square", "medium")}
                  alt="Black Rhinoceros"
                />

                <p>{photo.attribution}</p>
                <p>{photo.license_code}</p>

                <a
                  href={photo.url.replace("square", "original")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open original image
                </a>
              </div>
            );
          })}
        </div>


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
