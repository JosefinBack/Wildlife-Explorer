"use strict";

function AnimalCard(props) {

    return (
        <div className="animalCard">

            <h3>Djur: {props.name}</h3>

        </div>
    )
}

export default AnimalCard;