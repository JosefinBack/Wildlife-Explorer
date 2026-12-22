"use strict";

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
                            props.setSelectedAnimal(animal);
                        }}>

                        <img src={imagePath} alt={animal.name} />
                        <p className="paragrafNoMargin animalName">{animal.name}</p>
                        <p className="paragrafNoMargin animalLatinName">{animal.latinName}</p>
                    </div>
                );
            })}
        </div>
    )
}

export default AnimalsGrid;