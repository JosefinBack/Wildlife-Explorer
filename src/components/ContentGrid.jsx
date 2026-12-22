"use strict";

import animalNames from "../data/animalNames";


function AnimalsGrid() {
    return (
        <div className="gridMain">
            {animalNames.map(function (animal) {
                return (
                    <div className="gridAnimal" key={animal.latinName}>
                        {animal.name}
                    </div>
                );
            })}
        </div>
    )
}

export default AnimalsGrid;