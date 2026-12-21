"use strict";

import animalNames from "../data/animalNames";

function MenySection() {
    return (
        <div className="MenySection">
            <div className="topMenySection">
                <a href="#">Amphibia</a>
                <a href="#">Aves</a>
                <a href="#">Mammal</a>
                <a href="#">Reptilia</a>
            </div>
            <div className="bottomMenySection">
                <p className="paragrafNoMargin">Total: {animalNames.length} animals</p>

                <div>
                    <input type="text" id="searchAnimal" />
                </div>
            </div>
        </div>
    )
}

export default MenySection;