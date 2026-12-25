"use strict";

import PhotoCredit from "./PhotoCredit.jsx";

function AnimalsGrid(props) {

    let sortedAnimals = [...props.animals];

    sortedAnimals.sort(function (a, b) {
        return a.name.localeCompare(b.name);
    });

    return (
        <div className="gridMain">
            {sortedAnimals.map(function (animal) {

                let imageName = animal.name.toLowerCase().replaceAll(" ", "-");
                let imagePath = `${import.meta.env.BASE_URL}images/${imageName}.jpg`;

                return (
                    <div className="gridAnimal" key={animal.latinName}
                        onClick={function () {
                            props.selectAnimal(animal);
                        }}>

                        <img src={imagePath} alt={animal.name} />

                        <div className="gridAnimalNames">
                            <p className="paragrafNoMargin animalName">{animal.name}</p>
                            <p className="paragrafNoMargin animalLatinName">{animal.latinName}</p>
                            <PhotoCredit latinName={animal.latinName} />
                        </div>
                    </div>
                );
            })}
        </div>
    )
}

export default AnimalsGrid;